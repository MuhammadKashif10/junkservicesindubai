import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE, waLink } from "@/lib/site";
import hero from "@/assets/hero.jpg";
import furniture from "@/assets/furniture.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About Us | ${SITE.name} — Trusted Junk Removal in Dubai` },
      { name: "description", content: "Learn about Junk Services Dubai — the team, our mission, and why thousands of Dubai residents trust us for fast, eco-friendly junk removal." },
      { property: "og:title", content: `About ${SITE.name}` },
      { property: "og:description", content: "Trusted junk removal team serving all of Dubai with same-day service and transparent prices." },
      { property: "og:image", content: `${SITE.url}/og.jpg` },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  "On-time, every time",
  "Transparent, upfront pricing",
  "Fully insured & uniformed crews",
  "Eco-friendly disposal & recycling",
  "Polite, English-speaking team",
  "Same-day service across Dubai",
];

function AboutPage() {
  return (
    <>
      <section className="bg-surface py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">About Us</span>
            <h1 className="mt-3 text-4xl font-extrabold text-foreground text-balance md:text-5xl">
              Dubai's friendly, fast and reliable junk removal team
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Junk Services Dubai was founded with one simple goal: take the hassle out of getting rid of unwanted stuff. We've grown into one of the most trusted junk removal teams in the city — serving homes, villas, offices and property managers across every Dubai neighbourhood.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="inline-flex h-12 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-soft hover:opacity-90">WhatsApp Us</a>
            </div>
          </div>
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            src={hero} width={1600} height={1024}
            alt="Junk Services Dubai team at work"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-pop"
          />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 md:grid-cols-3">
          {[
            { title: "Our Mission", body: "Make junk removal effortless, affordable and environmentally responsible for every home and business in Dubai." },
            { title: "Our Vision", body: "To be Dubai's most loved junk removal brand — known for speed, fair pricing and a five-star customer experience." },
            { title: "Our Promise", body: "Show up on time, treat your space with respect, and leave it cleaner than we found it." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-primary">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <img src={furniture} width={1024} height={768} loading="lazy" alt="Professional Dubai movers" className="aspect-[4/3] rounded-3xl object-cover shadow-card" />
          <div>
            <SectionHeading eyebrow="Why Customers Trust Us" title="A team you can count on" center={false} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {VALUES.map((v) => (
                <li key={v} className="flex items-start gap-2 text-sm text-foreground">
                  <FaCheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
            <h2 className="text-3xl font-bold text-balance md:text-4xl">Ready to declutter your space?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">Get a free quote in minutes — call, WhatsApp or fill in our contact form.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">WhatsApp Now</a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
