import Image from "next/image";
import type { Author } from "@/lib/blog";

/**
 * Author byline card shown under the article body. Falls back to a monogram
 * avatar when the author has no image, so it always renders cleanly.
 */
export function AuthorBox({ author }: { author: Author }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
      {author.avatar ? (
        <Image
          src={author.avatar}
          alt={author.name}
          width={56}
          height={56}
          className="h-14 w-14 flex-shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
          {author.name.charAt(0)}
        </div>
      )}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Written by</p>
        <p className="mt-1 text-base font-semibold text-foreground">{author.name}</p>
        <p className="text-sm text-muted-foreground">{author.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{author.bio}</p>
      </div>
    </div>
  );
}
