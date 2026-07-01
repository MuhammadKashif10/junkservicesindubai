import { FaRegCircleCheck } from "react-icons/fa6";

/**
 * "Key Takeaways" callout — a scannable summary of the article's main points.
 * Great for readers who skim and for AI answer engines extracting list-style
 * answers. Renders nothing when no takeaways are supplied.
 */
export function KeyTakeaways({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section
      aria-label="Key takeaways"
      className="rounded-2xl border border-border bg-surface p-6 shadow-soft md:p-8"
    >
      <h2 className="text-xl font-bold text-foreground md:text-2xl">Key Takeaways</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
            <FaRegCircleCheck className="mt-1 h-4 w-4 flex-shrink-0 text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
