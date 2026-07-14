import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { faqPageJsonLd } from "@/lib/schema";
import { FAQS, SITE } from "@/lib/site";
import { HomePage } from "./home-page";

export const metadata: Metadata = pageMeta({
  // Brand name included for consistency with every other page's <title> and
  // to aid entity/brand recognition in search results.
  title: `${SITE.name} | Junk Removal Dubai – Same-Day Pickup`,
  description:
    "Book a trusted junk removal service dubai for same-day junk pickup, garbage removal, furniture removal, appliance removal, garden waste, and house clearance.",
  path: "/",
  ogTitle: `${SITE.name} | Junk Removal Dubai`,
  ogDescription:
    "Professional junk removal company dubai for garbage removal, furniture removal, rubbish removal, waste collection, and same-day pickup across Dubai.",
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(FAQS)) }}
      />
      <HomePage />
    </>
  );
}
