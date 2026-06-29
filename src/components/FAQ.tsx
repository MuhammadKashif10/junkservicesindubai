"use client";

import { useId, useState } from "react";
import { HiPlus } from "react-icons/hi";
import type { FAQ as FAQItem } from "@/lib/site";

/**
 * Reusable FAQ accordion. Content is passed in via `items` — never hardcoded —
 * so the same component renders the homepage, service, and area FAQ sets.
 * Each question is an <h3> wrapping the toggle button (WAI-ARIA accordion
 * pattern) so the page keeps a valid, crawlable heading hierarchy.
 *
 * Expand/collapse uses a pure-CSS grid-rows transition (0fr → 1fr) so the panel
 * animates height smoothly without framer-motion in the bundle.
 */
export function FAQ({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  if (!items || items.length === 0) return null;

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        const triggerId = `${uid}-trigger-${i}`;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={f.q} className="rounded-2xl border border-border bg-card shadow-soft">
            <h3 className="m-0">
              <button
                id={triggerId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="text-base font-semibold text-foreground">{f.q}</span>
                <HiPlus
                  className={`h-5 w-5 flex-shrink-0 text-primary transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
