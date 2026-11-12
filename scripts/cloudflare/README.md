# Blog images on Cloudflare R2 — runbook

Blog images (`public/blog/**`, 924 files, about 99 MB) are stored in a **Cloudflare R2** bucket and served by a small **Cloudflare Worker** on `workers.dev`. The site's domain DNS stays on Vercel, so no Cloudflare custom domain is needed.

```
Browser ──► https://jsd-images.<account>.workers.dev/blog/<file>  ──► Worker ──► R2 bucket (key: blog/<file>)
Old URL  ──► https://www.junkserviceindubai.com/blog/<file>  ── 301 ──┘   (src/middleware.ts)
```

## How it works

| Piece | File | Role |
|---|---|---|
| URL mapping | `src/lib/imageCdn.ts` | `cdnSrc()` rewrites `/blog/x.webp` to the CDN URL **only if** `NEXT_PUBLIC_IMAGE_CDN_URL` is set **and** the file is in the manifest. |
| Upload manifest | `src/lib/imageCdnManifest.json` | Written by the upload script after each object is uploaded and its checksum verified. Commit it. |
| Wiring | `src/lib/blog.ts` | Posts are mapped once at assembly, so cards, article images, the LCP preload, `og:image`, Twitter and BlogPosting JSON-LD all get the same URL. |
| Legacy 301 | `src/middleware.ts` | `/blog/<image>` gets a 301 to the CDN for files in the manifest. Article pages (`/blog/<slug>`) never match. |
| Preconnect | `src/app/layout.tsx` | `<link rel="preconnect">` to the CDN when enabled. |
| Worker | `cloudflare/image-worker/` | Read-only GET/HEAD from R2. Supports ETag/304 and Range, sets long browser caching and a `robots.txt` that allows `/blog/`. |
| Upload | `scripts/cloudflare/migrate-images.mjs` | Idempotent S3-API upload. Unchanged files are skipped and the manifest is updated. |
| Verify | `scripts/cloudflare/verify-site-images.mjs` | Crawls the sitemap and checks every image reference, every legacy 301 and manifest integrity. |

**Fail-safe:** an image missing from the manifest (for example a new article image you forgot to upload) keeps its `/public` URL on Vercel, so it can't break.

**Unchanged on purpose:** `src/assets/*` (logo, hero and service images are content-hashed Next.js build assets, and the hero is the LCP image, which stays same-origin), `public/og.jpg` and the icons. Alt text, filenames, image bytes and embedded metadata, page URLs and canonicals don't change. The site has no image sitemap today, so there's nothing to migrate there.

## Environment variables

| Variable | Local `.env.local` | Vercel Production | Secret? |
|---|---|---|---|
| `NEXT_PUBLIC_IMAGE_CDN_URL` | Yes (optional, to test) | **Yes**: `https://jsd-images.<account>.workers.dev` | No |
| `R2_ACCOUNT_ID` | Yes | **No** | Low |
| `R2_ACCESS_KEY_ID` | Yes | **No** | **Yes** |
| `R2_SECRET_ACCESS_KEY` | Yes | **No** | **Yes** |
| `R2_BUCKET` | Yes (`junkserviceindubai`) | **No** | No |
| `R2_CACHE_CONTROL`, `R2_CONCURRENCY` | Optional | No | No |

Vercel only needs `NEXT_PUBLIC_IMAGE_CDN_URL`. Uploads happen from your machine, never during the Vercel build. The value is inlined at build time, so **changing it requires a redeploy**. Leave it unset for Preview deployments if you want previews to keep serving images from Vercel.

## 1. One-time Cloudflare setup

1. **R2 → Create bucket:** name it `junkserviceindubai` (must match `cloudflare/image-worker/wrangler.jsonc` and `R2_BUCKET`). Leave **Public access / r2.dev disabled**, because the Worker is the only public path.
2. **R2 → Manage API tokens → Create API token:** choose *Object Read & Write*, restricted to that bucket. Copy the Access Key ID, Secret Access Key and Account ID into `.env.local` (template: `.env.example`).
3. **Deploy the Worker** (this deploys to Cloudflare, not Vercel):
   ```bash
   cd cloudflare/image-worker
   npm install
   npx wrangler login
   npm run deploy        # prints https://jsd-images.<account>.workers.dev
   ```

## 2. Upload (migration)

```bash
npm run images:migrate:dry    # lists the 924 files, uploads nothing
npm run images:migrate        # uploads, verifies each ETag == local MD5, writes the manifest
npm run images:migrate        # running it again should show skipped=924 (idempotent)
```

Spot-check a file on the public Worker:
```bash
curl -I https://jsd-images.<account>.workers.dev/blog/15-minute-daily-decluttering-habit-featured.webp
# expect 200, content-type: image/webp, cache-control: public, max-age=604800...
```

## 3. Verify locally (before any deploy)

```bash
# .env.local: NEXT_PUBLIC_IMAGE_CDN_URL=https://jsd-images.<account>.workers.dev
npm run build && npm run start
npm run images:verify -- --base=http://localhost:3000
```
This should end with `All image checks passed.` Also open a few articles in the browser, check that images render, and confirm in the Network tab that they load from `workers.dev`.

Known pre-existing issue (not caused by the migration): `/blog/junk-removal-dubai-complete-guide-featured.webp` is referenced by the post `junk-removal-dubai-complete-guide` but the file has never existed in `public/blog`.

## 4. Production rollout (when you decide to)

1. Commit the code plus the populated `src/lib/imageCdnManifest.json`.
2. Vercel → Settings → Environment Variables → Production: `NEXT_PUBLIC_IMAGE_CDN_URL=https://jsd-images.<account>.workers.dev`.
3. Deploy, then run `npm run images:verify -- --base=https://www.junkserviceindubai.com`.
4. Use Google's Rich Results Test on one article (BlogPosting `image` should resolve), check the URL Inspection "live test" screenshot, and run PageSpeed on one article (LCP).
5. Watch Search Console → Performance → Search type: Image for 2–6 weeks. A temporary dip in **image** search impressions while Google follows the 301s is normal. Web rankings are unaffected because page URLs don't change.

## Ongoing: new or replaced article images

Add the file to `public/blog/` as usual, run `npm run images:migrate` (only new or changed files upload), then commit the updated manifest along with the article. If you forget, the image is simply served from Vercel, so nothing breaks. `images:verify` reports **STALE** if a local file changed after it was uploaded.

Replacing an image under the **same filename**: re-run the upload. Browsers that already cached the old copy keep it for up to 7 days (`max-age=604800`).

## Rollback

| Level | Action | Effect |
|---|---|---|
| 1. Instant | Remove `NEXT_PUBLIC_IMAGE_CDN_URL` in Vercel and redeploy | All image URLs revert to `/public` paths, the 301s stop, and the site is byte-identical to before. |
| 2. Code | `git revert` the migration commit | Removes the integration entirely. |

**Keep the R2 bucket and Worker running after any rollback** (for at least 6 months), so CDN URLs Google indexed during the rollout keep resolving.

**Do not delete `public/blog` files** until production has been verified and image search traffic has been stable for 30+ days. Even then, files listed in the manifest are the only ones safe to remove. Level 1 rollback after deletion means restoring them from git first.

## Free-plan limits and monitoring

- **Workers Free: 100,000 requests/day** (resets 00:00 UTC). Past that, `workers.dev` returns error 1027 and images fail. There's no "fail open" option without a custom domain. A first blog page view costs about 3–6 Worker requests; repeat views cost none (7-day browser cache). Crawlers count too. Check *Workers & Pages → jsd-images → Metrics* weekly. If daily requests approach about 60k, upgrade to **Workers Paid ($5/mo, 10M requests included)** or roll back (level 1).
- **R2 Free:** 10 GB storage, 1M Class A (writes) and 10M Class B (reads) per month, with free egress. Current usage is about 0.1 GB.
- **Edge caching:** Cloudflare only guarantees the Cache API on custom domains. On `workers.dev` each uncached request reads from R2. If DNS ever moves to Cloudflare, attach a custom domain such as `images.junkserviceindubai.com` to the Worker for edge caching and branding, then 301 `workers.dev` to it from the Worker.
