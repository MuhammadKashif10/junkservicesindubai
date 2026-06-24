"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPlus } from "react-icons/hi";
import type { FAQ as FAQItem } from "@/lib/site";

/**
 * Reusable FAQ accordion. Content is passed in via `items` — never hardcoded —
 * so the same component renders the homepage, service, and area FAQ sets.
 * Each question is an <h3> wrapping the toggle button (WAI-ARIA accordion
 * pattern) so the page keeps a valid, crawlable heading hierarchy.
 */
export function FAQ({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="rounded-2xl border border-border bg-card shadow-soft">
            <h3 className="m-0">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="text-base font-semibold text-foreground">{f.q}</span>
                <HiPlus
                  className={`h-5 w-5 flex-shrink-0 text-primary transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
