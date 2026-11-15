import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedImage } from "@/components/blog/FeaturedImage";
import { QuickAnswer } from "@/components/blog/QuickAnswer";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ArticleContent } from "@/components/blog/ArticleContent";
import { KeyTakeaways } from "@/components/blog/KeyTakeaways";
import { WhyChooseUs } from "@/components/blog/WhyChooseUs";
import { BlogCTA } from "@/components/blog/BlogCTA";
import { FinalThoughts } from "@/components/blog/FinalThoughts";
import { RelatedServices } from "@/components/blog/RelatedServices";
import { RelatedAreas } from "@/components/blog/RelatedAreas";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { PrevNextNav } from "@/components/blog/PrevNextNav";
import { pageMeta } from "@/lib/seo";
import { blogPostingJsonLd, faqPageJsonLd, webPageJsonLd, breadcrumbId } from "@/lib/schema";
import { SITE } from "@/lib/site";
import {
  getAllPosts,
  getPost,
  getAuthor,
  buildToc,
  prevNextPosts,
  relatedPosts,
  blogUrl,
  imageSrcPath,
  absoluteUrl,
  wordCount,
  readingTimeIso,
} from "@/lib/blog";

// Pre-render every PUBLISHED article at build time. Scheduled (future-dated)
// posts are not prebuilt; dynamicParams = true lets them render on demand once
// their date arrives (getPost() 404s them until then). ISR revalidates daily (+ the daily /api/revalidate cron at Dubai midnight).
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = true;
export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const author = getAuthor(post.authorId);
  return pageMeta({
    title: post.seoTitle ?? `${post.title} | ${SITE.name}`,
    description: post.seoDescription ?? post.excerpt,
    path: blogUrl(slug),
    ogTitle: post.title,
    ogDescription: post.seoDescription ?? post.excerpt,
    image: absoluteUrl(imageSrcPath(post.featuredImage)),
    ogType: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: [author.name],
    section: post.category,
    tags: post.tags,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = getAuthor(post.authorId);
  const toc = buildToc(post.body);
  const { prev, next } = prevNextPosts(slug);
  const related = relatedPosts(post, 3);
  const hasRelatedLinks = Boolean(post.relatedServices?.length || post.relatedAreas?.length);

  const canonical = `${SITE.url}${blogUrl(slug)}`;
  const articleJsonLd = blogPostingJsonLd({
    url: canonical,
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    image: absoluteUrl(imageSrcPath(post.featuredImage)),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    authorName: author.name,
    section: post.category,
    wordCount: wordCount(post),
    timeRequired: readingTimeIso(post),
    keywords: post.tags,
  });

  const seoTitle = post.seoTitle ?? post.title;
  const seoDescription = post.seoDescription ?? post.excerpt;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: blogUrl(slug),
              name: seoTitle,
              description: seoDescription,
              breadcrumbId: breadcrumbId(blogUrl(slug)),
              // This article's own BlogPosting node is this page's main
              // entity; reuse its already-computed @id rather than
              // recomputing the id format in a second place.
              mainEntityId: articleJsonLd["@id"],
            }),
          ),
        }}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: blogUrl(slug) },
        ]}
      />

      {/* HERO */}
      <section className="bg-surface py-14 md:py-20">
        <Container>
          <BlogHero post={post} />
        </Container>
      </section>

      {/* FEATURED IMAGE */}
      <section className="pt-10">
        <Container>
          <FeaturedImage src={post.featuredImage} alt={post.featuredImageAlt} />
        </Container>
      </section>

      {/* BODY + TABLE OF CONTENTS */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start">
            {/* Article column */}
            <div className="mx-auto w-full max-w-3xl space-y-10 lg:mx-0">
              {/* Quick Answer (featured snippet / AI answer) */}
              <QuickAnswer text={post.quickAnswer} />

              {/* Introduction */}
              <p className="text-lg leading-relaxed text-foreground text-pretty">{post.intro}</p>

              {/* Mobile / inline Table of Contents */}
              {toc.length >= 2 && (
                <div className="lg:hidden">
                  <TableOfContents items={toc} variant="inline" />
                </div>
              )}

              {/* Structured H2/H3 content */}
              <ArticleContent blocks={post.body} />

              {/* Key Takeaways */}
              <KeyTakeaways items={post.keyTakeaways} />

              {/* Why Choose Junk Service in Dubai (always rendered) */}
              <WhyChooseUs content={post.whyChooseUs} />

              {/* Internal-link silos */}
              {hasRelatedLinks && (
                <div className="space-y-8 border-t border-border pt-10">
                  <RelatedServices services={post.relatedServices} />
                  <RelatedAreas areas={post.relatedAreas} />
                </div>
              )}

              {/* Share + author + prev/next */}
              <div className="border-t border-border pt-10">
                <ShareButtons url={canonical} title={post.title} />
              </div>
              <AuthorBox author={author} />
              <PrevNextNav prev={prev} next={next} />
            </div>

            {/* Sticky Table of Contents (desktop) */}
            {toc.length >= 2 && (
              <aside className="hidden lg:sticky lg:top-28 lg:block">
                <TableOfContents items={toc} variant="sidebar" />
              </aside>
            )}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      {post.faqs && post.faqs.length > 0 && (
        <section className="bg-surface py-14 md:py-20">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(post.faqs, blogUrl(slug))) }}
          />
          <Container>
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
            <FAQ items={post.faqs} />
          </Container>
        </section>
      )}

      {/* FINAL THOUGHTS */}
      {post.finalThoughts && post.finalThoughts.length > 0 && (
        <section className="py-14 md:py-20">
          <Container>
            <FinalThoughts paragraphs={post.finalThoughts} />
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className={`py-14 md:py-20 ${post.finalThoughts?.length ? "pt-0 md:pt-0" : ""}`}>
        <Container>
          <BlogCTA cta={post.cta} />
        </Container>
      </section>

      {/* RELATED ARTICLES */}
      {related.length > 0 && (
        <section className="bg-surface py-14 md:py-20">
          <Container>
            <RelatedArticles posts={related} />
          </Container>
        </section>
      )}
    </>
  );
}
