import Link from "next/link";
import type { Inline } from "@/lib/site";

function Spans({ spans }: { spans: Inline[] }) {
  return (
    <>
      {spans.map((s, i) =>
        typeof s === "string" ? (
          s
        ) : (
          <Link key={i} href={s.href} className="font-semibold text-primary hover:underline">
            {s.text}
          </Link>
        ),
      )}
    </>
  );
}

/**
 * "Final Thoughts" closing section — a short wrap-up (supports inline links).
 * Renders nothing when no paragraphs are supplied.
 */
export function FinalThoughts({ paragraphs }: { paragraphs?: Inline[][] }) {
  if (!paragraphs || paragraphs.length === 0) return null;
  return (
    <section aria-label="Final thoughts" className="mx-auto max-w-3xl">
      <h2 className="text-2xl font-bold text-foreground text-balance md:text-3xl">Final Thoughts</h2>
      {paragraphs.map((para, i) => (
        <p key={i} className="mt-4 text-base leading-relaxed text-muted-foreground">
          <Spans spans={para} />
        </p>
      ))}
    </section>
  );
}
