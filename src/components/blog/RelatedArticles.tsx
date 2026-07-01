import { SectionHeading } from "@/components/SectionHeading";
import { BlogCard } from "./BlogCard";
import type { BlogPost } from "@/lib/blog";

/**
 * "Related Articles" grid shown at the foot of an article. Renders nothing when
 * there are no other posts to suggest (e.g. the very first article).
 */
export function RelatedArticles({ posts }: { posts: BlogPost[] }) {
  if (!posts || posts.length === 0) return null;
  return (
    <>
      <SectionHeading eyebrow="Keep Reading" title="Related articles" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <BlogCard key={p.slug} post={p} index={i} />
        ))}
      </div>
    </>
  );
}
