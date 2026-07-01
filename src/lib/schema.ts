import { SITE, type Service, type Area, type FAQ } from "./site";

// Stable @ids so spoke schema can reference the single LocalBusiness and
// Organization entities declared in app/layout.tsx instead of redeclaring the
// business each time.
export const LOCALBUSINESS_ID = `${SITE.url}/#localbusiness`;
export const ORGANIZATION_ID = `${SITE.url}/#organization`;

// Stable @id for the Blog collection so every BlogPosting can declare itself
// `isPartOf` the one blog entity.
export const BLOG_ID = `${SITE.url}/blog/#blog`;

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? SITE.url : `${SITE.url}${c.path}`,
    })),
  };
}

/**
 * FAQPage schema from any FAQ set (homepage, service spoke, or area spoke).
 * Returns null for an empty/absent set so callers can skip rendering entirely
 * and never emit an empty FAQPage.
 */
export function faqPageJsonLd(faqs: FAQ[] | undefined) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Service schema for a /services/[slug] spoke. */
export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}/services/${service.slug}/#service`,
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription ?? service.description,
    url: `${SITE.url}/services/${service.slug}`,
    provider: { "@id": LOCALBUSINESS_ID },
    areaServed: { "@type": "City", name: "Dubai" },
  };
}

/**
 * BlogPosting schema for a /blog/[slug] article. All inputs are pre-resolved to
 * absolute URLs/strings by the caller so this stays a pure, blog-type-free
 * serializer. `datePublished`/`dateModified` are ISO 8601.
 */
export function blogPostingJsonLd(args: {
  url: string; // absolute canonical URL of the article
  title: string;
  description: string;
  image: string; // absolute image URL
  datePublished: string;
  dateModified: string;
  authorName: string;
  section?: string;
  wordCount?: number;
  timeRequired?: string; // ISO 8601 duration, e.g. "PT6M"
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${args.url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": args.url },
    headline: args.title,
    description: args.description,
    image: [args.image],
    datePublished: args.datePublished,
    dateModified: args.dateModified,
    inLanguage: "en",
    ...(args.section ? { articleSection: args.section } : {}),
    ...(args.wordCount ? { wordCount: args.wordCount } : {}),
    ...(args.timeRequired ? { timeRequired: args.timeRequired } : {}),
    ...(args.keywords && args.keywords.length > 0 ? { keywords: args.keywords.join(", ") } : {}),
    author: { "@type": "Person", name: args.authorName, url: SITE.url },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": BLOG_ID },
    // Hint AI answer engines / voice assistants at the most answer-worthy text:
    // the headline and the Quick Answer box (see components/blog/QuickAnswer).
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".article-quick-answer"],
    },
  };
}

/**
 * Blog collection schema for the /blog listing page. Lists each published post
 * as a BlogPosting reference. `posts` may be empty (Phase 1) — the `blogPost`
 * array is simply omitted so we never emit an empty collection member list.
 */
export function blogListingJsonLd(
  posts: { title: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    name: `${SITE.name} Blog`,
    description: `Guides, tips and local advice on junk removal, decluttering and responsible waste disposal across Dubai from ${SITE.name}.`,
    url: `${SITE.url}/blog`,
    publisher: { "@id": ORGANIZATION_ID },
    ...(posts.length > 0
      ? {
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: p.url,
          })),
        }
      : {}),
  };
}

/** Service-in-location schema for an /areas/[slug] spoke. */
export function areaServiceJsonLd(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}/areas/${area.slug}/#service`,
    name: `Junk Removal ${area.name}`,
    serviceType: "Junk Removal",
    url: `${SITE.url}/areas/${area.slug}`,
    provider: { "@id": LOCALBUSINESS_ID },
    areaServed: { "@type": "Place", name: `${area.name}, Dubai` },
  };
}
