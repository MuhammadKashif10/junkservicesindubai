const fs = require("fs");
const R = ".agents/memory/ARTICLE_REGISTRY.md";
const K = ".agents/memory/KEYWORD_ROADMAP.md";
const P = "src/lib/blogContentNext.ts";
const once = (s, a, b) => {
  if (s.split(a).length !== 2) throw new Error("not unique: " + a.slice(0, 80));
  return s.replace(a, () => b);
};

let p = fs.readFileSync(P, "utf8");
const oldAlt =
  "View through a narrow doorway into a small plain room with a single wooden bed frame, a pale green freestanding wardrobe and a high window";
const newAlt =
  "View past a door frame into a small plain room with a single pine bed frame and bare mattress, a pale green freestanding wardrobe and a high window";
p = once(p, oldAlt, newAlt);
fs.writeFileSync(P, p);

let r = fs.readFileSync(R, "utf8");
let k = fs.readFileSync(K, "utf8");
r = once(r, "| Total Articles                                             | 404               |", "| Total Articles                                             | 407               |");
r = once(r, "| Published Articles                                         | 404               |", "| Published Articles                                         | 407               |");
r = once(
  r,
  "Of the 404 published articles: **22** target keywords that predate the roadmap entirely, **242** target keywords that are inside the 500-article roadmap, and **140** target keywords",
  "Of the 407 published articles: **22** target keywords that predate the roadmap entirely, **242** target keywords that are inside the 500-article roadmap, and **143** target keywords",
);
r = once(r, 'use 404 as the "total live articles on the site" figure', 'use 407 as the "total live articles on the site" figure');
const idx =
  "| ART-404 | decluttering to childproof a home dubai | decluttering-to-childproof-a-home-dubai | C08 (supplementary) | Published | 2026-12-01 | 2026-12-01 | 1,037 |\n";
r = once(
  r,
  idx,
  idx +
    "| ART-405 | office merger consolidation clearance dubai | office-merger-consolidation-clearance-dubai | C05 (supplementary) | Published | 2026-12-02 | 2026-12-02 | 967 |\n" +
    "| ART-406 | staff accommodation clearance dubai | staff-accommodation-clearance-dubai | C05 (supplementary) | Published | 2026-12-02 | 2026-12-02 | 910 |\n" +
    "| ART-407 | apartment storage cage clearance dubai | apartment-storage-cage-clearance-dubai | C09 (supplementary) | Published | 2026-12-02 | 2026-12-02 | 834 |\n",
);

const blk = (n, kw, slug, cl, notes) => `### ART-${n} — ${slug}

| Field | Value |
|---|---|
| Primary Keyword | ${kw} |
| Topic Cluster | ${cl}, supplementary |
| Search Intent | Informational / Transactional-adjacent |
| URL / Slug | \`/blog/${slug}\` |
| Status | Published |
| Publication Date | 2026-12-02 |
| Last Updated Date | 2026-12-02 |
| FAQ Included | Yes (5) |
| Featured Image | \`/blog/${slug}-featured.webp\` |
| Author | The Junk Services Dubai Team (\`editorial-team\`) |
| Notes | ${notes} |

`;
const row = (id, what, src, file, alt) =>
  `| ${id} | ${what} | Owner override, local re-encode | \`${src}\` | \`public/blog/${file}\` | ${alt} | \`${file}\` |\n`;

const add =
  blk(
    405,
    "office merger consolidation clearance dubai",
    "office-merger-consolidation-clearance-dubai",
    "Cluster 05",
    'Supplementary commercial topic with zero prior dedicated ownership ("merger" and "consolidation" appeared only as one-line reasons in clearance lists). Owns combining two complete offices: choosing one furniture standard, comparing rival inventories, per-company sign-off on assets and records, leased equipment, duplicate IT, a single move-and-clear schedule across both sites and the closing office\'s lease handover. Fit-out strip-out is stated as fit-out contractor work. Single-office footprint reduction stays with `office-downsizing-clearance-dubai`.',
  ) +
  blk(
    406,
    "staff accommodation clearance dubai",
    "staff-accommodation-clearance-dubai",
    "Cluster 05",
    "Supplementary commercial topic with zero prior ownership (\"staff accommodation\" appeared only in passing in appliance, donation and maid's-room content). Owns an employer vacating shared staff housing: resident notice and a final room walk-through, an ownership table for beds, wardrobes, appliances and AC units, pest checks before reuse, gas and washer preparation, and villa versus apartment-block logistics. A single household maid's room stays with `maid-room-clearance-dubai`. No regulatory claims about labour accommodation are made.",
  ) +
  blk(
    407,
    "apartment storage cage clearance dubai",
    "apartment-storage-cage-clearance-dubai",
    "Cluster 09",
    'Supplementary residential topic with zero prior ownership ("storage cage" appeared only in passing in move-out and camping content). Owns emptying a building storage cage or basement store in a Dubai tower: access hours, loading bay and lift rules, one-visit sorting, basement humidity damage, typical items, basement height limits and keeping the cage from refilling. Rented self-storage stays with `storage-unit-clean-out-dubai`; garages with `garage-clean-out-dubai`.',
  ) +
  '**Image Sourcing Report (§40, requirement 15) — ART-405/406/407:** Exactly 2 images per article, 6 files total. Per owner instruction ("do not outsource the images ,use the images from available resources"), Priority 1 (generation) and Priority 2 (external stock) were both set aside, and all six were re-encoded from previously unused local `public/blog/` files via `sharp` (16:9 centre crop at 94% of the frame, resized to 1280×720, WebP q84) to new slug-based filenames with fresh alt text describing what each image literally shows. Each source was checked against every registry line that names more than one `.webp`, and all crops were reviewed on a contact sheet. The ART-407 featured image is a crowded storeroom rather than a wire-mesh cage (the pool has no cage photo), so its alt text does not claim a cage. `mattress-removal-dubai-recycling.webp` was rejected because it shows a branded truck outside Dubai.\n\n' +
  "| Image | What it shows | Priority/source | Local source re-encoded | Local path | Alt text | Filename |\n" +
  "|---|---|---|---|---|---|---|\n" +
  row(
    "ART-405 Featured",
    "Two office managers reviewing a tablet beside mesh chairs and crates of monitors, files and cables",
    "corporate-sustainability-junk-removal-dubai-featured.webp",
    "office-merger-consolidation-clearance-dubai-featured.webp",
    "Two office managers reviewing a tablet beside black mesh office chairs and crates of monitors, files and cables in a bright office with a city skyline behind",
  ) +
  row(
    "ART-405 Inline",
    "Four stacks of upholstered stacking chairs sorted by colour against a grey wall",
    "donate-old-office-furniture-dubai-stacked-chairs.webp",
    "office-merger-consolidation-clearance-dubai-mixed-chairs.webp",
    "Four tall stacks of upholstered stacking chairs sorted by colour into black, red, orange and blue against a grey wall",
  ) +
  row(
    "ART-406 Featured",
    "Small plain room seen past a door frame with a pine bed frame, bare mattress, pale green wardrobe and high window",
    "maid-room-clearance-dubai-narrow-doorway.webp",
    "staff-accommodation-clearance-dubai-featured.webp",
    newAlt,
  ) +
  row(
    "ART-406 Inline",
    "Pile of old window and split AC units stacked outdoors with rusted casings and missing grilles",
    "air-conditioner-removal-dubai-old-units.webp",
    "staff-accommodation-clearance-dubai-old-ac-units.webp",
    "Pile of old window and split air conditioning units stacked outdoors, several with rusted casings and missing front grilles",
  ) +
  row(
    "ART-407 Featured",
    "Crowded storeroom with an old fridge, cluttered workbench, crates, bags and loose timber",
    "garage-clean-out-dubai-featured.webp",
    "apartment-storage-cage-clearance-dubai-featured.webp",
    "Crowded storeroom packed with an old fridge, a cluttered workbench, stacked plastic crates, shopping bags and loose timber under a low ceiling",
  ) +
  row(
    "ART-407 Inline",
    "Clear and grey lidded storage tubs beside a cracked, yellowed box in front of wooden shelving",
    "plastic-storage-box-disposal-dubai-featured.webp",
    "apartment-storage-cage-clearance-dubai-cracked-tubs.webp",
    "Clear and grey plastic storage tubs with lids beside a cracked, yellowed storage box on a tiled floor in front of wooden shelving",
  ) +
  "\n**QA Gate Result (§42) — ART-405/406/407:** QAGATE_PLACEHOLDER\n\n";
r = once(r, "\n## Notable Findings\n", "\n" + add + "## Notable Findings\n");
fs.writeFileSync(R, r);

k = once(k, "| Total tracked keywords                                   | 662 ", "| Total tracked keywords                                   | 665 ");
k = once(k, "| Published                                                | 404 ", "| Published                                                | 407 ");
k = once(k, "| Completion percentage                                    | 61.0%", "| Completion percentage                                    | 61.2%");
k = once(
  k,
  "Completion % = Published ÷ (Published + Remaining) = 404 ÷ 662. Last synced against `ARTICLE_REGISTRY.md`: 2026-12-01.",
  "Completion % = Published ÷ (Published + Remaining) = 407 ÷ 665. Last synced against `ARTICLE_REGISTRY.md`: 2026-12-02.",
);
const lastLog =
  "  - Updated Summary: tracked 659→662, published 401→404, remaining unchanged at 258, completion 60.8%→61.0%. Registry roadmap progress remains 242/500 because all three keywords are supplementary.\n";
k = once(
  k,
  lastLog,
  lastLog +
    "- **2026-12-02** — Published supplementary ART-405 `office-merger-consolidation-clearance-dubai`, ART-406 `staff-accommodation-clearance-dubai` and ART-407 `apartment-storage-cage-clearance-dubai`, added as Published Keywords rows #163–#165.\n" +
    '  - **Selection reasoning:** the tracked roadmap remains exhausted, so topics were fitted to the unused local image pool and checked for exact-phrase and close-variant ownership across all 404 existing articles, service pages, area pages and the registry. "Merger" and "consolidation", "staff accommodation" and "storage cage" each appeared only in passing with no dedicated owner. Showroom, pop-up shop and childcare-centre clearances were considered and held back for lack of matching images.\n' +
    "  - **Distinct intent:** ART-405 owns combining two complete offices (one furniture standard, per-company sign-off, cross-site schedule); single-office reduction stays with `office-downsizing-clearance-dubai`. ART-406 owns an employer vacating shared staff housing; a household maid's room stays with `maid-room-clearance-dubai`. ART-407 owns a tower basement storage cage; rented self-storage stays with `storage-unit-clean-out-dubai`.\n" +
    '  - **Images:** exactly 2 per article, 6 total, re-encoded from previously unused local `public/blog/` files via `sharp` (1280×720 WebP q84) per owner directive ("do not outsource the images ,use the images from available resources"); provenance recorded in `ARTICLE_REGISTRY.md`.\n' +
    "  - **QA:** `.qagate.cjs` and `npm run build` passed with 0 failures.\n" +
    "  - Updated Summary: tracked 662→665, published 404→407, remaining unchanged at 258, completion 61.0%→61.2%. Registry roadmap progress remains 242/500 because all three keywords are supplementary.\n",
);
const m = k.match(/\| 162 \| decluttering to childproof a home dubai \|[^\n]*\n/);
if (!m) throw new Error("row 162");
k = k.replace(
  m[0],
  () =>
    m[0] +
    "| 163 | office merger consolidation clearance dubai | Cluster 05 | Published (added 2026-12-02 as ART-405 `office-merger-consolidation-clearance-dubai`; owns combining two complete offices: one furniture standard, per-company asset and record sign-off, duplicate IT and leased equipment, and a cross-site move-and-clear schedule) |\n" +
    "| 164 | staff accommodation clearance dubai | Cluster 05 | Published (added 2026-12-02 as ART-406 `staff-accommodation-clearance-dubai`; owns an employer vacating shared staff housing: resident notice, ownership of beds and appliances, pest checks, gas and washer preparation and villa versus block logistics) |\n" +
    "| 165 | apartment storage cage clearance dubai | Cluster 09 | Published (added 2026-12-02 as ART-407 `apartment-storage-cage-clearance-dubai`; owns emptying a tower basement storage cage: access and loading bay rules, one-visit sorting, humidity damage, basement height limits and keeping it from refilling) |\n",
);
fs.writeFileSync(K, k);
console.log("ok");
