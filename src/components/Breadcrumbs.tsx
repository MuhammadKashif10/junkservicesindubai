import Link from "next/link";
import { HiChevronRight } from "react-icons/hi";
import { Container } from "./Container";
import { breadcrumbJsonLd, type Crumb } from "@/lib/schema";

/**
 * Server-rendered breadcrumb trail. Emits a visible <nav> AND the matching
 * BreadcrumbList JSON-LD so the hierarchy is present in raw HTML for crawlers.
 * The last crumb is the current page (not linked).
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-3">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            {crumbs.map((c, i) => {
              const isLast = i === crumbs.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1.5">
                  {isLast ? (
                    <span className="font-medium text-foreground" aria-current="page">
                      {c.name}
                    </span>
                  ) : (
                    <>
                      <Link href={c.path} className="hover:text-primary">
                        {c.name}
                      </Link>
                      <HiChevronRight className="h-3.5 w-3.5 opacity-60" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
    </div>
  );
}
