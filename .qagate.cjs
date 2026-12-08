// §42 QA gate — mechanical checks across the new articles.
// blogContent.ts carries only a type import, so it transpiles and loads standalone.
// SERVICES/AREAS/AUTHORS are read from source, since site.ts imports image assets
// that cannot resolve outside the bundler.
const path = require("path");
const fs = require("fs");
const ts = require("typescript");

const SLUGS = [
  "childcare-centre-clearance-dubai",
  "tuition-and-training-centre-clearance-dubai",
  "soft-play-and-kids-activity-centre-clearance-dubai",
];

const SOURCE_IDS = {
  "childcare-centre-clearance-dubai-featured.webp": 8088099,
  "childcare-centre-clearance-dubai-child-size-furniture.webp": 8923959,
  "tuition-and-training-centre-clearance-dubai-featured.webp": 6992138,
  "tuition-and-training-centre-clearance-dubai-sorting-bins.webp":
    "Junk removal team sorting office items for recycling and donation during Dubai office clearance.png",
  "soft-play-and-kids-activity-centre-clearance-dubai-featured.webp": 8422262,
  "soft-play-and-kids-activity-centre-clearance-dubai-wooden-blocks.webp": 3661452,
};

// Proximity is a proxy for "same shoot", not proof of it: adjacent Pexels IDs
// often belong to unrelated uploads. A near-match must be opened at full size
// and compared against the live image before it is cleared here, with the
// reason recorded. Exact-ID matches are never allowed an exception.
const SHOOT_EXCEPTIONS = {};

// §23 external references: every outbound URL must be listed here with the reason
// it was cleared. Both entries below were fetched this session (HTTP 200) and the
// page text was read to confirm it states what the article attributes to it.
// Anything not listed fails as an unvetted outbound link.
const EXTERNAL_ALLOWED = {
  "https://konmari.com/about-the-konmari-method/":
    "Official KonMari site; states the six rules and the clothes/books/papers/komono/sentimental order.",
  "https://konmari.com/organizing-a-junk-drawer-a-guide-from-marie-kondo/":
    "Official KonMari site; states that necessary komono which do not spark joy still support your life.",
  "https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder":
    "American Psychiatric Association patient guidance; defines hoarding disorder by difficulty discarding, distress and functional impairment.",
  "https://www.nhs.uk/mental-health/conditions/hoarding-disorder/":
    "NHS patient guidance; describes symptoms, help-seeking and talking therapy for hoarding disorder.",
};

function loadContent() {
  const src = fs.readFileSync("./src/lib/blogContent.ts", "utf8");
  const nextSrc = fs.readFileSync("./src/lib/blogContentNext.ts", "utf8");
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const nextJs = ts.transpileModule(nextSrc, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const outDir = path.join(require("os").tmpdir(), `blogContent.${process.pid}`);
  fs.mkdirSync(outDir, { recursive: true });
  const out = path.join(outDir, "blogContent.cjs");
  fs.writeFileSync(path.join(outDir, "blogContentNext.js"), nextJs);
  fs.writeFileSync(out, js);
  const mod = require(out);
  fs.rmSync(outDir, { recursive: true, force: true });
  return mod.blogPosts;
}

const posts = loadContent();
const BLOG_POSTS = [...posts].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

const siteSrc = fs.readFileSync("./src/lib/site.ts", "utf8");
const blogSrc = fs.readFileSync("./src/lib/blog.ts", "utf8");
const servicesBlock = siteSrc.slice(siteSrc.indexOf("SERVICES"), siteSrc.indexOf("AREAS"));
const areasBlock = siteSrc.slice(siteSrc.indexOf("export const AREAS"));
const grabSlugs = (s) => new Set([...s.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]));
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
    else if (b.kind === "groups") parts.push(b.items.map((g) => `${g.label} ${g.text}`).join(" "));
    else if (b.kind === "image") parts.push(b.caption ?? "");
    else if (b.kind === "table")
      parts.push([...b.headers, ...b.rows.flat(), b.caption ?? ""].join(" "));
  });
  (post.keyTakeaways ?? []).forEach((k) => parts.push(k));
  (post.finalThoughts ?? []).forEach((p) => parts.push(inlineText(p)));
  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

const BANNED_WORDS = [
  "delve",
  "leverage",
  "utilize",
  "facilitate",
  "foster",
  "bolster",
  "underscore",
  "unveil",
  "streamline",
  "robust",
  "comprehensive",
  "pivotal",
  "seamless",
  "cutting-edge",
  "groundbreaking",
  "transformative",
  "multifaceted",
  "holistic",
  "furthermore",
  "moreover",
  "notwithstanding",
  "that being said",
  "at its core",
  "to put it simply",
  "it is worth noting that",
  "in the realm of",
  "in conclusion",
  "to sum up",
  "in the final analysis",
  "all things considered",
  "at the end of the day",
  "absolutely",
  "actually",
  "basically",
  "certainly",
  "clearly",
  "definitely",
  "essentially",
  "extremely",
  "incredibly",
  "obviously",
  "quite",
  "really",
  "significantly",
  "simply",
  "truly",
  "ultimately",
  "undoubtedly",
  "very",
  "municipal",
  "municipality",
];
const BANNED_CTA = [
  "free quote",
  "get quote",
  "get a quote",
  "free estimate",
  "request a quote",
  "request an estimate",
  "quote request",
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
  const parts = [
    post.title,
    post.excerpt,
    post.seoTitle ?? "",
    post.seoDescription ?? "",
    post.intro,
    post.quickAnswer ?? "",
    post.featuredImageAlt,
  ];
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
const fail = (m) => {
  failures++;
  console.log(`  FAIL: ${m}`);
};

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
  p.body.forEach((b) => {
    if (b.kind === "image" && typeof b.src === "string") add(b.src);
  });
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

// 6b. Source-photo reuse against every photo ID ever recorded in
// ARTICLE_REGISTRY.md. An exact match means the same photograph is already live
// on another article under a different crop and filename; a match within 200
// means another frame from the same shoot is, which reads as reuse to a reader
// even though the bytes differ. Neither is detectable by md5 or by path.
{
  let reg = fs.readFileSync("./.agents/memory/ARTICLE_REGISTRY.md", "utf8");
  const idRe = /(?:Pexels|Pixabay|photo)[^0-9]{0,20}`?([0-9]{5,9})`?/g;
  // Cut THIS batch's own write-up before scanning, or the check fires on itself.
  const ownHeads = SLUGS.map((sl) => {
    const m = new RegExp(`^### ART-\\d+ — ${sl}$`, "m").exec(reg);
    return m ? m.index : -1;
  }).filter((i) => i >= 0);
  const ownEnd = reg.indexOf("## Notable Findings");
  if (ownHeads.length !== SLUGS.length) {
    fail("could not locate a detail block for every slug — reuse check not scoped correctly");
  } else {
    const ownStart = Math.min(...ownHeads);
    if (ownEnd > ownStart) reg = reg.slice(0, ownStart) + reg.slice(ownEnd);
  }
  const recorded = [...new Set([...reg.matchAll(idRe)].map((m) => Number(m[1])))];
  for (const [file, id] of Object.entries(SOURCE_IDS)) {
    if (typeof id === "number") {
      if (recorded.includes(id)) {
        fail(`source photo ${id} (${file}) is already recorded in ARTICLE_REGISTRY.md`);
      }
      const shoot = recorded.filter((r) => r !== id && Math.abs(r - id) <= 200);
      if (shoot.length && !SHOOT_EXCEPTIONS[id]) {
        fail(
          `source photo ${id} (${file}) is within 200 of recorded ${shoot.join(", ")} — same-shoot risk`,
        );
      } else if (shoot.length) {
        console.log(
          `  note: ${id} near recorded ${shoot.join(", ")} — cleared: ${SHOOT_EXCEPTIONS[id]}`,
        );
      }
    } else {
      if (reg.includes(String(id))) {
        fail(`source photo ${id} (${file}) is already recorded in ARTICLE_REGISTRY.md`);
      }
    }
  }
}

console.log(`Total posts: ${BLOG_POSTS.length}\n`);

for (const slug of SLUGS) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  console.log(`── ${slug}`);
  if (!post) {
    fail("post not found");
    continue;
  }

  const text = fullText(post);

  // 5. internal links + vetted external references
  const hrefs = collectLinks(post);
  hrefs.forEach((h) => {
    if (/^https?:\/\//.test(h)) {
      if (!EXTERNAL_ALLOWED[h]) fail(`external href not vetted in EXTERNAL_ALLOWED: ${h}`);
      return;
    }
    const m = /^\/(services|areas|blog)\/([a-z0-9-]+)$/.exec(h);
    if (!m) return fail(`in-body href not a clean internal path: ${h}`);
    const [, kind, s] = m;
    const ok =
      kind === "services"
        ? serviceSlugs.has(s)
        : kind === "areas"
          ? areaSlugs.has(s)
          : postSlugs.has(s);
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
  const imgs = [
    typeof post.featuredImage === "string" ? post.featuredImage : null,
    ...post.body
      .filter((b) => b.kind === "image")
      .map((b) => (typeof b.src === "string" ? b.src : null)),
  ].filter(Boolean);
  imgs.forEach((src) => {
    const users = imageUse.get(src) ?? [];
    if (users.length > 1) fail(`image reused across articles: ${src} -> ${users.join(", ")}`);
    const fsPath = path.join(__dirname, "public", src);
    if (!require("fs").existsSync(fsPath)) fail(`image file missing on disk: ${src}`);
  });
  if (!post.featuredImageAlt || post.featuredImageAlt.length < 25)
    fail("featuredImageAlt missing or too short");
  post.body
    .filter((b) => b.kind === "image")
    .forEach((b) => {
      if (!b.alt || b.alt.length < 25) fail(`inline image alt missing or too short: ${b.src}`);
    });

  // 8/9. metadata uniqueness + length
  const st = post.seoTitle ?? post.title;
  const sd = post.seoDescription ?? post.excerpt;
  if ((metaTitles.get(st.trim().toLowerCase()) ?? []).length > 1)
    fail(`seoTitle duplicated: ${metaTitles.get(st.trim().toLowerCase()).join(", ")}`);
  if ((metaDescs.get(sd.trim().toLowerCase()) ?? []).length > 1)
    fail(`seoDescription duplicated: ${metaDescs.get(sd.trim().toLowerCase()).join(", ")}`);
  if (st.length < 45 || st.length > 62) fail(`seoTitle length ${st.length} outside 45-62`);
  if (sd.length < 138 || sd.length > 160)
    fail(`seoDescription length ${sd.length} outside 138-160`);

  // 10. FAQ uniqueness within + across
  const faqs = post.faqs ?? [];
  if (faqs.length < 5 || faqs.length > 8) fail(`FAQ count ${faqs.length} outside 5-8`);
  const seen = new Set();
  faqs.forEach((f) => {
    if (!f.q || !f.a) fail("FAQ entry missing q or a");
    const k = f.q.trim().toLowerCase();
    if (seen.has(k)) fail(`duplicate FAQ within article: ${f.q}`);
    seen.add(k);
    if (otherFaqs.has(k))
      fail(`FAQ duplicates another article (${otherFaqs.get(k).join(", ")}): ${f.q}`);
  });

  // 11. schema fields
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt))
    fail(`publishedAt not ISO: ${post.publishedAt}`);
  if (post.updatedAt && !/^\d{4}-\d{2}-\d{2}$/.test(post.updatedAt)) fail("updatedAt not ISO");
  if (!authorIds.has(post.authorId)) fail(`authorId invalid: ${post.authorId}`);

  // 12. banned CTA
  const lower = text.toLowerCase();
  BANNED_CTA.forEach((b) => {
    if (lower.includes(b)) fail(`banned CTA phrase: "${b}"`);
  });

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
  // ARTICLE_STANDARDS.md §27: exactly 2 images per article — 1 featured + 1 inline.
  if (inlineImgs !== 1) fail(`inline images ${inlineImgs}, expected exactly 1`);

  // AED convention
  if (/\bAED\b/.test(text)) fail("contains AED figure (site convention: none)");

  console.log(
    `  words ${wordCount(post)} | H2 ${h2s} | FAQ ${faqs.length} | qa ${qaWords}w | ` +
      `imgs ${inlineImgs} inline | title ${st.length}ch | desc ${sd.length}ch | em-dash ${emDashes} | ` +
      `links ${hrefs.length} in-body`,
  );
}

console.log(
  `\n${failures === 0 ? "GATE PASS — 0 failures" : `GATE FAIL — ${failures} failure(s)`}`,
);
process.exit(failures === 0 ? 0 : 1);
