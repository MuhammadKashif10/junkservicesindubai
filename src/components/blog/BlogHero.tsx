import { FaRegClock, FaRegCalendarAlt, FaRegFolderOpen } from "react-icons/fa";
import { formatDate, getAuthor, readingTimeMinutes, type BlogPost } from "@/lib/blog";

/**
 * Professional article hero: category eyebrow, H1 and a byline row
 * (author · published · updated · reading time). The introduction itself is
 * rendered as its own section in the body, so the hero stays clean and scannable.
 */
export function BlogHero({ post }: { post: BlogPost }) {
  const author = getAuthor(post.authorId);
  const showUpdated = post.updatedAt && post.updatedAt !== post.publishedAt;

  return (
    <header className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
        <FaRegFolderOpen className="h-3 w-3" /> {post.category}
      </span>
      <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-foreground text-balance md:text-5xl">
        {post.title}
      </h1>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{author.name}</span>
        <span className="inline-flex items-center gap-1.5">
          <FaRegCalendarAlt className="h-3.5 w-3.5 text-primary" />
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </span>
        {showUpdated && (
          <span className="inline-flex items-center gap-1.5">
            Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt!)}</time>
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <FaRegClock className="h-3.5 w-3.5 text-primary" /> {readingTimeMinutes(post)} min read
        </span>
      </div>
    </header>
  );
}
