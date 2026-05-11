import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE, AREAS, waLink } from "@/lib/site";
import dubai from "@/assets/dubai.jpg";

export const Route = createFileRoute("/areas")({
  head: () => ({
    meta: [
      { title: `Areas We Serve | Junk Removal Dubai — ${SITE.name}` },
      { name: "description", content: "Junk Services Dubai serves all major Dubai areas — Marina, Downtown, Palm Jumeirah, JVC, Business Bay, Al Barsha, Arabian Ranches and more." },
      { property: "og:title", content: "Junk Removal Areas in Dubai" },
      { property: "og:description", content: "We serve every major neighbourhood in Dubai with same-day junk removal." },
      { property: "og:image", content: `${SITE.url}/og.jpg` },
    ],
  }),
  component: AreasPage,
});

function AreasPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface py-16 md:py-24">
        <div className="absolute inset-0 -z-10">
          <img src={dubai} alt="" className="h-full w-full object-cover opacity-[0.1]" />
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
              <motion.div
                key={a}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 8) * 0.04 }}
                className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary hover:shadow-card"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Junk Removal {a}</p>
                  <p className="text-xs text-muted-foreground">Same-day service available</p>
                </div>
              </motion.div>
            ))}
          </div>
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
