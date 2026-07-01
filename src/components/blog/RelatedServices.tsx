import Link from "next/link";
import { FaTruck } from "react-icons/fa";
import { serviceUrl, type LinkRef } from "@/lib/site";

/**
 * "Related Services" internal-link block for an article — links the blog into
 * the service silo. Renders nothing when the post has no curated set.
 */
export function RelatedServices({ services }: { services?: LinkRef[] }) {
  if (!services || services.length === 0) return null;
  return (
    <div>
      <h2 className="text-lg font-semibold text-foreground">Related Services</h2>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={serviceUrl(s.slug)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition hover:border-primary hover:text-primary"
          >
            <FaTruck className="h-3.5 w-3.5 text-primary" /> {s.anchor}
          </Link>
        ))}
      </div>
    </div>
  );
}
