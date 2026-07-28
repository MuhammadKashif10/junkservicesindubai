import Link from "next/link";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { faqPageJsonLd, webPageJsonLd, breadcrumbId } from "@/lib/schema";
import { AREAS, FAQS, areaUrl, waLink } from "@/lib/site";
import dubai from "@/assets/dubai.jpg";

export function AreasPage({ title, description }: { title: string; description: string }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/areas",
              name: title,
              description,
              type: "CollectionPage",
              breadcrumbId: breadcrumbId("/areas"),
              // No mainEntity: this page lists many area-specific Service
              // entities, not one.
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
        ]}
      />

      <section className="relative overflow-hidden bg-surface py-16 md:py-24">
        <div className="absolute inset-0 -z-10">
          <Image src={dubai} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.1]" />
        </div>
        <Container className="text-center">
          <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">Areas We Serve</span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold text-foreground text-balance md:text-5xl">
            Junk removal across every Dubai neighbourhood
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Wherever you are in Dubai, we're nearby. Same-day pickup available 7 days a week.
          </p>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Local Service" title="All Dubai areas we cover" subtitle="From beachfront communities to inland villas — we've got you covered." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {AREAS.map((a, i) => (
              <Link
                key={a.slug}
                href={areaUrl(a.slug)}
                style={{ animationDelay: `${(i % 8) * 40}ms` }}
                className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition animate-in fade-in slide-in-from-bottom-3 duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-card"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Junk Removal {a.name}</p>
                  <p className="text-xs text-muted-foreground">Same-day service available</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ — visible accordion + matching FAQPage schema for this URL */}
      <section className="py-16 md:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(FAQS, "/areas")) }}
        />
        <Container>
          <SectionHeading eyebrow="FAQ" title="Area coverage questions, answered" />
          <FAQ items={FAQS} />
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
            <h2 className="text-3xl font-bold text-balance md:text-4xl">Don't see your area?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">We likely cover it too — just ask.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">WhatsApp Now</a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
