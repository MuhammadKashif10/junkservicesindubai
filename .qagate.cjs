// §42 QA gate — mechanical checks across the three new articles.
// blogContent.ts carries only a type import, so it transpiles and loads standalone.
// SERVICES/AREAS/AUTHORS are read from source, since site.ts imports image assets
// that cannot resolve outside the bundler.
const path = require("path");
const fs = require("fs");
const ts = require("typescript");

const SLUGS = [
  "property-clearance-before-sale-dubai",
  "hotel-furniture-removal-dubai",
  "office-furniture-liquidation-dubai",
];

function loadContent() {
  const src = fs.readFileSync("./src/lib/blogContent.ts", "utf8");
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const out = path.join(require("os").tmpdir(), `blogContent.${process.pid}.cjs`);
  fs.writeFileSync(out, js);
  const mod = require(out);
  fs.unlinkSync(out);
  return mod.blogPosts;
}

const posts = loadContent();
const BLOG_POSTS = [...posts].sort(
  (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
);

const siteSrc = fs.readFileSync("./src/lib/site.ts", "utf8");
const blogSrc = fs.readFileSync("./src/lib/blog.ts", "utf8");
const servicesBlock = siteSrc.slice(
  siteSrc.indexOf("SERVICES"),
  siteSrc.indexOf("AREAS"),
);
const areasBlock = siteSrc.slice(siteSrc.indexOf("export const AREAS"));
const grabSlugs = (s) =>
  new Set([...s.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]));
const serviceSlugs = grabSlugs(servicesBlock);
const areaSlugs = grabSlugs(areasBlock);
const postSlugs = new Set(BLOG_POSTS.map((p) => p.slug));
const authorIds = new Set(
  [...blogSrc.matchAll(/id:\s*(?:DEFAULT_AUTHOR_ID|"([a-z0-9-]+)")/g)].map(
    (m) => m[1] ?? "editorial-team",
  ),
);

// Mirrors wordCount() in blog.ts over every readable field.
function wordCount(post) {
  const parts = [post.intro, post.quickAnswer ?? ""];
  post.body.forEach((b) => {
    if (b.kind === "h2" || b.kind === "h3" || b.kind === "quote") parts.push(b.text);
    else if (b.kind === "p") parts.push(inlineText(b.spans));
    else if (b.kind === "ul" || b.kind === "ol") parts.push(b.items.join(" "));
    else if (b.kind === "groups")
      parts.push(b.items.map((g) => `${g.label} ${g.text}`).join(" "));
    else if (b.kind === "image") parts.push(b.caption ?? "");
    else if (b.kind === "table")
      parts.push([...b.headers, ...b.rows.flat(), b.caption ?? ""].join(" "));
  });
  (post.keyTakeaways ?? []).forEach((k) => parts.push(k));
  (post.finalThoughts ?? []).forEach((p) => parts.push(inlineText(p)));
  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

const BANNED_WORDS = [
  "delve","leverage","utilize","facilitate","foster","bolster","underscore","unveil",
  "streamline","robust","comprehensive","pivotal","seamless","cutting-edge","groundbreaking",
  "transformative","multifaceted","holistic","furthermore","moreover","notwithstanding",
  "that being said","at its core","to put it simply","it is worth noting that","in the realm of",
  "in conclusion","to sum up","in the final analysis","all things considered","at the end of the day",
  "absolutely","actually","basically","certainly","clearly","definitely","essentially","extremely",
  "incredibly","obviously","quite","really","significantly","simply","truly","ultimately",
  "undoubtedly","very","municipal","municipality",
];
const BANNED_CTA = [
  "free quote","get quote","get a quote","free estimate","request a quote","request an estimate","quote request",
];

function inlineText(spans) {
  return spans.map((s) => (typeof s === "string" ? s : s.text)).join(" ");
}
function collectLinks(post) {
  const hrefs = [];
  const walkSpans = (spans) =>
    spans.forEach((s) => {
      if (typeof s !== "string" && s.href) hrefs.push(s.href);
    });
  post.body.forEach((b) => {
    if (b.kind === "p") walkSpans(b.spans);
  });
  (post.finalThoughts ?? []).forEach(walkSpans);
  (post.cta?.paragraphs ?? []).forEach(walkSpans);
  return hrefs;
}
function fullText(post) {
  const parts = [post.title, post.excerpt, post.seoTitle ?? "", post.seoDescription ?? "",
    post.intro, post.quickAnswer ?? "", post.featuredImageAlt];
  post.body.forEach((b) => {
    if (b.kind === "p") parts.push(inlineText(b.spans));
    else if (b.kind === "h2" || b.kind === "h3" || b.kind === "quote") parts.push(b.text);
    else if (b.kind === "ul" || b.kind === "ol") parts.push(b.items.join(" "));
    else if (b.kind === "groups") parts.push(b.items.map((g) => `${g.label} ${g.text}`).join(" "));
    else if (b.kind === "image") parts.push(`${b.alt} ${b.caption ?? ""}`);
    else if (b.kind === "table")
      parts.push([...b.headers, ...b.rows.flat(), b.caption ?? ""].join(" "));
  });
  (post.keyTakeaways ?? []).forEach((k) => parts.push(k));
  (post.faqs ?? []).forEach((f) => parts.push(`${f.q} ${f.a}`));
  (post.finalThoughts ?? []).forEach((p) => parts.push(inlineText(p)));
  if (post.cta) {
    parts.push(post.cta.heading ?? "");
    (post.cta.paragraphs ?? []).forEach((p) => parts.push(inlineText(p)));
  }
  return parts.join("\n");
}

let failures = 0;
const fail = (m) => { failures++; console.log(`  FAIL: ${m}`); };

// Cross-article uniqueness of metadata
const metaTitles = new Map();
const metaDescs = new Map();
BLOG_POSTS.forEach((p) => {
  const t = (p.seoTitle ?? p.title).trim().toLowerCase();
  const d = (p.seoDescription ?? p.excerpt).trim().toLowerCase();
  metaTitles.set(t, (metaTitles.get(t) ?? []).concat(p.slug));
  metaDescs.set(d, (metaDescs.get(d) ?? []).concat(p.slug));
});

// All image paths site-wide, for reuse detection
const imageUse = new Map();
BLOG_POSTS.forEach((p) => {
  const add = (src) => imageUse.set(src, (imageUse.get(src) ?? []).concat(p.slug));
  if (typeof p.featuredImage === "string") add(p.featuredImage);
  p.body.forEach((b) => { if (b.kind === "image" && typeof b.src === "string") add(b.src); });
});

// All FAQ questions on OTHER articles, for cross-article duplicate detection
const otherFaqs = new Map();
BLOG_POSTS.forEach((p) => {
  if (SLUGS.includes(p.slug)) return;
  (p.faqs ?? []).forEach((f) => {
    const k = f.q.trim().toLowerCase();
    otherFaqs.set(k, (otherFaqs.get(k) ?? []).concat(p.slug));
  });
});

console.log(`Total posts: ${BLOG_POSTS.length}\n`);

for (const slug of SLUGS) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  console.log(`── ${slug}`);
  if (!post) { fail("post not found"); continue; }

  const text = fullText(post);

  // 5. internal links
  const hrefs = collectLinks(post);
  hrefs.forEach((h) => {
    const m = /^\/(services|areas|blog)\/([a-z0-9-]+)$/.exec(h);
    if (!m) return fail(`in-body href not a clean internal path: ${h}`);
    const [, kind, s] = m;
    const ok = kind === "services" ? serviceSlugs.has(s)
      : kind === "areas" ? areaSlugs.has(s) : postSlugs.has(s);
    if (!ok) fail(`in-body href does not resolve: ${h}`);
  });
  (post.relatedServices ?? []).forEach((r) => {
    if (!serviceSlugs.has(r.slug)) fail(`relatedServices slug missing: ${r.slug}`);
  });
  (post.relatedAreas ?? []).forEach((r) => {
    if (!areaSlugs.has(r.slug)) fail(`relatedAreas slug missing: ${r.slug}`);
  });
  (post.relatedArticles ?? []).forEach((s) => {
    if (!postSlugs.has(s)) fail(`relatedArticles slug missing: ${s}`);
  });
  if ((post.relatedServices ?? []).length < 3 || (post.relatedServices ?? []).length > 5)
    fail(`relatedServices count ${(post.relatedServices ?? []).length} outside 3-5`);
  if ((post.relatedAreas ?? []).length < 3 || (post.relatedAreas ?? []).length > 5)
    fail(`relatedAreas count ${(post.relatedAreas ?? []).length} outside 3-5`);

  // 6/7. images unique + alt text present
  const imgs = [typeof post.featuredImage === "string" ? post.featuredImage : null,
    ...post.body.filter((b) => b.kind === "image").map((b) => (typeof b.src === "string" ? b.src : null))]
    .filter(Boolean);
  imgs.forEach((src) => {
    const users = imageUse.get(src) ?? [];
    if (users.length > 1) fail(`image reused across articles: ${src} -> ${users.join(", ")}`);
    const fsPath = path.join(__dirname, "public", src);
    if (!require("fs").existsSync(fsPath)) fail(`image file missing on disk: ${src}`);
  });
  if (!post.featuredImageAlt || post.featuredImageAlt.length < 25)
    fail("featuredImageAlt missing or too short");
  post.body.filter((b) => b.kind === "image").forEach((b) => {
    if (!b.alt || b.alt.length < 25) fail(`inline image alt missing or too short: ${b.src}`);
  });

  // 8/9. metadata uniqueness + length
  const st = (post.seoTitle ?? post.title);
  const sd = (post.seoDescription ?? post.excerpt);
  if ((metaTitles.get(st.trim().toLowerCase()) ?? []).length > 1)
    fail(`seoTitle duplicated: ${metaTitles.get(st.trim().toLowerCase()).join(", ")}`);
  if ((metaDescs.get(sd.trim().toLowerCase()) ?? []).length > 1)
    fail(`seoDescription duplicated: ${metaDescs.get(sd.trim().toLowerCase()).join(", ")}`);
  if (st.length < 45 || st.length > 62) fail(`seoTitle length ${st.length} outside 45-62`);
  if (sd.length < 138 || sd.length > 160) fail(`seoDescription length ${sd.length} outside 138-160`);

  // 10. FAQ uniqueness within + across
  const faqs = post.faqs ?? [];
  if (faqs.length < 5 || faqs.length > 8) fail(`FAQ count ${faqs.length} outside 5-8`);
  const seen = new Set();
  faqs.forEach((f) => {
    if (!f.q || !f.a) fail("FAQ entry missing q or a");
    const k = f.q.trim().toLowerCase();
    if (seen.has(k)) fail(`duplicate FAQ within article: ${f.q}`);
    seen.add(k);
    if (otherFaqs.has(k)) fail(`FAQ duplicates another article (${otherFaqs.get(k).join(", ")}): ${f.q}`);
  });

  // 11. schema fields
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt)) fail(`publishedAt not ISO: ${post.publishedAt}`);
  if (post.updatedAt && !/^\d{4}-\d{2}-\d{2}$/.test(post.updatedAt)) fail("updatedAt not ISO");
  if (!authorIds.has(post.authorId)) fail(`authorId invalid: ${post.authorId}`);

  // 12. banned CTA
  const lower = text.toLowerCase();
  BANNED_CTA.forEach((b) => { if (lower.includes(b)) fail(`banned CTA phrase: "${b}"`); });

  // 13. banned words + em dashes
  BANNED_WORDS.forEach((w) => {
    const re = new RegExp(`(^|[^a-z])${w.replace(/[-]/g, "\\-")}([^a-z]|$)`, "gi");
    const hits = (text.match(re) ?? []).length;
    if (hits) fail(`banned §17 word "${w}" x${hits}`);
  });
  const emDashes = (text.match(/—/g) ?? []).length;
  if (emDashes > 1) fail(`em dashes: ${emDashes} (limit 1)`);

  // 17. quickAnswer
  const qa = (post.quickAnswer ?? "").trim();
  const qaWords = qa ? qa.split(/\s+/).length : 0;
  if (qaWords < 40 || qaWords > 60) fail(`quickAnswer ${qaWords} words, outside 40-60`);

  // 14/18. structural variety
  const kinds = post.body.map((b) => b.kind);
  const h2s = kinds.filter((k) => k === "h2").length;
  ["ul", "ol", "table", "groups"].forEach((k) => {
    if (!kinds.includes(k)) fail(`no "${k}" block in body`);
  });
  if (h2s < 4 || h2s > 8) fail(`H2 count ${h2s} outside 4-8`);
  const inlineImgs = kinds.filter((k) => k === "image").length;
  if (inlineImgs < 2 || inlineImgs > 3) fail(`inline images ${inlineImgs} outside 2-3`);

  // AED convention
  if (/\bAED\b/.test(text)) fail("contains AED figure (site convention: none)");

  console.log(
    `  words ${wordCount(post)} | H2 ${h2s} | FAQ ${faqs.length} | qa ${qaWords}w | ` +
    `imgs ${inlineImgs} inline | title ${st.length}ch | desc ${sd.length}ch | em-dash ${emDashes} | ` +
    `links ${hrefs.length} in-body`,
  );
}

console.log(`\n${failures === 0 ? "GATE PASS — 0 failures" : `GATE FAIL — ${failures} failure(s)`}`);
process.exit(failures === 0 ? 0 : 1);
