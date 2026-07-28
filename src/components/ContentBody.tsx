import Link from "next/link";
import type { ContentBlock, Inline } from "@/lib/site";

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
 * Renders an authored service/area body (ContentBlock[]) as semantic HTML —
 * H2 sections, paragraphs (with optional inline links), bullet/numbered lists,
 * and labelled groups. Content is data-driven; no copy lives here.
 */
export function ContentBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h2":
            return (
              <h2 key={i} className="mt-12 text-2xl font-bold text-foreground text-balance md:text-3xl first:mt-0">
                {b.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="mt-4 text-base leading-relaxed text-muted-foreground">
                <Spans spans={b.spans} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mt-4 space-y-2">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-2 text-base leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-4 space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                      {j + 1}
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ol>
            );
          case "groups":
            return (
              <ul key={i} className="mt-4 space-y-2">
                {b.items.map((g, j) => (
                  <li key={j} className="text-base leading-relaxed text-muted-foreground">
                    <strong className="font-semibold text-foreground">{g.label}:</strong> {g.text}
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
