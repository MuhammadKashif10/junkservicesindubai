import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { AboutPage } from "./about-page";

export const metadata: Metadata = pageMeta({
  title: `About Us | ${SITE.name} — Trusted Junk Removal in Dubai`,
  description:
    "Learn about Junk Services Dubai — the team, our mission, and why thousands of Dubai residents trust us for fast, eco-friendly junk removal.",
  path: "/about",
  ogTitle: `About ${SITE.name}`,
  ogDescription:
    "Trusted junk removal team serving all of Dubai with same-day service and transparent prices.",
});

export default function Page() {
  return <AboutPage />;
}
