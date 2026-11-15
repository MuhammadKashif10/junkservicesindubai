# Article Standards — Junk Services Dubai Blog

**Audience: Claude Code.** This is not a template and not tied to any single article — it's a permanent, evergreen instruction manual. Read it before drafting, editing, or reviewing any blog article, regardless of topic or date. Never edit this file to reference a specific article, keyword, or date.

This document governs _how_ articles are written. Topic and keyword selection happen before this document is consulted.

---

## 0. How to Use This Document

1. Read this file in full before writing a new article.
2. Every "MUST" is a hard gate — an article failing a MUST is not ready to ship.
3. Every "SHOULD" is a strong default — deviate only for a specific, articulable reason.
4. Run the **Self-Review Checklist** (§39) after drafting and the **Final Quality Checklist** (§41) before adding the article to `blogContent.ts`.
5. Where this overlaps `CLAUDE.md` (business scope, banned CTA phrases, image conventions, publication-date rule), `CLAUDE.md` is authoritative — this document adds the writing-quality layer.
6. Edit sections in place as practices evolve — don't append dated addenda.

---

## 1. Article Writing Philosophy

Every article answers a real question a real person in Dubai is asking, better than any other page they could open. SEO mechanics here exist to remove friction between good writing and visibility — never to replace good writing or justify writing something that doesn't serve the reader.

- **Write for one reader, not the algorithm.** Picture a specific person (a tenant clearing a Marina apartment before a flight, a facilities manager emptying a JLT office) and solve their actual problem end to end.
- **Answer first, explain second.** Readers and AI answer engines both reward the direct answer up front.
- **Depth is earned, not padded.** Length is a side effect of thoroughness, never a target.
- **Teach something a competitor's page doesn't** — a specific cost driver, a Dubai-specific rule, a step other guides skip.
- **Write content that would still be the best answer on the internet even if Google didn't exist.**

---

## 2. Google Helpful Content System

This is a standing, sitewide assessment of whether content is created primarily for people — every article affects the whole domain's standing.

- Demonstrates practical expertise, not aggregated summary of what other pages say.
- Fully resolves the reader's query — they shouldn't need to search again.
- Written for a genuine reader need, not manufactured to rank for a keyword string.
- Title and intro accurately reflect what the body delivers.
- Trust comes from operational detail and local specificity, not vague authority claims.
- Worth bookmarking or sharing, not just skimming once.

Ask before publishing: _if this exact article appeared on a competitor's site, would I still recommend a friend read it?_

---

## 3. E-E-A-T Principles

- **Experience**: include details only someone who's actually done the work would know — typical timeframes, common complications, what a specific Dubai building type requires. Generic, city-agnostic advice signals zero experience.
- **Expertise**: be specific and correct about mechanics (what's involved, what affects cost/timing, what's excluded) rather than vague reassurance.
- **Authoritativeness**: internal links and consistent terminology with the rest of the site build it; contradicting another page on this site destroys it.
- **Trust**: state ranges honestly instead of overstating certainty on things that vary; use a valid `authorId` from the `AUTHORS` registry, never an invented byline.

A single confidently-wrong factual claim does more damage than a mediocre paragraph.

---

## 4. Semantic SEO

Cover a topic the way a subject-matter expert's mental model of it is structured, not just the target phrase repeated.

- Build around the full topic cluster: the primary question, natural follow-ups, and adjacent decisions (cost, timing, exclusions, alternatives, local rules).
- Use natural language variation for the core concept instead of repeating one exact phrase mechanically.
- Explain topics in the order a knowledgeable person would: context → what's involved → cost/time → what to watch for → next step.
- Group facts under the heading a reader's mental model expects them under.

---

## 5. Entity SEO

Entities are the people, places, organizations, and concepts search engines and AI systems already model — every article should reinforce this site's entity graph, not dilute it.

- Use the business's real name (`SITE.name`) consistently — no alias or variant.
- Name real, verifiable Dubai entities (areas in `AREAS`, known landmarks, building types) instead of vague geography.
- Match service terminology to the matching `/services/[slug]` page — don't fracture entity association with inconsistent naming.
- Use standard, real-world terms for concepts with an accepted definition rather than inventing proprietary phrasing.

---

## 6. GEO (Generative Engine Optimization)

Write so generative AI systems (AI Overviews, ChatGPT, Perplexity, Copilot, etc.) can accurately extract, cite, and attribute this content.

- State facts as clean, standalone sentences that make sense lifted out of context.
- Front-load the direct answer at the start of the section addressing it, then elaborate.
- Use precise numbers and specifics, not vague claims ("affordable," "quick") — vague content is unquotable.
- Structure each section to function as a self-contained answer to its own heading.
- Never pad the sentence right under a question heading with preamble — put the answer there.

---

## 7. AEO (Answer Engine Optimization)

Targets answer boxes, featured snippets, and voice/answer-engine results.

- Every FAQ answer and `quickAnswer` must stand entirely on its own with zero surrounding context required.
- Use direct-answer-first for any "what/how/why/does/can" query: answer first, support after.
- Use a genuine `ol`/`ul` when the query implies steps or a list — answer engines strongly prefer real list markup over narrated prose.
- Use a `table` block for comparisons or numeric queries.
- Keep high-value direct answers to roughly two to three sentences (or the `quickAnswer` word count in §16).

---

## 8. Search Intent Mapping

Identify the primary intent before writing and let it govern structure, not just keyword choice.

- **Informational** ("how to," "what is," "why"): lead with education, direct answer in the intro, CTA naturally at the end.
- **Commercial investigation** ("cost," "best," "vs," "near me"): lead with decision-relevant facts (price ranges, what affects them), keep the booking path visible throughout.
- **Transactional-adjacent** (close to booking, needs one reassurance): minimal friction, fast answer to the blocking question, prominent but not pushy CTA.
- One article should serve one primary intent clearly — mixing intents weakens both.
- Match format to intent: numbered steps for how-to, a table for comparison, a short direct-answer block for definitional queries.

---

## 9. Topical Authority

Built across the whole blog, not within one article — every article either strengthens or dilutes it.

- Check existing `BLOG_POSTS`/categories for adjacent content first, and link deliberately — every article should slot into an existing cluster (`category`), not create an orphan.
- Fully own the sub-topic; don't leave an obvious follow-up unanswered — turn it into a FAQ, section, or linked related article instead.
- Avoid duplicating an already-published angle — check existing titles/excerpts before committing to a topic.
- Consistent terminology, factual claims, and linking patterns across articles in a category are what compound into authority.

---

## 10. NLP Optimization

- Prefer simple subject-verb-object sentences over stacked clauses — easier to parse for both machines and readers.
- Avoid ambiguous pronoun references when the antecedent is more than one sentence back — repeat the noun.
- One idea per sentence.
- Keep terminology for the _same_ concept consistent throughout an article; save lexical variety for genuinely different angles, not the core subject noun.
- Write numbers, prices, dates, and named entities in one consistent, unambiguous format throughout the piece.

---

## 11. Content Depth Requirements

Depth means every reasonable follow-up question is already answered — not a word-count target.

- MUST fully answer the primary query and its immediate follow-ups before the article ends.
- MUST include real operational specificity: what's involved, what affects cost/timing, what's excluded, and what a Dubai reader specifically needs to know.
- MUST let word count follow the topic's genuine complexity — most fully-answered articles land roughly 1,200–2,200 words, but a topic needing 800 should be 800. Padding to a false minimum violates §2.
- SHOULD pre-empt the reader's next question in-line rather than saving everything for the FAQ.
- SHOULD include at least one genuinely local, Dubai-specific detail per major section that a generic version of the article couldn't include.

---

## 12. Heading Hierarchy (H1–H6)

`ArticleBlock` supports `h2` and `h3`; the template supplies `h1` from `title`.

- **H1** (from `title`, never authored in `body`): states the core topic clearly with the primary keyword, never duplicated as a body heading.
- **H2** (`{ kind: "h2" }`): each is a genuinely distinct section, phrased so question-style H2s can work as standalone snippet targets.
- **H3** (`{ kind: "h3" }`): breaks down a single H2's content — never used without an owning H2, never used as a second-tier H2.
- Never fake a heading with bold paragraph text — real heading blocks populate the table of contents (`buildToc`) and parse correctly for crawlers/answer engines.
- Heading text should be scannable out of context (e.g., from a TOC click).
- Aim for 4–8 H2 sections; fewer usually signals insufficient depth, more usually signals the topic should split.

---

## 13. Introduction Standards

`intro` is shown above the body and feeds the meta-description fallback — the highest-leverage paragraph in the article.

- MUST state within the first one to two sentences what the article covers and what the reader gets — never open with scene-setting or a rhetorical question.
- MUST avoid every banned opening pattern in §17.
- SHOULD establish Dubai relevance within the intro, not several paragraphs in.
- SHOULD run 2–4 sentences: enough for context, short enough to not delay the value.
- Must not repeat the title verbatim as the first sentence.

---

## 14. Body Content Standards

- Every factual claim must be operationally true or genuinely supportable — never invent a statistic or study.
- Alternate prose with structured elements (`ul`, `ol`, `table`, `quote`, `image`) — an all-paragraph body is both a readability and an AEO failure.
- Each `p` block covers one coherent idea — split rather than merge two points.
- Use `groups` for parallel categorized information (factors, item types, scenarios) instead of forcing it into prose.
- Internal links (`{ text, href }` spans) must point to real, existing routes — never a guessed slug.
- No section may contradict another section, or another page (`SERVICES`, `AREAS`) elsewhere on the site.

---

## 15. Paragraph Length

- Target 2–4 sentences per paragraph block; a wall of text is a readability failure on any device.
- One idea per paragraph — split a second idea into its own block, or promote it to an `h3`.
- Vary length deliberately: some tight 1–2 sentence paragraphs for pacing, some fuller ones for explanation. Uniform length reads as mechanical.
- Provide a visual break (heading, list, image, quote) at least every few hundred words.

---

## 16. Readability Rules

- Write at a broadly accessible level — clear and direct, not academic.
- Prefer active voice over passive in the large majority of sentences.
- Vary sentence length within every paragraph.
- Avoid stacked prepositional phrases and nested clauses — if a sentence needs re-reading, split it.
- Use concrete, specific words over vague intensifiers (§17's filler list).
- Keep jargon to what a Dubai homeowner or facilities manager would recognize; define anything more specialized on first use.

---

## 17. Human-First Writing (Avoiding AI Writing Tells)

Full reference detail lives in `.agents/skills/seo-audit/references/ai-writing-detection.md` — this is the mandatory subset.

- **Em dashes**: avoid as a stylistic crutch; use commas, colons, or parentheses. No more than one across an entire article.
- **Overused verbs/adjectives**: avoid _delve, leverage, utilize, facilitate, foster, bolster, underscore, unveil, streamline, robust, comprehensive, pivotal, seamless, cutting-edge, groundbreaking, transformative, multifaceted, holistic_ — use the plain alternative.
- **Overused connectors**: avoid _furthermore, moreover, notwithstanding, that being said, at its core, to put it simply, it is worth noting that, in the realm of, in today's [anything]_.
- **Banned openings**: "In today's fast-paced world," "In today's digital age," "In the ever-evolving landscape of," "Imagine a world where," "It's important to note that," "Let's delve into."
- **Banned closings**: "In conclusion," "To sum up," "In the final analysis," "All things considered," "At the end of the day."
- **Banned structural tics**: the "Whether you're a [X], [Y], or [Z]" triple list, "It's not just [X], it's also [Y]," elaborate "think of [X] as..." metaphors, sentences opening with "By [gerund]-ing X, you can Y."
- **Filler intensifiers**: strip _absolutely, actually, basically, certainly, clearly, definitely, essentially, extremely, incredibly, obviously, quite, really, significantly, simply, truly, ultimately, undoubtedly, very_ wherever they add nothing.
- **Self-check**: read the draft aloud. If a sentence wouldn't be said naturally to a colleague, rewrite it. Confirm sentence-length variety and no paragraph reads like a template with the noun swapped.

---

## 18. Originality Requirements

- Write each article independently — never adapt another article by swapping the subject noun and keeping the surrounding structure.
- Don't reuse example scenarios or turns of phrase verbatim across articles, even on adjacent topics.
- Referenced claims, statistics, or regulations must be accurate — never fabricated for authority.
- Confirm the piece contributes a genuinely useful angle beyond existing `BLOG_POSTS` and top-ranking competitor pages before writing it.

---

## 19. Experience-Based Writing

- Ground the article in what actually happens during the service — sequence, typical timeframes, common complications, what a crew checks — not a marketing-distance description.
- Use concrete operational detail (access issues in a tower, typical exclusions, what changes price) instead of vague quality/speed claims.
- Describe how the Dubai context specifically changes the task (building/HOA rules, climate, villa vs. apartment vs. office logistics, peak relocation seasons) — one of the strongest available differentiators.
- Never invent a personal anecdote, named client story, testimonial, or specific past job that isn't real. Write experience as informed practitioner knowledge, not fabricated individual stories.

---

## 20. Local SEO Writing Standards

- Make Dubai relevance unmistakable within the first few sentences, not just the title.
- Reference real service areas (`AREAS`) and real service categories (`SERVICES`) when making local claims, linking where natural.
- Keep locally-relevant facts (regulations, community rules, climate impact, property-type logistics) accurate in tone — don't state anything as fixed legal fact unless it's genuinely stable general knowledge.
- Avoid geographically generic advice presented as Dubai-specific — if a sentence would be equally true with the city name swapped, it's padding, not local content.
- Stay consistent with `SITE`/`AREAS` for service area and address claims — never contradict the rest of the domain.

---

## 21. Dubai-Specific Content Requirements

- Reflect Dubai's real residential/commercial mix accurately: high-rise apartments, villas/townhouses in gated communities, serviced residences, and offices each have different logistics.
- Reflect genuine local patterns where relevant — lease-renewal turnover, holiday-home/short-let changeovers, summer relocation — never inserted mechanically into unrelated topics.
- Respect the business-scope boundary in `CLAUDE.md`: **never** frame this business as handling construction, renovation, or demolition waste/debris, regardless of how naturally the topic invites it.
- Never invent specific legal, municipal, or regulatory detail (fines, bylaws, authority names) unless genuinely stable, well-established knowledge.
- Keep cultural tone respectful and neutral for a highly international readership.

---

## 22. Internal Linking Strategy

- Every article MUST link to at least one relevant `/services/[slug]` page and, where an area is discussed, at least one `/areas/[slug]` page — via `relatedServices`/`relatedAreas` (3–5 entries each) and/or natural in-body link spans.
- In-body anchor text should be descriptive and natural, reflecting the destination's actual topic — never "click here" or repeated exact-match anchors.
- Link to other articles via `relatedArticles` only where genuine topical connection exists.
- Verify every link points to a real, existing slug in `SERVICES`, `AREAS`, or `BLOG_POSTS` before authoring it.
- Distribute links through the body where the topic is actually discussed, not clustered only in the final paragraph.

---

## 23. External Reference Guidelines

- Use sparingly — only when citing a genuinely authoritative, stable source materially strengthens trust.
- Never link to a competitor offering the same service in the same market.
- Never cite a source that can't be verified to actually exist and say what's claimed.
- Open external links in a new tab; they should add value beyond the article, never be the sole source of a claim central to its usefulness.
- Prefer the business's own operational expertise over external citations — this is a local-services blog, not a research publication.

---

## 24. FAQ Writing Standards

- Include 5–8 FAQs per article, each targeting a genuinely distinct question — no near-duplicate rewording.
- Phrase questions the way a real person would actually ask them.
- Every answer MUST be complete and standalone — understandable without the surrounding article.
- Lead every answer with the direct answer, then support if needed.
- FAQs should cover ground not already fully answered in the body — never restate a body section verbatim.
- Keep answers concise, typically one to three sentences, for snippet/AI-answer viability.

---

## 25. Featured Snippet Optimization

- Definitional/"what is" queries: state the definition in one clear sentence directly under the heading.
- "How to" queries: use a genuine `ol` with clear, individually actionable steps.
- List-style queries ("types of," "signs of"): use a genuine `ul`, not narrated prose.
- Comparison/numeric queries: use a `table` with clear headers.
- Keep the snippet-targeting answer immediately after the matching heading, not buried further down.
- Match heading phrasing closely to how the query is actually asked, without sacrificing readability.

---

## 26. AI Overview Optimization

- Use `quickAnswer` on every article: a fully self-contained 40–60 word direct answer to the core query, rendered as a highlighted, `speakable` box — the single most important block for AI Overview/voice extraction.
- Write it assuming it may be the _only_ text an AI system ever shows — no dependency on earlier or later content.
- Make the first body section reinforce, not contradict, the `quickAnswer`.
- Keep claims in the `quickAnswer` and first H2 maximally precise — specific ranges and scope outperform vague claims for AI citation.
- Structured content (lists, tables, clear sections) throughout increases the chance further sections get pulled into a fuller AI Overview citation.

---

## 27. Image Placement Recommendations

Governs _how many_ images an article uses and _where_ they go. See §40 for _sourcing, technical processing, and reporting_.

- **Exactly 2 images per article: 1 featured image + 1 relevant image inside the article body.** This is a hard count, not a range — never ship an article with more than 2 images, and never with fewer.
- The featured image must visually represent the article's actual topic — unique per article, never the shared homepage hero (per `CLAUDE.md`).
- Place the single inline `image` block where a visual genuinely supports the surrounding text — the section it illustrates — never at a mechanical fixed position. Pick the one section that most benefits from a visual.
- Add a `caption` whenever the image needs context beyond the surrounding paragraph.
- Follow the existing storage convention (`public/blog/<slug>-<description>.webp`) for the inline image path.

---

## 28. Alt Text Recommendations

Governs _wording_ of alt text. See §40 for the full image sourcing/processing/reporting pipeline.

- `featuredImageAlt` and every inline `image.alt` must describe what is literally visible, specifically enough for a screen-reader user or image-search crawler to understand the scene unseen.
- Keep it natural and specific — never a generic phrase reused across articles, never keyword-stuffed.
- Don't begin with "image of" or "picture of" — go straight to the description.
- Reflect a Dubai location/activity in alt text only when it's genuinely visible, not asserted for a keyword.

---

## 29. Metadata Writing Rules

- `seoTitle` (falls back to `title`): primary keyword naturally near the front, roughly 50–60 characters, accurate to the content.
- `seoDescription` (falls back to `excerpt`): a genuine, specific summary written to earn the click, roughly 140–160 characters — not a restatement of the title.
- Never write metadata promising something the body doesn't deliver.
- Metadata must be unique per article — never lightly edited from another article's.
- `excerpt` should work as a standalone one- to two-sentence summary for article cards.

---

## 30. Slug Rules

- Lowercase, hyphenated, kebab-case, matching the existing `BLOG_POSTS` convention.
- Concise and readable, representing the core topic — not a truncated title fragment, not keyword-stuffed.
- Must be unique across `BLOG_POSTS` — verify before authoring.
- Permanent once published — get it right before publishing, don't plan to change it later.
- Skip filler words that add no clarity, but keep enough words for the slug to be meaningful alone.

---

## 31. Canonical Considerations

- Every article renders at exactly one canonical URL (`blogUrl(slug)`) via `pageMeta()` — never a second route or query-parameter variant for the same content.
- Never publish two articles covering functionally the same query — that fragments authority instead of building one canonical answer (§9).
- For a meaningful later revision, update `updatedAt` rather than creating a new article at a new slug.
- Internal links must always point to the clean, canonical path, never a non-canonical variant.

---

## 32. Schema Recommendations

- `BlogPosting` JSON-LD is generated automatically (`blogPostingJsonLd`) from authored fields — `wordCount`, reading time, and the table of contents all derive from `body`, so author the fields accurately rather than hand-crafting schema.
- Populate `faqs` whenever content is genuinely FAQ-worthy — this drives `FAQPage` schema eligibility.
- Keep `category` consistent with existing categories unless a genuinely new content pillar is being established.
- Ensure `tags` genuinely describe the article's topics — generic or unrelated tags degrade schema and clustering signals.
- Never hand-edit generated schema output in a route/template to special-case one article.

---

## 33. CTA Writing Rules

- CTA copy is restricted to the approved set from `CLAUDE.md`: **Contact Us, Call Now, WhatsApp Us, Book a Pickup, Schedule a Pickup, Arrange Collection, Speak With Our Team.** No invented synonyms.
- **Never** use "Free Quote," "Get Quote," "Free Estimate," "Request a Quote," "Request an Estimate," or any close variant — anywhere.
- The `cta` heading/paragraphs should connect specifically to the article's topic, not a generic interchangeable closer.
- Place the CTA after the reader's core question is fully answered, not interrupting informational value.
- Keep `finalThoughts` (topic synthesis) and `cta` (action) distinct — don't let one collapse into the other.

---

## 34. Conclusion Standards

- Close via `finalThoughts` with a genuine synthesis of the core takeaway — never a mechanical "in conclusion" restatement (see banned patterns, §17).
- Leave the reader with clarity on their next concrete step.
- Keep it brief — a strong conclusion is a tight wrap-up, not a second introduction.
- `finalThoughts` may include one natural in-line link but shouldn't duplicate the dedicated CTA block that follows it.

---

## 35. Publication Date Rules

- `publishedAt` MUST be the real, actual authoring date of the current session — never future-dated, backfilled, copied from another article, or estimated.
- If set, `updatedAt` must likewise reflect a genuine revision date.
- Never hardcode a specific date example in this standards document itself.
- Ordering, "latest articles," and schema `datePublished`/`dateModified` all depend on this field being accurate.
- **Scheduling (deliberate exception):** Set the publish date to a future date to schedule an article; it is deployed but stays hidden (404, not in listings/sitemap/feed) until that date (Asia/Dubai), then goes live automatically within ~1 hour. (Logic: `isPublished()` in `src/lib/blog.ts`.) Don't link to a scheduled article from live articles until it is live.

---

## 36. Brand Consistency

- Refer to the business only by `SITE.name` — no shortened or rebranded variant.
- Keep hours, coverage area, contact channels, and service scope consistent with `SITE`, `SERVICES`, and `AREAS`.
- Match established conventions (heading style, FAQ count, CTA phrasing, image conventions) so the blog reads as one coherent publication.
- Never let an article's tone or claims undercut another page's positioning.

---

## 37. Tone of Voice

- Confident, direct, and practical — an experienced local operator's voice, not a brochure or an academic paper.
- Warm but efficient: acknowledge the reader's real situation without being saccharine.
- Plain-spoken over formal — contractions are fine, jargon minimized.
- Confident about strengths; honest and specific about limitations or exclusions rather than glossing over them.
- Never desperate or over-hyped ("unbeatable," "the only choice," "guaranteed lowest price") — trust comes from specificity, not superlatives.

---

## 38. Things That Are Strictly Forbidden

- Fabricated statistics, studies, client names, testimonials, or specific past jobs that didn't happen.
- Framing this business as handling construction, renovation, or demolition waste/debris.
- Banned CTA phrases ("Free Quote," "Get Quote," "Free Estimate," "Request a Quote/Estimate," or close variants) or any CTA outside the approved set (§33).
- Keyword stuffing beyond what natural language requires.
- Duplicate or near-duplicate content from another article, page, or external source.
- Clickbait titles, metadata, or headings that overpromise relative to the body.
- Reusing a featured image across articles, or reusing the homepage hero as a featured image.
- Using more or fewer than 2 images in an article — the count is fixed at 1 featured + 1 inline (§27).
- Broken or invented internal links to nonexistent slugs.
- A future-dated or guessed `publishedAt`/`updatedAt`.
- Overuse of em dashes and any AI-tell word/phrase/structure from §17.
- Padding an article to hit a word count once the topic is already fully answered.
- Presenting specific legal/regulatory/municipal claims as fact without genuine confidence they're accurate and stable.
- Article bodies that are exclusively paragraph blocks with no structural variety.
- Contradicting factual claims (pricing, scope, coverage, hours) made elsewhere on the site.

---

## 39. Self-Review Checklist (After Drafting)

- [ ] Intro states the value in the first two sentences, no banned opening pattern.
- [ ] Every H2 is a genuinely distinct sub-topic in a logical order.
- [ ] Every paragraph is 2–4 sentences, one idea, with rhythm variation.
- [ ] Body mixes in `ul`/`ol`, and a `table`/`quote` where the topic supports it.
- [ ] At least one genuinely Dubai-specific detail per major section.
- [ ] No AI-tell words, phrases, openings, or closings from §17 remain.
- [ ] No more than one em dash in the whole piece.
- [ ] `quickAnswer` stands alone, 40–60 words, directly answers the core query.
- [ ] Every FAQ answer stands alone and leads with the direct answer.
- [ ] 5–8 FAQs, each a genuinely distinct question.
- [ ] All internal links point to real slugs with natural anchor text.
- [ ] `relatedServices`/`relatedAreas` populated with 3–5 relevant entries each.
- [ ] Exactly 2 images: a unique featured image plus 1 inline image placed where it genuinely helps (§27).
- [ ] Every image has specific, non-generic alt text.
- [ ] Every image was actually sourced, downloaded, and saved to `public/blog/` per §40 — not just referenced by path.
- [ ] CTA copy is limited to the approved phrase set, no banned quote/estimate phrasing.
- [ ] `finalThoughts` genuinely synthesizes rather than restates.
- [ ] `publishedAt` is the real, current authoring date.
- [ ] Read aloud: sounds like a knowledgeable person talking, not a template.

---

## 40. Image Standards

Every image an article uses — featured or inline — goes through this pipeline before the article ships. This
section governs _sourcing, technical processing, and reporting_; §27 governs _placement_ and §28 governs _alt-text
wording_ specifically. Read all three together. This is a permanent, standing instruction — apply it to every future
article, not just whichever one prompted this section to be written.

1. MUST use **exactly 2 images per article — 1 featured image + 1 relevant image within the article body** (§27) —
   and MUST decide, before or during drafting, what those two images show, based on what the article's sections
   actually call for. Never bolt images on afterward as an afterthought, and never exceed 2 images.
2. MUST source both images by following this priority order, in order — only fall through to the next tier when the
   one above genuinely cannot deliver a suitable image, and record in the completion report (requirement 15) which
   tier each image came from and, when tier 1 was skipped, why:
   - **Priority 1 — generate it.** If an image-generation tool is available in the session, generate a unique,
     relevant image for the article. A generated image is preferred because it is guaranteed unique, can depict the
     article's specific scene exactly, and sidesteps the reuse/collision checks stock photos require.
   - **Priority 2 — source it.** If image generation is unavailable in the session, or cannot produce a suitable,
     accurate, on-topic image, fall back to the established Pexels/stock sourcing workflow: a genuinely
     copyright-safe, commercially usable origin — public domain, CC0, or a stock library whose license explicitly
     permits commercial use without further clearance (e.g. Pexels, Unsplash, Pixabay, or Wikimedia Commons content
     under a compatible license). Never use an image pulled from a generic image search without confirming its actual
     license.
3. MUST save every image — generated or sourced — into `public/blog/` under its final filename before the article is
   considered complete — a code reference to a file that doesn't exist yet is a shipped defect, not a placeholder.
4. MUST NOT reuse the shared homepage hero asset (`src/assets/hero.jpg`) as an article's featured image, per
   `CLAUDE.md` — this is a hard rule, not a default (see §38), and applies regardless of how convenient reusing it
   would be.
5. SHOULD avoid reusing the same featured image across two different articles. If the only suitable licensed image
   for a niche topic has already been used elsewhere on the site, use it as an inline image rather than as a second
   article's featured image, and note the reuse explicitly in the completion report (requirement 15).
6. MUST select images that are genuinely relevant to and accurately depict the article's specific topic — not
   generic stock filler unrelated to the scene actually described in the surrounding text.
7. MUST optimize every image before it's committed:
   - Convert to a modern format — WebP wherever the available tooling can actually produce or fetch it; if the
     session's toolchain can't convert formats locally, use a source/CDN that can serve WebP directly, and document
     the method used in the completion report.
   - Keep dimensions reasonable for a blog image — avoid multi-megabyte, oversized originals; target roughly
     1200–1600px on the long edge.
   - Compress meaningfully without visible quality loss.
8. MUST generate a descriptive, SEO-friendly filename following the existing convention: `<slug>-featured.webp` for
   the featured image, `<slug>-<short-description>.webp` for each inline image — never a generic name like
   `image1.webp` or a stock site's original filename.
9. MUST write descriptive, specific alt text for every image per §28, generated at the same time the image is
   selected — never left blank or generic.
10. MUST use a unique featured image for every article whenever a suitable licensed option exists (see requirement 5
    for the narrow fallback case).
11. MUST ensure the Open Graph/Twitter card image is the same file as the article's featured image — this is
    automatic via `pageMeta()`/`featuredImage`; never hand-override the OG/Twitter image to something different from
    what the article actually uses as its featured image.
12. MUST actively search for a suitable image when nothing appropriate already exists locally — never fall back to a
    generic placeholder graphic, a solid color block, or an unrelated stock image just to fill the slot.
13. MUST NOT use any image that is copyrighted without a commercial-use license, watermarked, or of
    uncertain/unverifiable origin.
14. MUST follow Google Image SEO best practice as a combined outcome of the requirements above: descriptive
    filenames (8), descriptive alt text (9), reasonable file size (7), a caption where it adds context (§27), and
    genuine relevance to the surrounding content (6) — image SEO is a direct extension of the article's own SEO, not
    a separate afterthought.
15. MUST report, immediately after completing an article, for each of the 2 images used:
    - Images selected (a one-line description of what each one shows)
    - Which priority tier it came from (generated, or sourced) and, when generation was skipped, why
    - Image source (the generation tool used, or the stock origin/license)
    - Local file path (`public/blog/...`)
    - Alt text used
    - Filename

---

## 41. Final Quality Checklist (Before Adding to `blogContent.ts`)

- [ ] Topic/angle is genuinely distinct from every existing article in `BLOG_POSTS`.
- [ ] Slug is unique, kebab-case, and permanent-ready.
- [ ] `seoTitle`/`seoDescription` are unique, accurate, and within target character ranges.
- [ ] `authorId` matches a real entry in `AUTHORS`.
- [ ] `category` matches an existing category unless a new pillar is genuinely being established.
- [ ] All body facts are consistent with `SITE`, `SERVICES`, and `AREAS` elsewhere on the domain.
- [ ] No forbidden content, phrasing, or CTA language (§38) remains anywhere.
- [ ] Word count reflects genuine topic depth (via the auto-derived `wordCount`, never hand-forced).
- [ ] Every internal link resolves to a real route; no external link to a competitor.
- [ ] The article uses exactly 2 images (1 featured + 1 inline, §27); both follow naming conventions, aren't reused
      from another article, and the image files genuinely exist in `public/blog/` (§40) — not just referenced by path.
- [ ] Image completion report (§40, requirement 15) has been given: priority tier used, source/license, local path,
      alt text, and filename for both images.
- [ ] The article, read start to finish, fully and standalone answers the reader's original question.
- [ ] The article would still be worth publishing with zero SEO benefit — it's genuinely useful on its own merits.

---

## 42. Post-Generation QA Gate (Mandatory, Every Article)

This is a **hard gate**, distinct from (and run after) §39/§41: those checklists validate the article's content
quality while it's still being drafted; this gate is the final, mechanical sign-off that runs once the article is
written, its images are sourced, and `ARTICLE_REGISTRY.md`/`KEYWORD_ROADMAP.md` have been updated. **An article is
not complete, and must not be marked `Published` in `ARTICLE_REGISTRY.md`, until every item below passes.** If any
item fails, fix it and re-run the _entire_ gate, not just the failing item — a fix can silently break something that
was already passing (e.g. a wording change that introduces a banned filler word or an accidental duplicate phrase).

Run and record, in order:

1. **Build passes.** Run `npm run build`. Zero errors, and the new route appears in the build output.
2. **Keyword not already published.** Re-check `KEYWORD_ROADMAP.md` (Published Keywords section and every cluster
   table) and the `ARTICLE_REGISTRY.md` Index immediately before shipping — not just at topic-selection time. A
   keyword can be claimed by other work between selection and publish.
3. **Registry updated.** `ARTICLE_REGISTRY.md` has a new Index row and a full detail block for this article, and its
   Summary counts include it.
4. **Roadmap updated.** The keyword's row in `KEYWORD_ROADMAP.md` is flipped to `Published` (or added as a new row
   if it was untracked), and its Summary counts include it.
5. **Internal links valid.** Every `href` in `relatedServices`, `relatedAreas`, and in-body link spans resolves to a
   real, existing slug in `SERVICES`, `AREAS`, or `BLOG_POSTS` — confirm by grep, never by assumption (§22).
6. **Image count and uniqueness.** The article carries exactly 2 images — 1 `featuredImage` + exactly 1 inline
   `image` block (§27, §40 requirement 1); count them, don't assume. Then grep every new image's source identifier
   and local filename against the rest of `blogContent.ts`; zero reuse anywhere on the site, per §40 requirements 5
   and 10.
7. **Alt text present.** `featuredImageAlt` and every inline `image.alt` is non-empty, specific, and matches §28 (not
   generic, not keyword-stuffed, describes what's literally visible).
8. **Meta Title unique.** `seoTitle` doesn't duplicate any other article's `seoTitle` (or `title`, where `seoTitle`
   is absent) — confirm by grep across `blogContent.ts`, not by memory.
9. **Meta Description unique.** `seoDescription` doesn't duplicate any other article's `seoDescription` (or
   `excerpt`, where absent) — confirm by grep.
10. **FAQ unique.** No two FAQ questions within the article are near-duplicate rewordings of each other (§24), and
    no FAQ question duplicates one already published on a closely related sibling article in the same cluster.
11. **Schema valid.** `faqs` (if present) are well-formed with both `q` and `a` on every entry, `publishedAt`/
    `updatedAt` are real ISO dates (§35), and `authorId` matches a real entry in `AUTHORS` — these fields are what
    `blogPostingJsonLd`, `faqPageJsonLd`, and `breadcrumbJsonLd` are generated from (§32), and a malformed field
    breaks schema output silently, with no build error to catch it.
12. **No banned CTA.** Grep `cta`, `finalThoughts`, and the full body text for "free quote," "get quote," "free
    estimate," "request a quote," "request an estimate," and close variants (§33, §38).
13. **No banned filler words.** Grep the full article text against the §17 word/phrase list, and confirm at most one
    em dash across the entire piece.
14. **Readability acceptable.** Spot-check paragraph length (2–4 sentences per §15), sentence-length variety (§16),
    and that structural elements (`ul`/`ol`/`table`/`quote`) actually break up the prose rather than an all-paragraph
    body (§14).
15. **Helpful Content compliance.** Re-read against §2's test: would this still be the best available answer if
    Google didn't exist? Does it fully resolve the query without the reader needing to search again?
16. **E-E-A-T compliance.** Confirm real operational specificity is present (§3, §11), the `authorId` is valid, and
    there are no fabricated statistics, studies, client names, or anecdotes anywhere (§19, §38).
17. **GEO compliance.** `quickAnswer` is present, 40–60 words, and fully standalone (§26); key facts throughout the
    body are stated as clean, self-contained sentences that make sense out of context (§6).
18. **AEO compliance.** Every FAQ answer stands alone and leads with the direct answer (§7, §24); genuine list or
    table markup is used everywhere the query implies steps, options, or a comparison (§25).

A convenient way to run 6, 8, 9, 12, and 13 mechanically is a targeted grep across `blogContent.ts` right after
drafting, before touching the registries — catching a duplicate or banned phrase before `ARTICLE_REGISTRY.md` is
updated is far cheaper than catching it after.
