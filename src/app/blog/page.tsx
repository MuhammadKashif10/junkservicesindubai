import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogCard } from "@/components/blog/BlogCard";
import { pageMeta } from "@/lib/seo";
import { blogListingJsonLd, webPageJsonLd, breadcrumbId, BLOG_ID } from "@/lib/schema";
import { SITE, waLink } from "@/lib/site";
import { getAllPosts, blogUrl } from "@/lib/blog";
import dubai from "@/assets/dubai.webp";

// ISR: daily fallback re-render. Scheduled posts go live just after midnight (Asia/Dubai) via
// the daily cron in vercel.json -> /api/revalidate, which revalidates the blog routes.
export const revalidate = 86400;

const TITLE = `Blog | Junk Removal Tips & Guides for Dubai — ${SITE.name}`;
const DESCRIPTION =
  "Practical guides, tips and local advice on junk removal, decluttering, appliance disposal and responsible waste clearance across Dubai.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/blog",
  ogTitle: "Junk Removal Blog | Tips & Guides for Dubai",
  ogDescription:
    "Guides and local advice on junk removal, decluttering and responsible waste disposal in Dubai.",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const listingJsonLd = blogListingJsonLd(
    posts.map((p) => ({ title: p.title, url: `${SITE.url}${blogUrl(p.slug)}` })),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingJsonLd) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/blog",
              name: TITLE,
              description: DESCRIPTION,
              type: "CollectionPage",
              breadcrumbId: breadcrumbId("/blog"),
              // The Blog collection entity already exists (blogListingJsonLd,
              // @id BLOG_ID) — reuse it rather than inventing a new one.
              mainEntityId: BLOG_ID,
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-surface py-16 md:py-24">
        <div className="absolute inset-0 -z-10">
          <Image src={dubai} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.06]" />
        </div>
        <Container className="text-center">
          <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            Blog
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold text-foreground text-balance md:text-5xl">
            Junk removal tips &amp; guides for Dubai
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Practical advice on decluttering, disposal and clearing your space — from the crews who do it across Dubai every day.
          </p>
        </Container>
      </section>

      {/* ARTICLES */}
      <section className="py-16 md:py-24">
        <Container>
          {posts.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Latest Articles"
                title="From the Junk Services Dubai blog"
                subtitle="Guides, checklists and local know-how to make your next clearout effortless."
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p, i) => (
                  <BlogCard key={p.slug} post={p} index={i} />
                ))}
              </div>
            </>
          ) : (
            /* Empty state — Phase 1 ships the system before any articles exist. */
            <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card px-8 py-16 text-center shadow-soft">
              <h2 className="text-2xl font-bold text-foreground">Articles coming soon</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                We&apos;re putting together practical guides on junk removal, decluttering and responsible disposal in Dubai. Check back shortly — or message us now if you need a pickup today.
              </p>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-soft transition hover:opacity-90"
              >
                <FaWhatsapp className="h-5 w-5" /> WhatsApp Now
              </a>
            </div>
          )}
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="rounded-3xl gradient-hero px-8 py-12 text-center text-primary-foreground shadow-pop md:px-16 md:py-16">
            <h2 className="text-3xl font-bold text-balance md:text-4xl">Need junk gone today?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">
              Skip the reading and book a pickup — send us a quick photo on WhatsApp for instant pricing.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:opacity-90"
              >
                WhatsApp Now
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
