import { SITE, type Service, type Area } from "./site";

// Stable @id so spoke schema can reference the single LocalBusiness entity
// declared in app/layout.tsx instead of redeclaring the business each time.
export const LOCALBUSINESS_ID = `${SITE.url}/#localbusiness`;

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
