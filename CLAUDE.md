# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing/SEO site for **Junk Services Dubai**, a junk-removal business in Dubai, UAE. Next.js 15 App Router, statically generated (SSR/SSG), content-driven — every page's copy lives in typed data files under `src/lib/`, not hardcoded in JSX. The business goal is organic search ranking, so schema.org JSON-LD, metadata, and internal linking are first-class concerns, not an afterthought.

The repo was migrated from a Vite + TanStack Router client-side SPA (originally scaffolded by Lovable — see `.lovable/`) to Next.js App Router so crawlers/AI answer engines get real server-rendered HTML. That migration is tracked in phases; `next.config.ts` still has a comment noting `eslint.config.js` targets the old Vite/TanStack setup (lint is skipped during builds — `eslint: { ignoreDuringBuilds: true }` — until that's cleaned up).

## Commands

```bash
npm run dev      # next dev
npm run build    # next build (production build — do this to verify changes, since lint is skipped in build)
npm run start    # next start (serve the production build)
npm run lint     # next lint
npm run format   # prettier --write .
```

There is no test suite in this repo. Verify changes with `npm run build` (catches type errors and broken static generation across every `/services/[slug]`, `/areas/[slug]`, and `/blog/[slug]` route) and by checking the rendered page.

Contact form (`src/app/api/contact/route.ts`) needs `EMAIL_USER`, `EMAIL_PASS`, `ADMIN_EMAIL` env vars (Gmail via nodemailer) to actually send; without them it returns a 503 telling the user to WhatsApp instead.

## Architecture: content model, not a CMS

The core pattern of this codebase: **routes are dumb templates, content is data.** To change what a page says, edit a data file in `src/lib/`, not the route component.

- **`src/lib/site.ts`** — single source of truth: `SITE` (brand/contact constants), `SERVICES[]`, `AREAS[]`, homepage `FAQS[]`, and the shared content types (`ContentBlock`, `Inline`, `CTAContent`, `LinkRef`, `FAQ`). Also owns routing helpers (`serviceUrl`, `areaUrl`, `getService`, `getArea`, `otherServices`, `otherAreas`) — never build these paths ad hoc elsewhere.
- **`src/lib/serviceContent.ts`** / **`src/lib/areaContent.ts`** — the actual authored copy (one `const ...Content` object per service/area: `seoTitle`, `seoDescription`, `intro`, `body: ContentBlock[]`, `cta`, `relatedAreas`, `faqs`). Spread into the matching `SERVICES`/`AREAS` record in `site.ts` (`{ slug: "...", ..., ...someContent }`).
- **`src/lib/blog.ts`** + **`src/lib/blogContent.ts`** — same pattern for the blog: types/helpers in `blog.ts`, authored `BlogPost` records (superset of `ContentBlock`, adding `h3`/`quote`/`image`/`table` blocks) in `blogContent.ts`, exported as `blogPosts` and merged into `BLOG_POSTS`.
- **`src/lib/seo.ts`** — `pageMeta()` builds every page's `Metadata` (canonical, Open Graph, Twitter) from a page path. Always route metadata through this, don't hand-roll `Metadata` objects.
- **`src/lib/schema.ts`** — JSON-LD builders (`serviceJsonLd`, `areaServiceJsonLd`, `faqPageJsonLd`, `blogPostingJsonLd`, `blogListingJsonLd`, `breadcrumbJsonLd`). `LOCALBUSINESS_ID`/`ORGANIZATION_ID` are stable `@id`s referencing the entities declared once in `app/layout.tsx` — spoke schema links to them via `{ "@id": LOCALBUSINESS_ID }` rather than redeclaring the business.

### Two render branches per dynamic page

`src/app/services/[slug]/page.tsx` and `src/app/areas/[slug]/page.tsx` each check `const authored = !!entity.body && entity.body.length > 0`:

- **Authored layout** (body present): full gold-standard section set, rendered via `<ContentBody blocks={entity.body!} />`.
- **Lean auto layout** (no body yet): fallback using `intro`/`description` plus generic internal-linking grids.

As of the last migration-phase check-in, all 9 service pages are authored; area pages were still lean-auto pending a separate content pass. Check the current `AREAS`/`SERVICES` records in `src/lib/site.ts` for up-to-date status rather than assuming.

### Frozen content templates — do not deviate

Two page types have a **frozen gold-standard structure** that every new/edited page of that type must match exactly (section order, heading hierarchy, FAQ count, word count, internal-link counts):

- **Service pages** — benchmark is Furniture Removal Dubai (`furnitureRemovalContent` in `serviceContent.ts`). 12-section order from H1 through FAQ (exactly 5, H3 each) to CTA to internal-linking sections; ~700–1100 words.
- **Area pages** — benchmark is Dubai Marina (`dubaiMarinaContent` in `areaContent.ts`). 8 mandatory elements (community type, landmarks, property types, access/logistics, residential + commercial scenarios, 5 unique FAQs) across 5 authored H2s; ~900–1300 words; section order after the body is CTA → `AreaLocationSection` (global map, Al Safa/Street 19 — never invent a new location) → related areas.

Full frozen specs are in this project's Claude memory (`master-service-page-template`, `area-page-benchmark`) — consult those before authoring or editing a service/area page.

### Business copy constraints (hard rules, not style preferences)

- **Never** add pages/services for construction, renovation, or demolition waste/debris removal — out of business scope.
- **Never** use "Free Quote", "Get Quote", "Free Estimate", "Request a Quote/Estimate" anywhere in copy, buttons, or metadata.
- CTAs are limited to: Contact Us, Call Now, WhatsApp Us, Book a Pickup, Schedule a Pickup, Arrange Collection, Speak With Our Team.

### Blog conventions

- Every article uses **exactly 2 images: 1 featured + 1 inline** — never more. Both must be **unique** — never reuse another article's image, never reuse the homepage `hero` asset. Prefer generating a unique, relevant image when an image-generation tool is available; fall back to the Pexels/stock sourcing workflow only when it isn't, or when it can't produce a suitable image (full pipeline: `ARTICLE_STANDARDS.md` §27/§40). Images live in `public/blog/` as WebP (`<slug>-featured.webp` + `<slug>-<description>.webp`), referenced as plain string paths (not imported static assets) so `featuredImage`/inline `src` stay JSON-serializable data.
- Blog images are also served from Cloudflare R2 via a Worker (`src/lib/imageCdn.ts`, runbook `scripts/cloudflare/README.md`). Keep authoring plain `/blog/x.webp` paths; after adding or replacing images run `npm run images:migrate` and commit the updated `src/lib/imageCdnManifest.json`. Images not in the manifest automatically fall back to `/public`.
- `publishedAt` must be the real date the article is authored (session's current date) — never copied from another post or guessed.
- **Scheduling:** Set the publish date to a future date to schedule an article; it is deployed but stays hidden (404, not in listings/sitemap/feed) until that date (Asia/Dubai), then goes live automatically shortly after midnight Asia/Dubai (daily Vercel cron -> `/api/revalidate`, needs the `CRON_SECRET` env var; 24h ISR fallback otherwise). Public code must read posts via `getAllPosts()`/`getPost()` (published-only, see `isPublished()` in `src/lib/blog.ts`); `ALL_BLOG_POSTS_UNFILTERED` is the raw list for internal tooling only.
- `src/lib/blog.ts` derives word count, reading time, table of contents, and related-article ordering from the `body` array automatically — don't hand-maintain those.

## Rendering/SEO wiring that must stay consistent

- `generateStaticParams` in every `[slug]/page.tsx` enumerates from the `SERVICES`/`AREAS`/`BLOG_POSTS` arrays — adding an entry to the data file is sufficient to get a new static route; no route/template changes needed.
- `src/app/sitemap.ts` and the internal-linking helpers (`otherServices`, `otherAreas`, `relatedPosts`) also read from those same arrays — nothing about routing is manually duplicated per page.
- JSON-LD (`<script type="application/ld+json">`) is rendered server-side inline in the page component, not injected client-side — this matters for crawlers reading initial HTML.
- Path aliases: `@/*` → `src/*` (see `tsconfig.json`).
- Images: `next/image` with AVIF→WebP negotiation configured in `next.config.ts`; static imports from `src/assets/` for shared/service images, plain `/public` paths for blog images.
