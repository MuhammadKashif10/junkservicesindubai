import type { StaticImageData } from "next/image";
import type { ContentBlock, Inline, FAQ, LinkRef, CTAContent } from "./site";
import { SITE } from "./site";
import { blogPosts } from "./blogContent";
import { cdnSrc } from "./imageCdn";

// ─── Blog data model ─────────────────────────────────────────────────────────
// Single source of truth for the blog system's types, registries and helpers.
// Authored article records live in ./blogContent.ts (copy only) and are merged
// into ALL_BLOG_POSTS_UNFILTERED here (public access via getAllPosts), exactly mirroring how SERVICES/AREAS are assembled in
// ./site.ts. Everything is data-driven so adding a 500th article is just one
// more object in ./blogContent.ts — no template, route or component changes.

/** Author entity powering the Author Box and BlogPosting `author` schema. */
export type Author = {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar?: string | StaticImageData;
};

// Article body is a superset of the service/area ContentBlock model: it adds
// H3 subheadings, pull-quotes and inline images so long-form articles have the
// richer building blocks they need, while remaining fully data-driven.
export type ArticleBlock =
  | ContentBlock // h2 | p | ul | ol | groups (reused verbatim)
  | { kind: "h3"; text: string }
  | { kind: "quote"; text: string; cite?: string }
  | { kind: "image"; src: string | StaticImageData; alt: string; caption?: string }
  | { kind: "table"; headers: string[]; rows: string[][]; caption?: string };

export type BlogPost = {
  slug: string;
  title: string;
  // Short summary used on cards and as the metadata-description fallback.
  excerpt: string;
  // SEO overrides (fall back to title/excerpt when absent).
  seoTitle?: string;
  seoDescription?: string;
  featuredImage: string | StaticImageData;
  featuredImageAlt: string;
  category: string;
  tags?: string[];
  authorId: string;
  // ISO 8601 dates (e.g. "2026-07-01"). publishedAt drives ordering + schema.
  publishedAt: string;
  updatedAt?: string;
  // Introduction / lead paragraph shown above the article body.
  intro: string;
  // Featured-snippet "Quick Answer" — a concise 40–60 word direct answer shown
  // in a highlighted box and marked `speakable` for AI answer engines.
  quickAnswer?: string;
  // Ordered, data-driven article body (see ArticleBlock).
  body: ArticleBlock[];
  // "Key Takeaways" summary bullets rendered as a callout after the body.
  keyTakeaways?: string[];
  // Optional per-post override of the brand "Why Choose Us" section. When
  // absent, the section renders with default brand content (always shown).
  whyChooseUs?: {
    heading?: string;
    intro?: string;
    points?: { title: string; description: string }[];
  };
  faqs?: FAQ[];
  // Closing "Final Thoughts" paragraphs (supports inline links).
  finalThoughts?: Inline[][];
  cta?: CTAContent;
  // Curated internal-link sets (blog → money-page silos).
  relatedServices?: LinkRef[];
  relatedAreas?: LinkRef[];
  // Explicit related-article slugs; falls back to same-category, then latest.
  relatedArticles?: string[];
};

// ─── Routing helpers ─────────────────────────────────────────────────────────
export const BLOG_BASE = "/blog";
export const blogUrl = (slug: string) => `${BLOG_BASE}/${slug}`;

// ─── Authors registry ────────────────────────────────────────────────────────
export const DEFAULT_AUTHOR_ID = "editorial-team";

export const AUTHORS: Author[] = [
  {
    id: DEFAULT_AUTHOR_ID,
    name: "The Junk Services Dubai Team",
    role: "Junk Removal Specialists",
    bio: "Our editorial team is made up of the crews and coordinators who clear homes, villas and offices across Dubai every day. We share practical, first-hand guidance on decluttering, disposal and responsible waste removal in the UAE.",
  },
];

export const getAuthor = (id: string): Author => {
  const author = AUTHORS.find((a) => a.id === id) ?? AUTHORS[0];
  return author.avatar ? { ...author, avatar: cdnSrc(author.avatar) } : author;
};

// ─── Post collection (sorted newest-first, the canonical order everywhere) ────
// Image paths are resolved through cdnSrc() here — once, at assembly time — so
// every consumer (cards, article body, LCP preload, Open Graph, BlogPosting
// JSON-LD) emits the same URL. Authored content keeps plain "/blog/x.webp".
const withCdnImages = (post: BlogPost): BlogPost => ({
  ...post,
  featuredImage: cdnSrc(post.featuredImage),
  body: post.body.map((b) => (b.kind === "image" ? { ...b, src: cdnSrc(b.src) } : b)),
});

// RAW, UNFILTERED collection — includes scheduled (future-dated) posts. For
// internal tooling only. Every public surface must use getAllPosts()/getPost()
// below so scheduled posts stay hidden until their publish date.
export const ALL_BLOG_POSTS_UNFILTERED: BlogPost[] = [...blogPosts].map(withCdnImages).sort(
  (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
);

// ─── Scheduled publishing ────────────────────────────────────────────────────
// A post is live once the current calendar date in Asia/Dubai is >= its
// publishedAt date (full timestamp comparison if publishedAt includes a time).
// Future-dated posts are deployed but hidden (404, absent from listings and
// sitemap); ISR (`revalidate`) on the routes makes them go live automatically
// without a redeploy. Missing/unparseable dates are treated as published.
export const PUBLISH_TIME_ZONE = "Asia/Dubai";

/** Today's calendar date in Asia/Dubai as "YYYY-MM-DD". */
export function todayInDubai(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PUBLISH_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

const pad2 = (n: number) => String(n).padStart(2, "0");

/** True when a post with this publish date should be publicly visible. */
export function isPublished(dateStr: string | undefined | null, now: Date = new Date()): boolean {
  if (!dateStr || typeof dateStr !== "string") return true;
  const s = dateStr.trim();
  if (!s) return true;

  // ISO date + time → compare full timestamps. A time with no explicit offset
  // is interpreted as Asia/Dubai local time (UTC+4, no DST).
  const isoDateTime =
    /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/.exec(s);
  if (isoDateTime) {
    const normalized = s.replace(" ", "T");
    const t = Date.parse(isoDateTime[1] ? normalized : `${normalized}+04:00`);
    return Number.isNaN(t) ? true : now.getTime() >= t;
  }

  let ymd: string | null = null;
  const isoDate = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (isoDate) {
    ymd = `${isoDate[1]}-${pad2(+isoDate[2])}-${pad2(+isoDate[3])}`;
  } else {
    // dd/mm/yy or dd/mm/yyyy (also "-" or "." separators).
    const dmy = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/.exec(s);
    if (dmy) {
      const year = dmy[3].length === 2 ? 2000 + +dmy[3] : +dmy[3];
      ymd = `${year}-${pad2(+dmy[2])}-${pad2(+dmy[1])}`;
    }
  }
  if (!ymd) {
    // Any other format Date can parse → compare timestamps; else treat as live.
    const t = Date.parse(s);
    return Number.isNaN(t) ? true : now.getTime() >= t;
  }
  return todayInDubai(now) >= ymd;
}

/**
 * All PUBLISHED posts, newest-first. Evaluated per call (not a module-level
 * constant) so ISR regenerations pick up posts whose date has arrived.
 */
export const getAllPosts = (now: Date = new Date()): BlogPost[] =>
  ALL_BLOG_POSTS_UNFILTERED.filter((p) => isPublished(p.publishedAt, now));

/** A published post by slug; scheduled (future) posts return undefined → 404. */
export const getPost = (slug: string): BlogPost | undefined =>
  getAllPosts().find((p) => p.slug === slug);

/** Latest N posts for the homepage "Latest Articles" strip. */
export const latestPosts = (count = 3): BlogPost[] => getAllPosts().slice(0, count);

/** Distinct categories in publish order — ready for future category filters. */
export const blogCategories = (): string[] =>
  Array.from(new Set(getAllPosts().map((p) => p.category)));

/**
 * Previous/next navigation in reading order. Posts are newest-first, so the
 * chronologically *older* post is "previous" and the *newer* post is "next".
 */
export function prevNextPosts(slug: string): {
  prev?: BlogPost;
  next?: BlogPost;
} {
  const posts = getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return {
    next: i > 0 ? posts[i - 1] : undefined,
    prev: i < posts.length - 1 ? posts[i + 1] : undefined,
  };
}

/**
 * Related articles for a post: explicit `relatedArticles` slugs first, topped
 * up with same-category posts, then the latest posts — always excluding the
 * current post and de-duplicated. Returns up to `count`.
 */
export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const ordered: BlogPost[] = [];
  const push = (p?: BlogPost) => {
    if (p && p.slug !== post.slug && !ordered.some((x) => x.slug === p.slug)) {
      ordered.push(p);
    }
  };

  const posts = getAllPosts();
  (post.relatedArticles ?? []).forEach((slug) => push(posts.find((p) => p.slug === slug)));
  posts.filter((p) => p.category === post.category).forEach(push);
  posts.forEach(push);

  return ordered.slice(0, count);
}

// ─── Content-derived helpers ─────────────────────────────────────────────────

/** Deterministic heading id used by both the TOC and the rendered headings. */
export const slugifyHeading = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Builds a Table of Contents from the article's H2/H3 headings, in order. */
export function buildToc(body: ArticleBlock[]): TocItem[] {
  return body.flatMap<TocItem>((b) => {
    if (b.kind === "h2") return [{ id: slugifyHeading(b.text), text: b.text, level: 2 }];
    if (b.kind === "h3") return [{ id: slugifyHeading(b.text), text: b.text, level: 3 }];
    return [];
  });
}

function blockText(b: ArticleBlock): string {
  switch (b.kind) {
    case "h2":
    case "h3":
    case "quote":
      return b.text;
    case "p":
      return b.spans.map((s: Inline) => (typeof s === "string" ? s : s.text)).join(" ");
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "groups":
      return b.items.map((g) => `${g.label} ${g.text}`).join(" ");
    case "image":
      return b.caption ?? "";
    case "table":
      return [...b.headers, ...b.rows.flat(), b.caption ?? ""].join(" ");
  }
}

const spansText = (spans: Inline[]): string =>
  spans.map((s) => (typeof s === "string" ? s : s.text)).join(" ");

/** Total word count across every readable field of the post. */
export function wordCount(post: BlogPost): number {
  const parts: string[] = [
    post.intro,
    post.quickAnswer ?? "",
    ...post.body.map(blockText),
    ...(post.keyTakeaways ?? []),
    ...(post.finalThoughts ?? []).map(spansText),
  ];
  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

/** Estimated reading time in whole minutes (225 wpm), floored at 1. */
export function readingTimeMinutes(post: BlogPost): number {
  return Math.max(1, Math.round(wordCount(post) / 225));
}

/** Reading time as an ISO 8601 duration (e.g. "PT6M") for schema `timeRequired`. */
export const readingTimeIso = (post: BlogPost): string =>
  `PT${readingTimeMinutes(post)}M`;

/** Deterministic, locale-stable date label (UTC) for cards, hero and meta. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// ─── URL / image resolution (absolute URLs for schema + Open Graph) ──────────
export const imageSrcPath = (img: string | StaticImageData): string =>
  typeof img === "string" ? img : img.src;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? "" : "/"}${path}`;
}
