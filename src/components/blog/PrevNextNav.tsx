import Link from "next/link";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { blogUrl, type BlogPost } from "@/lib/blog";

/**
 * Previous / Next article navigation. "Previous" is the chronologically older
 * post, "Next" the newer one. Renders nothing when neither neighbour exists.
 */
export function PrevNextNav({ prev, next }: { prev?: BlogPost; next?: BlogPost }) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="Article navigation" className="grid gap-4 sm:grid-cols-2">
      {prev ? (
        <Link
          href={blogUrl(prev.slug)}
          className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:border-primary hover:shadow-card"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <HiArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" /> Previous
          </span>
          <span className="mt-2 text-sm font-semibold text-foreground transition group-hover:text-primary">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden className="hidden sm:block" />
      )}
      {next && (
        <Link
          href={blogUrl(next.slug)}
          className="group flex flex-col rounded-2xl border border-border bg-card p-5 text-right shadow-soft transition hover:border-primary hover:shadow-card sm:col-start-2"
        >
          <span className="inline-flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Next <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </span>
          <span className="mt-2 text-sm font-semibold text-foreground transition group-hover:text-primary">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
