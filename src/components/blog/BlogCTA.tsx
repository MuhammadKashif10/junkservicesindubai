import Link from "next/link";
import { waLink, telLink, type CTAContent } from "@/lib/site";

/**
 * Article CTA band. Uses the post's authored `cta` copy when present, otherwise
 * a sensible default. Mirrors the service/area CTA styling for a consistent
 * conversion experience across the site.
 */
export function BlogCTA({ cta }: { cta?: CTAContent }) {
  const heading = cta?.heading ?? "Need junk cleared in Dubai?";
  const paragraphs: CTAContent["paragraphs"] = cta?.paragraphs ?? [
    [
      "Put these tips into action the easy way. Send us a photo on WhatsApp and our Dubai crew will handle the lifting, loading and responsible disposal at a flat, upfront price.",
    ],
  ];

  return (
    <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
      <h2 className="text-3xl font-bold text-balance md:text-4xl">{heading}</h2>
      {paragraphs.map((para, i) => (
        <p key={i} className="mx-auto mt-3 max-w-2xl text-sm opacity-90 md:text-base">
          {para.map((s) => (typeof s === "string" ? s : s.text))}
        </p>
      ))}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90"
        >
          WhatsApp Us
        </a>
        <a
          href={telLink}
          className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
        >
          Call Now
        </a>
        <Link
          href="/contact"
          className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
