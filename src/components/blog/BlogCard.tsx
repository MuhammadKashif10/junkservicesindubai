import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { FaRegClock } from "react-icons/fa";
import { blogUrl, formatDate, readingTimeMinutes, type BlogPost } from "@/lib/blog";

/**
 * Reusable article card used on the /blog grid, Related Articles and the
 * homepage "Latest Articles" strip. Data-driven — pass a BlogPost.
 */
export function BlogCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  return (
    <article
      style={{ animationDelay: `${(index % 6) * 50}ms` }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition animate-in fade-in slide-in-from-bottom-4 duration-500 hover:-translate-y-1 hover:shadow-card"
    >
      <Link href={blogUrl(post.slug)} className="relative block aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={post.featuredImage}
          alt={post.featuredImageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shadow-soft">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden className="opacity-50">
            •
          </span>
          <span className="inline-flex items-center gap-1">
            <FaRegClock className="h-3 w-3" /> {readingTimeMinutes(post)} min read
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-foreground text-balance">
          <Link href={blogUrl(post.slug)} className="transition hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <Link
          href={blogUrl(post.slug)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:gap-2.5"
        >
          Read Article <HiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
