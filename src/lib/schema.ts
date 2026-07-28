import { SITE, type Service, type Area, type FAQ } from "./site";

// Stable @ids so spoke schema can reference the single LocalBusiness and
// Organization entities declared in app/layout.tsx instead of redeclaring the
// business each time.
export const LOCALBUSINESS_ID = `${SITE.url}/#localbusiness`;
export const ORGANIZATION_ID = `${SITE.url}/#organization`;

// Stable @id for the Blog collection so every BlogPosting can declare itself
// `isPartOf` the one blog entity.
export const BLOG_ID = `${SITE.url}/blog/#blog`;

// Stable @id for the root WebSite entity — declared once in app/layout.tsx so
// every page's WebPage node can declare itself `isPartOf` it, making WebSite
// the connective root of the JSON-LD graph.
export const WEBSITE_ID = `${SITE.url}/#website`;

function absoluteUrl(path: string) {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

/** Stable @id for a route's BreadcrumbList node, e.g. ".../services#breadcrumb". */
export function breadcrumbId(path: string) {
  return `${absoluteUrl(path)}#breadcrumb`;
}

/** Stable @id for a route's FAQPage node, e.g. ".../services#faq". */
export function faqId(path: string) {
  return `${absoluteUrl(path)}#faq`;
}

/** Stable @id for a /services/[slug] Service node — single source of truth
 * shared by serviceJsonLd and any page-level reference to that same entity. */
export function serviceEntityId(slug: string) {
  return `${SITE.url}/services/${slug}/#service`;
}

/** Stable @id for an /areas/[slug] Service-in-location node. */
export function areaServiceEntityId(slug: string) {
  return `${SITE.url}/areas/${slug}/#service`;
}

export type Crumb = { name: string; path: string };

/**
 * BreadcrumbList for the current route. `@id` is derived from the last crumb
 * (the current page), so a page's own WebPage node can reference this exact
 * node via `breadcrumb: { "@id": breadcrumbId(path) } }` without recomputing
 * the trail.
 */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const current = crumbs[crumbs.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(current.path),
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
export function faqPageJsonLd(faqs: FAQ[] | undefined, path?: string) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(path ? { "@id": faqId(path) } : {}),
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
    "@id": serviceEntityId(service.slug),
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
    // References this article's own WebPage node (see webPageJsonLd) rather
    // than the bare canonical URL, so the two nodes resolve to the same @id.
    mainEntityOfPage: { "@type": "WebPage", "@id": `${args.url}#webpage` },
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
    "@id": areaServiceEntityId(area.slug),
    name: `Junk Removal ${area.name}`,
    serviceType: "Junk Removal",
    url: `${SITE.url}/areas/${area.slug}`,
    provider: { "@id": LOCALBUSINESS_ID },
    areaServed: { "@type": "Place", name: `${area.name}, Dubai` },
  };
}

/**
 * Root WebSite entity — rendered once, in app/layout.tsx, so it's present on
 * every page alongside Organization/LocalBusiness. Every page's WebPage node
 * declares itself `isPartOf` this @id, making WebSite the connective root of
 * the graph. No `potentialAction` (SearchAction) is emitted: the site has no
 * working search results page, and pointing SearchAction at a URL that
 * doesn't actually return results would be invalid structured data.
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export type WebPageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

/**
 * Per-route page entity. Ties the page's own URL into the rest of the graph:
 * `isPartOf` the WebSite, `publisher` is the Organization, `breadcrumb` links
 * to that route's BreadcrumbList node (via breadcrumbId), and `mainEntity`
 * links whichever single entity the page is primarily about — a Service, a
 * BlogPosting, the LocalBusiness itself, or the Blog collection — when there
 * is one. Hub/listing pages that describe many entities (e.g. /services,
 * /areas) omit `mainEntity` rather than pointing it at an arbitrary item.
 */
export function webPageJsonLd(opts: {
  path: string;
  name: string;
  description?: string;
  type?: WebPageType;
  breadcrumbId?: string;
  mainEntityId?: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    ...(opts.breadcrumbId ? { breadcrumb: { "@id": opts.breadcrumbId } } : {}),
    ...(opts.mainEntityId ? { mainEntity: { "@id": opts.mainEntityId } } : {}),
  };
}
