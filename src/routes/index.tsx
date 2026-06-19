import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaWhatsapp, FaStar, FaTruck, FaLeaf, FaClock, FaShieldAlt, FaThumbsUp, FaTags } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
import { SITE, SERVICES, AREAS, FAQS, waLink, telLink } from "@/lib/site";
import hero from "@/assets/hero.jpg";
import dubai from "@/assets/dubai.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Junk Removal Dubai | Same-Day Garbage & Waste Removal" },
      { name: "description", content: "Book a trusted junk removal service dubai for same-day junk pickup, garbage removal, furniture removal, appliance removal, garden waste, and house clearance." },
      { property: "og:title", content: "Junk Removal Dubai | Same-Day Junk Pickup & Waste Removal" },
      { property: "og:description", content: "Professional junk removal company dubai for garbage removal, furniture removal, rubbish removal, waste collection, and same-day pickup across Dubai." },
      { property: "og:image", content: `${SITE.url}/og.jpg` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

const FEATURES = [
  { icon: FaClock, title: "Same Day Junk Removal", desc: "Book today, gone today with reliable same day junk removal dubai across all major areas." },
  { icon: FaTags, title: "Fair, Upfront Pricing", desc: "Clear quotes for cheap junk removal dubai without surprise fees or vague add-ons." },
  { icon: FaShieldAlt, title: "Professional Local Team", desc: "Uniformed crews from a trusted junk removal company dubai serving homes, villas, and businesses." },
  { icon: FaLeaf, title: "Responsible Waste Removal", desc: "Eco-aware waste removal dubai for garden waste, household junk, and recyclable items." },
  { icon: FaThumbsUp, title: "Reliable Junk Collection", desc: "On-time junk collection dubai and clean job sites from booking to final sweep." },
  { icon: FaTruck, title: "Fast Garbage Removal", desc: "Quick garbage removal dubai and rubbish removal dubai with fast WhatsApp response." },
];

const TESTIMONIALS = [
  { name: "Sarah M.", area: "Dubai Marina", text: "Booked same-day junk pickup in the morning and everything was gone by lunch. Polite team and fair pricing.", rating: 5 },
  { name: "Ahmed K.", area: "Business Bay", text: "Cleared my entire apartment in a few hours. Best junk removal dubai service I've used.", rating: 5 },
  { name: "Priya R.", area: "JVC", text: "Great communication on WhatsApp for furniture removal dubai and a flat, affordable price. Will use again.", rating: 5 },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 gradient-hero opacity-[0.03]" />
        <Container className="grid items-center gap-12 py-14 md:grid-cols-2 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" /> Same-day help for junk removal near me in Dubai
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-foreground text-balance md:text-6xl">
              Best Junk Removal Dubai{" "}
              <span className="text-primary">& Garbage Removal Dubai</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Book a reliable junk removal service dubai for same day junk removal dubai, junk pickup dubai, furniture removal dubai, appliance removal dubai, and complete waste removal dubai for homes, villas, and businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-soft transition hover:opacity-90">
                <FaWhatsapp className="h-5 w-5" /> WhatsApp Now
              </a>
            </div>
            <div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              </div>
              <span>Trusted for rubbish removal dubai and waste collection dubai by 200+ happy customers</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] gradient-hero opacity-20 blur-2xl" />
            <img
              src={hero}
              alt="Professional junk removal dubai team loading furniture into a truck"
              width={1600}
              height={1024}
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-pop"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border bg-card p-4 shadow-card md:block">
              <p className="text-2xl font-bold text-primary">1,200+</p>
              <p className="text-xs text-muted-foreground">Junk collection jobs completed</p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="Complete junk removal dubai services"
            subtitle="From appliance removal dubai and furniture removal dubai to full house clearance dubai, one trusted team handles your garbage removal dubai needs."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 9).map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              View all junk removal dubai services <HiArrowRight />
            </Link>
          </div>
        </Container>
      </section>

      {/* WHY US */}
      <section className="bg-surface py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A junk removal company dubai residents trust"
            subtitle="Premium waste collection dubai, transparent prices, and friendly local crews make our Dubai junk removal a practical choice for fast, reliable clearouts."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* LOCAL TRUST SECTION */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={dubai}
              alt="Dubai skyline - local junk removal dubai service"
              className="rounded-3xl shadow-pop aspect-video object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Local Experts in Rubbish Removal Dubai</h2>
            <p className="mt-4 text-muted-foreground">
              As a locally owned team offering complete <strong>junk removal services in Dubai</strong>, we understand the specific needs of local residents and businesses. Whether it's <strong>house clearance dubai</strong> in Arabian Ranches or <strong>villa clearance dubai</strong> in Business Bay, we provide a seamless experience.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our <strong>junk collection dubai</strong> covers everything from old mattresses and bulky furniture to garden waste. We keep clearouts simple with professional <strong>waste removal dubai</strong> and responsible disposal practices.
            </p>
            <ul className="mt-6 space-y-3">
              {["Licensed Junk Removal Dubai", "Eco-friendly Rubbish Removal Dubai", "Affordable Furniture Removal Dubai"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </Container>
      </section>

      {/* AREAS */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-surface">
        <div className="absolute inset-0 -z-10">
          <img src={dubai} alt="" className="h-full w-full object-cover opacity-[0.03]" loading="lazy" />
        </div>
        <Container>
          <SectionHeading
            eyebrow="Areas We Serve"
            title="Junk removal near me in Dubai"
            subtitle="From Dubai Marina to Mirdif, our junk pickup dubai crews are nearby for same-day collection whenever possible."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {AREAS.map((a, i) => (
              <motion.span
                key={a}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.02 }}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition hover:border-primary hover:text-primary"
              >
                {a}
              </motion.span>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/areas" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              View all areas for waste collection dubai <HiArrowRight />
            </Link>
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Customer Stories"
            title="What Dubai residents say"
            subtitle="Real reviews from customers who chose our junk removal service dubai for quick, tidy clearouts."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(t.rating)].map((_, k) => <FaStar key={k} />)}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">"{t.text}"</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.area}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Junk removal dubai frequently asked questions"
            subtitle="Quick answers about pricing, scheduling, cheap junk removal dubai options, and what we handle for waste collection dubai."
          />
          <FAQ />
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 md:py-24">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Get In Touch"
              title="Book your junk removal dubai service"
              subtitle="Tell us what you need removed and we'll send clear pricing for junk pickup dubai, rubbish removal dubai, or full house clearance dubai."
              center={false}
            />
            <div className="mt-8 space-y-4 text-sm">
              <a href={telLink} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary"><FaTruck /></div>
                <div>
                  <p className="font-semibold text-foreground">Call us for junk pickup dubai</p>
                  <p className="text-muted-foreground">{SITE.phoneDisplay}</p>
                </div>
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-accent">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><FaWhatsapp /></div>
                <div>
                  <p className="font-semibold text-foreground">WhatsApp for same day junk removal dubai</p>
                  <p className="text-muted-foreground">Fast response</p>
                </div>
              </a>
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
