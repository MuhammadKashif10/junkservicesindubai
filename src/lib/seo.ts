import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * Builds per-page metadata with a correct, self-referencing canonical and
 * matching Open Graph + Twitter tags. Canonicals are relative paths; the
 * `metadataBase` declared in the root layout resolves them to absolute URLs.
 *
 * Optional `ogType: "article"` plus the article fields emit article Open Graph
 * tags (used by blog posts). When omitted, behaviour is unchanged — a standard
 * "website" card with the default /og.jpg image — so existing pages are
 * unaffected.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string; // e.g. "/", "/about"
  ogTitle?: string;
  ogDescription?: string;
  // Absolute or /public image path overriding the default /og.jpg card image.
  image?: string;
  ogType?: "website" | "article";
  // Article-only Open Graph fields (ISO dates). Ignored unless ogType==="article".
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
}): Metadata {
  const {
    title,
    description,
    path,
    ogTitle,
    ogDescription,
    image,
    ogType = "website",
    publishedTime,
    modifiedTime,
    authors,
    section,
    tags,
  } = opts;
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;

  // Default social card is the branded 1200×630 image; a per-page `image`
  // override (e.g. a blog featured image) is emitted without fixed dimensions.
  const ogImages = image
    ? [{ url: image }]
    : [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }];
  const twitterImages = image ? [image] : ["/og.jpg"];

  const openGraph: NonNullable<Metadata["openGraph"]> = {
    type: ogType,
    siteName: SITE.name,
    url,
    title: ogTitle ?? title,
    description: ogDescription ?? description,
    images: ogImages,
    ...(ogType === "article"
      ? {
          publishedTime,
          modifiedTime,
          authors,
          section,
          tags,
        }
      : {}),
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: twitterImages,
    },
  };
}
