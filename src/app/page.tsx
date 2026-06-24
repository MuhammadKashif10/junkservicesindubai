import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { FAQS } from "@/lib/site";
import { HomePage } from "./home-page";

export const metadata: Metadata = pageMeta({
  title: "Junk Removal Dubai | Same-Day Garbage & Waste Removal",
  description:
    "Book a trusted junk removal service dubai for same-day junk pickup, garbage removal, furniture removal, appliance removal, garden waste, and house clearance.",
  path: "/",
  ogTitle: "Junk Removal Dubai | Same-Day Junk Pickup & Waste Removal",
  ogDescription:
    "Professional junk removal company dubai for garbage removal, furniture removal, rubbish removal, waste collection, and same-day pickup across Dubai.",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomePage />
    </>
  );
}
