import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { ContentBody } from "@/components/ContentBody";
import { AreaLocationSection } from "@/components/AreaLocationSection";
import { pageMeta } from "@/lib/seo";
import { areaServiceJsonLd, faqPageJsonLd, webPageJsonLd, breadcrumbId, areaServiceEntityId } from "@/lib/schema";
import {
  SITE,
  SERVICES,
  AREAS,
  getArea,
  otherAreas,
  areaUrl,
  waLink,
  telLink,
} from "@/lib/site";
import dubai from "@/assets/dubai.webp";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return pageMeta({
    title: area.seoTitle ?? `Junk Removal ${area.name} | ${SITE.name}`,
    // Deterministic placeholder description until the content pass supplies seoDescription.
    description:
      area.seoDescription ??
      `Same-day junk removal in ${area.name}, Dubai. Furniture, appliance, garden waste and house clearance pickup across ${area.name}.`,
    path: areaUrl(slug),
    // Same Dubai skyline shot used on every area hero — matches on-page
    // imagery instead of the unrelated site-wide default social card.
    image: dubai.src,
  });
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const nearby = otherAreas(slug, 6);
  const authored = !!area.body && area.body.length > 0;
  const waMsg = `Hi, I'd like to arrange a junk pickup in ${area.name}.`;

  // Unified CTA: authored copy when present, else the lean fallback.
  const ctaHeading =
    authored && area.cta ? area.cta.heading : `Junk gone in ${area.name}, fast`;
  const ctaParagraphs =
    authored && area.cta
      ? area.cta.paragraphs
      : [["Tell us what needs to go and we'll arrange collection."] as const];

  // Nearby-area links: curated relatedAreas when authored, else auto.
  const nearbyLinks =
    area.relatedAreas && area.relatedAreas.length > 0
      ? area.relatedAreas.map((a) => ({ href: areaUrl(a.slug), label: a.anchor, key: a.slug }))
      : nearby.map((a) => ({ href: areaUrl(a.slug), label: a.name, key: a.slug }));

  const title = area.seoTitle ?? `Junk Removal ${area.name} | ${SITE.name}`;
  const description =
    area.seoDescription ??
    `Same-day junk removal in ${area.name}, Dubai. Furniture, appliance, garden waste and house clearance pickup across ${area.name}.`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaServiceJsonLd(area)) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: areaUrl(slug),
              name: title,
              description,
              breadcrumbId: breadcrumbId(areaUrl(slug)),
              mainEntityId: areaServiceEntityId(slug),
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
          { name: `Junk Removal ${area.name}`, path: areaUrl(slug) },
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-surface py-14 md:py-20">
        <div className="absolute inset-0 -z-10">
          <Image src={dubai} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.06]" />
        </div>
        <Container className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            <FaMapMarkerAlt className="h-3 w-3" /> {area.name}
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold text-foreground text-balance md:text-5xl">
            Junk Removal {area.name}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {area.intro ?? `Same-day junk removal across ${area.name}.`}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink(waMsg)} target="_blank" rel="noopener" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-soft hover:opacity-90">
              <FaWhatsapp className="h-5 w-5" /> Schedule a Pickup
            </a>
            <a href={telLink} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground hover:border-primary">
              <FaPhoneAlt className="h-4 w-4 text-primary" /> Call Now
            </a>
          </div>
        </Container>
      </section>

      {/* CONTENT (authored local body) */}
      {authored && (
        <section className="py-14 md:py-20">
          <Container>
            <ContentBody blocks={area.body!} />
          </Container>
        </section>
      )}

      {/* SERVICES — area → service silo (both layouts) */}
      <section className="bg-surface py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Our Services" title={`What we remove in ${area.name}`} subtitle="Pick a service for details, or message us to arrange collection." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </Container>
      </section>

      {/* FAQ — renders only when the area has its own FAQ set */}
      {area.faqs && area.faqs.length > 0 && (
        <section className="py-14 md:py-20">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(area.faqs, areaUrl(slug))) }}
          />
          <Container>
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
            <FAQ items={area.faqs} />
          </Container>
        </section>
      )}

      {/* CTA (unified) */}
      <section className="bg-surface py-14 md:py-20">
        <Container>
          <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
            <h2 className="text-3xl font-bold text-balance md:text-4xl">{ctaHeading}</h2>
            {ctaParagraphs.map((para, i) => (
              <p key={i} className="mx-auto mt-3 max-w-2xl text-sm opacity-90 md:text-base">
                {para.map((s) => (typeof s === "string" ? s : s.text))}
              </p>
            ))}
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink(waMsg)} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90">WhatsApp Us</a>
              <a href={telLink} className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Call Now</a>
              <Link href="/contact" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Contact Us</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FIND OUR DUBAI TEAM — global map section, every area page */}
      <AreaLocationSection />

      {/* RELATED / NEARBY AREAS */}
      <section className="bg-surface py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Nearby Areas" title="We also cover" />
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {nearbyLinks.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition hover:border-primary hover:text-primary"
              >
                <FaMapMarkerAlt className="h-3.5 w-3.5 text-primary" /> {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/areas" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              View all areas <HiArrowRight />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
