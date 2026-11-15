import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { faqPageJsonLd, webPageJsonLd, LOCALBUSINESS_ID } from "@/lib/schema";
import { FAQS, SITE } from "@/lib/site";
import { HomePage } from "./home-page";

// ISR: daily fallback re-render. Scheduled posts go live just after midnight (Asia/Dubai) via
// the daily cron in vercel.json -> /api/revalidate, which revalidates the blog routes.
export const revalidate = 86400;

const TITLE = `${SITE.name} | Junk Removal Dubai – Same-Day Pickup`;
const DESCRIPTION =
  "Book a trusted junk removal service dubai for same-day junk pickup, garbage removal, furniture removal, appliance removal, garden waste, and house clearance.";

export const metadata: Metadata = pageMeta({
  // Brand name included for consistency with every other page's <title> and
  // to aid entity/brand recognition in search results.
  title: TITLE,
  description: DESCRIPTION,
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/",
              name: TITLE,
              description: DESCRIPTION,
              // No breadcrumb: the homepage has no visible breadcrumb trail.
              // Homepage is primarily about the business itself.
              mainEntityId: LOCALBUSINESS_ID,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(FAQS, "/")) }}
      />
      <HomePage />
    </>
  );
}
