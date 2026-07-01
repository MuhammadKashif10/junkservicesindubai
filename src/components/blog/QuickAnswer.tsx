import { FaRegLightbulb } from "react-icons/fa";

/**
 * Featured-snippet "Quick Answer" box. A concise, direct answer placed high on
 * the page so Google featured snippets and AI answer engines (AI Overviews,
 * ChatGPT, Gemini, Perplexity) can lift it cleanly. The `.article-quick-answer`
 * class is targeted by the BlogPosting `speakable` schema. Renders nothing when
 * no quick answer is supplied.
 */
export function QuickAnswer({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <aside className="rounded-2xl border border-accent/30 bg-accent-soft/60 p-6 shadow-soft">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
        <FaRegLightbulb className="h-3.5 w-3.5" /> Quick Answer
      </p>
      <p className="article-quick-answer mt-3 text-base leading-relaxed text-foreground md:text-lg">
        {text}
      </p>
    </aside>
  );
}
