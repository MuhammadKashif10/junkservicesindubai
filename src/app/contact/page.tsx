import type { Metadata } from "next";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { pageMeta } from "@/lib/seo";
import { webPageJsonLd, breadcrumbId, LOCALBUSINESS_ID } from "@/lib/schema";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { SITE, AREAS, waLink, telLink } from "@/lib/site";
import { MAP_EMBED } from "@/lib/location";

const TITLE = `Contact Us | Book Our Junk Removal Services — ${SITE.name}`;
const DESCRIPTION =
  "Contact Junk Services Dubai for a fast junk removal service. Call, WhatsApp, or send us a message — we respond in minutes.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/contact",
  ogTitle: `Contact ${SITE.name}`,
  ogDescription:
    "Book professional junk removal in Dubai — call, WhatsApp or send us a message.",
});

const CARDS = [
  { icon: FaPhoneAlt, title: "Call Us", text: SITE.phoneDisplay, href: telLink },
  { icon: FaWhatsapp, title: "WhatsApp", text: "Fast response", href: waLink() },
  { icon: FaEnvelope, title: "Email", text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: FaClock, title: "Hours", text: "Open 7 days · 8am–10pm" },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/contact",
              name: TITLE,
              description: DESCRIPTION,
              type: "ContactPage",
              breadcrumbId: breadcrumbId("/contact"),
              mainEntityId: LOCALBUSINESS_ID,
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <section className="bg-surface py-16 md:py-20">
        <Container className="text-center">
          <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">Contact Us</span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold text-foreground text-balance md:text-5xl">Want to get rid of junk?</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Tell us what you need removed — we'll respond fast with honest, upfront pricing.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((c) => {
              const Comp = (c.href ? "a" : "div") as "a";
              return (
                <Comp
                  key={c.title}
                  href={c.href}
                  target={c.href?.startsWith("http") ? "_blank" : undefined}
                  rel={c.href?.startsWith("http") ? "noopener" : undefined}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <c.icon />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{c.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
                  </div>
                </Comp>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Send a Message" title="We'll get back fast" subtitle="Most responses go out within 15 minutes during business hours." center={false} />
            <div className="mt-6 overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe
                title="Our Dubai location — 19th St, Al Safa First"
                src={MAP_EMBED}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
              />
            </div>
            <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <FaMapMarkerAlt className="text-primary" /> {SITE.address}
            </div>
          </div>
          <ContactForm areas={AREAS.map((a) => a.name)} />
        </Container>
      </section>
    </>
  );
}
