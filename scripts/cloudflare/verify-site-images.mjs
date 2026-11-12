#!/usr/bin/env node
/**
 * End-to-end image verification for a running site (local `next start` or
 * production). Exits non-zero on any problem.
 *
 *   node scripts/cloudflare/verify-site-images.mjs --base=http://localhost:3000
 *   node scripts/cloudflare/verify-site-images.mjs --base=https://www.junkserviceindubai.com
 *
 * Checks:
 *  1. Crawls every URL in /sitemap.xml and extracts every image reference:
 *     <img src/srcset>, <link rel=preload as=image>, og:image, twitter:image,
 *     and JSON-LD "image" values. Each unique image must return 200 with an
 *     image/* Content-Type (a 301 hop is followed once and reported).
 *  2. Legacy URLs: every manifest key at <base>/blog/<file> must 301 to the
 *     CDN URL when NEXT_PUBLIC_IMAGE_CDN_URL is set (or --cdn=...), and every
 *     non-migrated /public/blog file must still return 200.
 *  3. Manifest integrity: every manifest entry's MD5 matches the local file
 *     (catches an image replaced locally but not re-uploaded).
 */
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");
const BASE = (arg("base") || "http://localhost:3000").replace(/\/+$/, "");
const CDN = (arg("cdn") ?? process.env.NEXT_PUBLIC_IMAGE_CDN_URL ?? "").trim().replace(/\/+$/, "");
const PROD_ORIGIN = "https://www.junkserviceindubai.com";
const CONCURRENCY = 8;

const problems = [];
const warn = (msg) => problems.push(msg);

async function pool(items, fn) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]);
    }),
  );
}

/** Production-absolute URLs (OG / JSON-LD) are checked against BASE when testing locally. */
const toBase = (u) => (BASE !== PROD_ORIGIN && u.startsWith(PROD_ORIGIN) ? BASE + u.slice(PROD_ORIGIN.length) : u);

const decodeHtml = (s) => s.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");

function extractImages(html, pageUrl) {
  const found = new Set();
  const add = (u) => {
    if (!u || u.startsWith("data:")) return;
    found.add(new URL(decodeHtml(u), pageUrl).href);
  };
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    add(tag.match(/\ssrc="([^"]+)"/i)?.[1]);
    const srcset = tag.match(/\ssrcset="([^"]+)"/i)?.[1];
    if (srcset) decodeHtml(srcset).split(",").forEach((c) => add(c.trim().split(/\s+/)[0]));
  }
  for (const m of html.matchAll(/<link\b[^>]*rel="preload"[^>]*>/gi)) {
    if (!/as="image"/i.test(m[0])) continue;
    add(m[0].match(/\shref="([^"]+)"/i)?.[1]);
    const ss = m[0].match(/imagesrcset="([^"]+)"/i)?.[1];
    if (ss) decodeHtml(ss).split(",").forEach((c) => add(c.trim().split(/\s+/)[0]));
  }
  for (const m of html.matchAll(/<meta\b[^>]*(?:property|name)="(?:og:image|twitter:image)"[^>]*>/gi)) {
    add(m[0].match(/content="([^"]+)"/i)?.[1]);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (n && typeof n === "object") {
          for (const [k, v] of Object.entries(n)) {
            if (k === "image" || k === "logo") {
              [v].flat().forEach((x) => add(typeof x === "string" ? x : x?.url));
            } else walk(v);
          }
        }
      };
      walk(JSON.parse(m[1]));
    } catch {
      warn(`${pageUrl}: unparseable JSON-LD block`);
    }
  }
  return [...found].map(toBase);
}

async function checkImage(url, referrers) {
  let res = await fetch(url, { redirect: "manual" });
  let note = "";
  if (res.status === 301 || res.status === 308) {
    const loc = new URL(res.headers.get("location"), url).href;
    note = ` (via ${res.status} → ${loc})`;
    res = await fetch(loc, { redirect: "manual" });
  }
  const type = res.headers.get("content-type") || "";
  await res.arrayBuffer().catch(() => {});
  if (res.status !== 200 || !type.startsWith("image/")) {
    warn(`BROKEN ${url}${note} → ${res.status} ${type} (on ${[...referrers].slice(0, 2).join(", ")})`);
  }
}

async function main() {
  console.log(`Base: ${BASE}\nCDN:  ${CDN || "(disabled)"}\n`);
  const manifest = JSON.parse(await readFile(path.join(ROOT, "src/lib/imageCdnManifest.json"), "utf8"));
  const keys = Object.keys(manifest.files ?? {});

  // 1. Crawl sitemap pages.
  const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const pages = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toBase(m[1]));
  const images = new Map(); // url -> Set(pages)
  await pool(pages, async (p) => {
    const res = await fetch(p);
    if (res.status !== 200) return warn(`PAGE ${p} → ${res.status}`);
    for (const img of extractImages(await res.text(), p)) {
      if (!images.has(img)) images.set(img, new Set());
      images.get(img).add(p);
    }
  });
  const cdnRefs = [...images.keys()].filter((u) => CDN && u.startsWith(CDN));
  console.log(`1. ${pages.length} pages, ${images.size} unique image URLs (${cdnRefs.length} on CDN)`);
  await pool([...images.entries()], ([u, refs]) => checkImage(u, refs));

  // 2. Legacy /blog/<file> URLs.
  const local = (await readdir(path.join(ROOT, "public/blog"))).filter((f) => /\.(webp|png|jpe?g|avif|gif|svg)$/i.test(f));
  const keySet = new Set(keys);
  let redirected = 0;
  let served = 0;
  await pool(local, async (name) => {
    const key = `blog/${name}`;
    const url = `${BASE}/blog/${encodeURIComponent(name)}`;
    const res = await fetch(url, { redirect: "manual" });
    await res.arrayBuffer().catch(() => {});
    if (CDN && keySet.has(key)) {
      const expected = `${CDN}/blog/${encodeURIComponent(name)}`;
      const loc = res.headers.get("location");
      if (res.status !== 301 || loc !== expected) warn(`REDIRECT ${url} → ${res.status} ${loc ?? ""} (expected 301 ${expected})`);
      else redirected++;
    } else if (res.status !== 200) {
      warn(`LEGACY ${url} → ${res.status} (expected 200 from Vercel)`);
    } else served++;
  });
  console.log(`2. legacy /blog files: ${redirected} → 301 to CDN, ${served} still served locally`);

  // 3. Manifest integrity.
  let stale = 0;
  for (const key of keys) {
    try {
      const md5 = createHash("md5").update(await readFile(path.join(ROOT, "public", key))).digest("hex");
      if (md5 !== manifest.files[key]) {
        stale++;
        warn(`STALE ${key}: local file changed since upload — re-run migrate-images.mjs`);
      }
    } catch {
      /* local copy deleted after verification — fine, the R2 object is authoritative */
    }
  }
  console.log(`3. manifest: ${keys.length} entries, ${stale} stale`);

  if (problems.length) {
    console.log(`\n${problems.length} problem(s):`);
    problems.slice(0, 100).forEach((p) => console.log(`  - ${p}`));
    process.exit(1);
  }
  console.log("\nAll image checks passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
