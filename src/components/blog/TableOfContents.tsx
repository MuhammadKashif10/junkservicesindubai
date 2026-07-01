"use client";

import { useEffect, useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import type { TocItem } from "@/lib/blog";

/**
 * Automatic Table of Contents. Anchors to the ids ArticleContent stamps on each
 * H2/H3 (both derive from slugifyHeading, so they always match).
 *
 * - variant="sidebar" (default): sticky desktop panel with IntersectionObserver
 *   scroll-spy that highlights the heading currently in view.
 * - variant="inline": a collapsible <details> panel for mobile, shown inline
 *   above the article body.
 *
 * Renders nothing when there are fewer than two headings.
 */
export function TableOfContents({
  items,
  variant = "sidebar",
}: {
  items: TocItem[];
  variant?: "sidebar" | "inline";
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (variant !== "sidebar" || items.length < 2) return;
    const headings = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      // Trigger as a heading crosses the upper third of the viewport.
      { rootMargin: "-80px 0px -66% 0px", threshold: 0 },
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, variant]);

  if (items.length < 2) return null;

  const list = (
    <ul className="mt-3 space-y-1.5">
      {items.map((it) => {
        const isActive = variant === "sidebar" && activeId === it.id;
        return (
          <li key={it.id} className={it.level === 3 ? "ml-3" : ""}>
            <a
              href={`#${it.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`block border-l-2 py-0.5 pl-3 text-sm transition ${
                isActive
                  ? "border-primary font-medium text-primary"
                  : "border-transparent text-muted-foreground hover:text-primary"
              }`}
            >
              {it.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "inline") {
    return (
      <details className="group rounded-2xl border border-border bg-card p-5 shadow-soft">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          On this page
          <HiChevronDown className="h-4 w-4 transition group-open:rotate-180" />
        </summary>
        {list}
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
      {list}
    </nav>
  );
}
