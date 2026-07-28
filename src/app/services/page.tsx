import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { faqPageJsonLd, webPageJsonLd, breadcrumbId } from "@/lib/schema";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { SITE, SERVICES, FAQS, waLink } from "@/lib/site";
import hero from "@/assets/hero.jpg";

const TITLE = `Services | Junk, Furniture, Garbage & Waste Removal Dubai — ${SITE.name}`;
const DESCRIPTION =
  "Full list of junk removal services in Dubai: furniture, appliance, garbage, garden waste, mattress, electronics, house and villa clearance — same-day available.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/services",
  ogTitle: "Junk Removal Services in Dubai",
  ogDescription:
    "All our Dubai junk removal services in one place. Same-day pickup available.",
});

// FAQPage schema is emitted here (in addition to the homepage) because this
// page also visibly renders the same FAQ accordion — structured data must
// match the visible content of the page it's placed on, per Google's
// guidance, so each URL that shows the FAQ set emits its own FAQPage.
export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/services",
              name: TITLE,
              description: DESCRIPTION,
              type: "CollectionPage",
              breadcrumbId: breadcrumbId("/services"),
              // No mainEntity: this page lists 9 distinct Service entities,
              // not one — Organization.hasOfferCatalog already exposes the
              // catalog itself (see app/layout.tsx).
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <section className="relative overflow-hidden bg-surface py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">Services</span>
            <h1 className="mt-3 text-4xl font-extrabold text-foreground text-balance md:text-5xl">Complete junk removal services in Dubai</h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              From single-item pickups to full villa clearouts — we handle it all with friendly, uniformed crews and fair, upfront prices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft hover:opacity-90">WhatsApp Now</a>
            </div>
          </div>
          <Image src={hero} alt="Junk removal services in Dubai" priority sizes="(max-width: 768px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-pop" />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="What We Remove" title="Every junk removal service you need" subtitle="Browse our most-requested Dubai services. Don't see yours? Just ask." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(FAQS, "/services")) }}
        />
        <Container>
          <SectionHeading eyebrow="FAQ" title="Service questions, answered" />
          <FAQ items={FAQS} />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
            <h2 className="text-3xl font-bold text-balance md:text-4xl">Need junk gone today?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">Send us a quick photo on WhatsApp for instant pricing information.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90">WhatsApp Now</a>
              <Link href="/contact" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Contact Form</Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
