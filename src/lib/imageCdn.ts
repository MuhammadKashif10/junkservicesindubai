import type { StaticImageData } from "next/image";
import manifest from "./imageCdnManifest.json";

/**
 * Cloudflare R2 image delivery — the single place that decides whether an
 * image path is served from Vercel (/public) or from the Cloudflare Worker
 * that fronts the R2 bucket.
 *
 * A path is rewritten to the CDN ONLY when BOTH are true:
 *   1. NEXT_PUBLIC_IMAGE_CDN_URL is set (global kill switch — unset it and
 *      redeploy to roll back instantly), and
 *   2. the file is listed in imageCdnManifest.json, which the upload script
 *      (scripts/cloudflare/migrate-images.mjs) writes only after the object
 *      has been uploaded to R2 and its checksum verified.
 *
 * Anything not in the manifest (e.g. a new article image that hasn't been
 * uploaded yet) keeps its original /public path, so a missed upload can never
 * produce a broken image. Content files keep authoring plain "/blog/x.webp"
 * paths — the mapping happens here, at assembly time.
 */

export const IMAGE_CDN_URL = (process.env.NEXT_PUBLIC_IMAGE_CDN_URL ?? "").trim().replace(/\/+$/, "");

const CDN_FILES: Readonly<Record<string, string>> = (manifest as { files?: Record<string, string> }).files ?? {};

/** Directories under /public whose files are migrated to R2 (key = path without leading slash). */
export const CDN_PATH_PREFIXES = ["/blog/"] as const;

export const IMAGE_EXT_RE = /\.(?:webp|png|jpe?g|avif|gif|svg)$/i;

/** R2 object key for a /public path, or null if the path isn't a migrated image. */
export function cdnKey(path: string): string | null {
  if (!IMAGE_CDN_URL) return null;
  if (!CDN_PATH_PREFIXES.some((p) => path.startsWith(p))) return null;
  if (!IMAGE_EXT_RE.test(path)) return null;
  const key = path.slice(1);
  return key in CDN_FILES ? key : null;
}

/** Absolute CDN URL for an R2 object key (filename preserved, URL-encoded per segment). */
export const cdnUrlForKey = (key: string): string =>
  `${IMAGE_CDN_URL}/${key.split("/").map(encodeURIComponent).join("/")}`;

/**
 * Maps a /public image path to its Cloudflare URL when migrated; returns the
 * input unchanged otherwise (including imported StaticImageData assets, which
 * stay as content-hashed Next.js build assets on Vercel).
 */
export function cdnSrc<T extends string | StaticImageData>(src: T): T;
export function cdnSrc(src: string | StaticImageData): string | StaticImageData {
  if (typeof src !== "string") return src;
  const key = cdnKey(src);
  return key ? cdnUrlForKey(key) : src;
}
