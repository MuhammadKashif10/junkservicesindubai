#!/usr/bin/env node
/**
 * Upload /public image directories to Cloudflare R2 and record verified
 * objects in src/lib/imageCdnManifest.json (the runtime gate — see
 * src/lib/imageCdn.ts).
 *
 * Idempotent and resumable: an object whose R2 ETag already equals the local
 * MD5 is skipped. Bytes are uploaded unchanged (filenames + embedded metadata
 * preserved); Content-Type and Cache-Control are set as HTTP metadata, and a
 * sha256 is stored as custom metadata for audit.
 *
 * Usage:
 *   node --env-file=.env.local scripts/cloudflare/migrate-images.mjs --dry-run
 *   node --env-file=.env.local scripts/cloudflare/migrate-images.mjs
 *   node --env-file=.env.local scripts/cloudflare/migrate-images.mjs --only=<file-substring>
 *
 * Required env (never commit these): R2_ACCOUNT_ID, R2_ACCESS_KEY_ID,
 * R2_SECRET_ACCESS_KEY, R2_BUCKET. Optional: R2_CACHE_CONTROL, R2_CONCURRENCY.
 */
import { createHash } from "node:crypto";
import { readFile, readdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AwsClient } from "aws4fetch";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PUBLIC_DIR = path.join(ROOT, "public");
const MANIFEST_PATH = path.join(ROOT, "src/lib/imageCdnManifest.json");
/** Must mirror CDN_PATH_PREFIXES in src/lib/imageCdn.ts (without the leading slash). */
const DIRS = ["blog"];
const IMAGE_EXT_RE = /\.(webp|png|jpe?g|avif|gif|svg)$/i;
const CONTENT_TYPES = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", avif: "image/avif", gif: "image/gif", svg: "image/svg+xml" };

const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const ONLY = [...args].find((a) => a.startsWith("--only="))?.slice(7);

const env = (k, required = true) => {
  const v = process.env[k]?.trim();
  if (required && !v && !DRY) {
    console.error(`Missing env var ${k}. See scripts/cloudflare/README.md.`);
    process.exit(1);
  }
  return v;
};

const ACCOUNT = env("R2_ACCOUNT_ID");
const BUCKET = env("R2_BUCKET");
const client = DRY
  ? null
  : new AwsClient({
      accessKeyId: env("R2_ACCESS_KEY_ID"),
      secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
      service: "s3",
      region: "auto",
    });
const CACHE_CONTROL = env("R2_CACHE_CONTROL", false) || "public, max-age=604800, stale-while-revalidate=86400";
const CONCURRENCY = Number(env("R2_CONCURRENCY", false) || 8);

const objectUrl = (key) =>
  `https://${ACCOUNT}.r2.cloudflarestorage.com/${BUCKET}/${key.split("/").map(encodeURIComponent).join("/")}`;

async function listLocal() {
  const out = [];
  for (const dir of DIRS) {
    for (const name of (await readdir(path.join(PUBLIC_DIR, dir))).sort()) {
      if (!IMAGE_EXT_RE.test(name)) continue;
      const file = path.join(PUBLIC_DIR, dir, name);
      if (!(await stat(file)).isFile()) continue;
      if (ONLY && !name.includes(ONLY)) continue;
      out.push({ key: `${dir}/${name}`, file });
    }
  }
  return out;
}

async function withRetry(fn, label, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i >= tries) throw new Error(`${label}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 500 * 2 ** i));
    }
  }
}

async function remoteEtag(key) {
  const res = await client.fetch(objectUrl(key), { method: "HEAD" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HEAD ${res.status}`);
  return res.headers.get("etag")?.replaceAll('"', "") ?? null;
}

async function processOne({ key, file }) {
  const body = await readFile(file);
  const md5 = createHash("md5").update(body).digest("hex");
  const sha256 = createHash("sha256").update(body).digest("hex");
  const ext = key.split(".").pop().toLowerCase();
  if (DRY) return { key, md5, size: body.length, status: "planned" };

  const existing = await withRetry(() => remoteEtag(key), `HEAD ${key}`);
  if (existing === md5) return { key, md5, size: body.length, status: "skipped" };

  await withRetry(async () => {
    const res = await client.fetch(objectUrl(key), {
      method: "PUT",
      body,
      headers: {
        "Content-Type": CONTENT_TYPES[ext],
        "Cache-Control": CACHE_CONTROL,
        "Content-MD5": Buffer.from(md5, "hex").toString("base64"),
        "x-amz-meta-sha256": sha256,
        "x-amz-meta-source": `public/${key}`,
      },
    });
    if (!res.ok) throw new Error(`PUT ${res.status} ${(await res.text()).slice(0, 200)}`);
  }, `PUT ${key}`);

  const after = await withRetry(() => remoteEtag(key), `verify ${key}`);
  if (after !== md5) throw new Error(`verify ${key}: ETag ${after} != local MD5 ${md5}`);
  return { key, md5, size: body.length, status: existing ? "replaced" : "uploaded" };
}

async function main() {
  const files = await listLocal();
  console.log(`${DRY ? "[dry-run] " : ""}${files.length} image(s) in public/{${DIRS.join(",")}} → r2://${BUCKET ?? "<R2_BUCKET>"}`);

  const results = [];
  const failures = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, files.length) }, async () => {
      while (next < files.length) {
        const item = files[next++];
        try {
          const r = await processOne(item);
          results.push(r);
          if (r.status !== "skipped" && r.status !== "planned") console.log(`  ${r.status.padEnd(8)} ${r.key}`);
        } catch (err) {
          failures.push({ key: item.key, error: err.message });
          console.error(`  FAILED   ${item.key} — ${err.message}`);
        }
      }
    }),
  );

  const count = (s) => results.filter((r) => r.status === s).length;
  const bytes = results.reduce((n, r) => n + r.size, 0);
  console.log(
    `\nplanned=${count("planned")} uploaded=${count("uploaded")} replaced=${count("replaced")} skipped=${count("skipped")} failed=${failures.length} (${(bytes / 1048576).toFixed(1)} MB)`,
  );
  if (count("replaced")) {
    console.log("NOTE: replaced objects keep their URL; browsers may hold the old copy until Cache-Control expires.");
  }
  if (DRY) return;

  // Manifest: merge so --only runs don't drop earlier entries; only verified keys are written.
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, "utf8"));
  const filesMap = { ...(manifest.files ?? {}) };
  for (const r of results) filesMap[r.key] = r.md5;
  for (const f of failures) delete filesMap[f.key];
  manifest.files = Object.fromEntries(Object.entries(filesMap).sort(([a], [b]) => a.localeCompare(b)));
  manifest.bucket = BUCKET;
  manifest.updatedAt = new Date().toISOString();
  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Manifest: ${Object.keys(manifest.files).length} verified object(s) → src/lib/imageCdnManifest.json`);

  if (failures.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
