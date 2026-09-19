import Image from "next/image";
import Link from "next/link";
import { slugifyHeading, type ArticleBlock } from "@/lib/blog";
import type { Inline } from "@/lib/site";

const isExternal = (href: string) => /^https?:\/\//.test(href);

function Spans({ spans }: { spans: Inline[] }) {
  return (
    <>
      {spans.map((s, i) =>
        typeof s === "string" ? (
          s
        ) : (
          // External references (ARTICLE_STANDARDS §23) open in a new tab; internal
          // links keep default navigation.
          <Link
            key={i}
            href={s.href}
            target={isExternal(s.href) ? "_blank" : undefined}
            rel={isExternal(s.href) ? "noopener noreferrer" : undefined}
            className="font-semibold text-primary hover:underline"
          >
            {s.text}
          </Link>
        ),
      )}
    </>
  );
}

/**
 * Renders an article body (ArticleBlock[]) as semantic HTML. H2/H3 headings get
 * deterministic ids (via slugifyHeading) so the Table of Contents can anchor to
 * them and scroll-spy tracks the reader's position. Content is data-driven — no
 * copy lives here. `scroll-mt-24` offsets anchored headings below the sticky
 * navbar when jumped to.
 */
export function ArticleContent({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h2":
            return (
              <h2
                key={i}
                id={slugifyHeading(b.text)}
                className="mt-12 scroll-mt-24 text-2xl font-bold text-foreground text-balance md:text-3xl first:mt-0"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                id={slugifyHeading(b.text)}
                className="mt-8 scroll-mt-24 text-xl font-semibold text-foreground text-balance md:text-2xl"
              >
                {b.text}
              </h3>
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
          case "quote":
            return (
              <blockquote
                key={i}
                className="mt-8 border-l-4 border-primary bg-surface px-6 py-4 text-lg font-medium italic text-foreground"
              >
                <p className="text-pretty">“{b.text}”</p>
                {b.cite && <cite className="mt-2 block text-sm not-italic text-muted-foreground">— {b.cite}</cite>}
              </blockquote>
            );
          case "image":
            return (
              <figure key={i} className="mt-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted shadow-soft">
                  <Image src={b.src} alt={b.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
                </div>
                {b.caption && (
                  <figcaption className="mt-2 text-center text-sm text-muted-foreground">{b.caption}</figcaption>
                )}
              </figure>
            );
          case "table":
            return (
              <figure key={i} className="mt-8">
                <div className="overflow-x-auto rounded-2xl border border-border shadow-soft">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-surface">
                        {b.headers.map((h, j) => (
                          <th
                            key={j}
                            className="border-b border-border px-4 py-3 font-semibold text-foreground"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((row, r) => (
                        <tr key={r} className="even:bg-surface/50">
                          {row.map((cell, c) => (
                            <td
                              key={c}
                              className="border-b border-border px-4 py-3 align-top leading-relaxed text-muted-foreground last:border-0"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.caption && (
                  <figcaption className="mt-2 text-center text-sm text-muted-foreground">{b.caption}</figcaption>
                )}
              </figure>
            );
        }
      })}
    </div>
  );
}
