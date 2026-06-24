import type { MetadataRoute } from "next";
import { SITE, SERVICES, AREAS, serviceUrl, areaUrl } from "@/lib/site";

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

// Enumerates static routes + every service and area spoke from a single
// source. Adding a service/area to @/lib/site automatically lands it here.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: Entry[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.8 },
    { path: "/areas", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact", changeFrequency: "weekly", priority: 0.8 },
  ];

  const serviceRoutes: Entry[] = SERVICES.map((s) => ({
    path: serviceUrl(s.slug),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const areaRoutes: Entry[] = AREAS.map((a) => ({
    path: areaUrl(a.slug),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes].map((r) => ({
    url: r.path === "/" ? SITE.url : `${SITE.url}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
