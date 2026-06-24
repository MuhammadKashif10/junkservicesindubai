import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Phase 1: enumerates the five existing static routes from a single source.
// Phase 2 will append /services/[slug] and /areas/[slug] by mapping over the
// SERVICES and AREAS arrays in @/lib/site.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.8 },
    { path: "/areas", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact", changeFrequency: "weekly", priority: 0.8 },
  ];

  return staticRoutes.map((r) => ({
    url: r.path === "/" ? SITE.url : `${SITE.url}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
