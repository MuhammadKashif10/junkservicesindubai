import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQ } from "@/components/FAQ";
import { SITE, SERVICES, FAQS, waLink } from "@/lib/site";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: `Services | Junk, Furniture, Garbage & Waste Removal Dubai — ${SITE.name}` },
      { name: "description", content: "Full list of junk removal services in Dubai: furniture, appliance, garbage, garden waste, mattress, electronics, house and villa clearance — same-day available." },
      { property: "og:title", content: `Junk Removal Services in Dubai` },
      { property: "og:description", content: "All our Dubai junk removal services in one place. Same-day pickup available." },
      { property: "og:image", content: `${SITE.url}/og.jpg` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question", name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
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
          <img src={hero} alt="Junk removal services in Dubai" width={1600} height={1024} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-pop" />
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
        <Container>
          <SectionHeading eyebrow="FAQ" title="Service questions, answered" />
          <FAQ />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
            <h2 className="text-3xl font-bold text-balance md:text-4xl">Need junk gone today?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">Send us a quick photo on WhatsApp for instant pricing information.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90">WhatsApp Now</a>
              <Link to="/contact" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Contact Form</Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
