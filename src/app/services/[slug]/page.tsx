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
import { pageMeta } from "@/lib/seo";
import { serviceJsonLd, faqPageJsonLd, webPageJsonLd, breadcrumbId, serviceEntityId } from "@/lib/schema";
import {
  SITE,
  SERVICES,
  AREAS,
  getService,
  otherServices,
  serviceUrl,
  areaUrl,
  waLink,
  telLink,
} from "@/lib/site";

// Pre-render every service as static HTML at build time.
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({
    // seo* fields are filled during the content pass; until then we derive a
    // deterministic title/description from existing data.
    title: service.seoTitle ?? `${service.title} | ${SITE.name}`,
    description: service.seoDescription ?? service.description,
    path: serviceUrl(slug),
    // Service's own hero photo as the social card, instead of the site-wide
    // default — avoids every service page sharing an identical OG image.
    image: service.image.src,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = otherServices(slug, 3);
  const authored = !!service.body && service.body.length > 0;

  const title = service.seoTitle ?? `${service.title} | ${SITE.name}`;
  const description = service.seoDescription ?? service.description;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: serviceUrl(slug),
              name: title,
              description,
              breadcrumbId: breadcrumbId(serviceUrl(slug)),
              mainEntityId: serviceEntityId(slug),
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: serviceUrl(slug) },
        ]}
      />

      {/* HERO */}
      <section className="bg-surface py-14 md:py-20">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">Service</span>
            <h1 className="mt-3 text-4xl font-extrabold text-foreground text-balance md:text-5xl">{service.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{service.intro ?? service.short}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink(`Hi, I'd like to book a pickup for ${service.title}.`)} target="_blank" rel="noopener" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-soft hover:opacity-90">
                <FaWhatsapp className="h-5 w-5" /> Book a Pickup
              </a>
              <a href={telLink} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground hover:border-primary">
                <FaPhoneAlt className="h-4 w-4 text-primary" /> Call Now
              </a>
            </div>
          </div>
          <Image
            src={service.image}
            alt={service.title}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-pop"
          />
        </Container>
      </section>

      {authored ? (
        /* ── Authored gold-standard layout (body present) ── */
        <>
          <section className="py-14 md:py-20">
            <Container>
              <ContentBody blocks={service.body!} />
            </Container>
          </section>

          {/* FAQ */}
          {service.faqs && service.faqs.length > 0 && (
            <section className="bg-surface py-14 md:py-20">
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(service.faqs, serviceUrl(slug))) }}
              />
              <Container>
                <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
                <FAQ items={service.faqs} />
              </Container>
            </section>
          )}

          {/* CTA (approved copy) */}
          {service.cta && (
            <section className="py-14 md:py-20">
              <Container>
                <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
                  <h2 className="text-3xl font-bold text-balance md:text-4xl">{service.cta.heading}</h2>
                  {service.cta.paragraphs.map((para, i) => (
                    <p key={i} className="mx-auto mt-3 max-w-2xl text-sm opacity-90 md:text-base">
                      {para.map((s, j) => (typeof s === "string" ? s : s.text))}
                    </p>
                  ))}
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a href={waLink(`Hi, I'd like to book a pickup for ${service.title}.`)} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90">WhatsApp Us</a>
                    <a href={telLink} className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Call Now</a>
                    <Link href="/contact" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Contact Us</Link>
                  </div>
                </div>
              </Container>
            </section>
          )}

          {/* Related areas (approved internal-link set) */}
          {service.relatedAreas && service.relatedAreas.length > 0 && (
            <section className="bg-surface py-14 md:py-20">
              <Container>
                <SectionHeading eyebrow="Related Areas" title="Service areas across Dubai" />
                <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                  {service.relatedAreas.map((a) => (
                    <Link
                      key={a.slug}
                      href={areaUrl(a.slug)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition hover:border-primary hover:text-primary"
                    >
                      <FaMapMarkerAlt className="h-3.5 w-3.5 text-primary" /> {a.anchor}
                    </Link>
                  ))}
                </div>
              </Container>
            </section>
          )}
        </>
      ) : (
        /* ── Lean auto layout (no authored body yet) ── */
        <>
          {/* CONTENT SLOT — falls back to existing data until the content pass. */}
          <section className="py-14 md:py-20">
            <Container className="max-w-3xl">
              <p className="text-base leading-relaxed text-muted-foreground">
                {service.intro ?? service.description}
              </p>
            </Container>
          </section>

          {/* INTERNAL LINKING — areas (service → area silo) */}
          <section className="bg-surface py-14 md:py-20">
            <Container>
              <SectionHeading eyebrow="Where We Work" title={`${service.title} across Dubai`} subtitle="Tap your neighbourhood for local availability." />
              <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                {AREAS.map((a) => (
                  <Link
                    key={a.slug}
                    href={areaUrl(a.slug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition hover:border-primary hover:text-primary"
                  >
                    <FaMapMarkerAlt className="h-3.5 w-3.5 text-primary" /> {a.name}
                  </Link>
                ))}
              </div>
            </Container>
          </section>

          {/* INTERNAL LINKING — related services (silo siblings) */}
          <section className="py-14 md:py-20">
            <Container>
              <SectionHeading eyebrow="Related Services" title="You might also need" />
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
              </div>
              <div className="mt-10 text-center">
                <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                  View all services <HiArrowRight />
                </Link>
              </div>
            </Container>
          </section>

          {/* CTA */}
          <section className="pb-16 md:pb-24">
            <Container>
              <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
                <h2 className="text-3xl font-bold text-balance md:text-4xl">Ready when you are</h2>
                <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">Send a photo and we'll arrange collection at a time that suits you.</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a href={waLink(`Hi, I'd like to book a pickup for ${service.title}.`)} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90">WhatsApp Us</a>
                  <Link href="/contact" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">Contact Us</Link>
                </div>
              </div>
            </Container>
          </section>
        </>
      )}
    </>
  );
}
