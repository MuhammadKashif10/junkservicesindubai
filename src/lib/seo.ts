import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * Builds per-page metadata with a correct, self-referencing canonical and
 * matching Open Graph + Twitter tags. Canonicals are relative paths; the
 * `metadataBase` declared in the root layout resolves them to absolute URLs.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string; // e.g. "/", "/about"
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const { title, description, path, ogTitle, ogDescription } = opts;
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      url,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: ["/og.jpg"],
    },
  };
}
