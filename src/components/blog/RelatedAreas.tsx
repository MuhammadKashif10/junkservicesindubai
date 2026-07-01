import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";
import { areaUrl, type LinkRef } from "@/lib/site";

/**
 * "Related Areas" internal-link block for an article — links the blog into the
 * area silo. Renders nothing when the post has no curated set.
 */
export function RelatedAreas({ areas }: { areas?: LinkRef[] }) {
  if (!areas || areas.length === 0) return null;
  return (
    <div>
      <h2 className="text-lg font-semibold text-foreground">Related Areas</h2>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {areas.map((a) => (
          <Link
            key={a.slug}
            href={areaUrl(a.slug)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition hover:border-primary hover:text-primary"
          >
            <FaMapMarkerAlt className="h-3.5 w-3.5 text-primary" /> {a.anchor}
          </Link>
        ))}
      </div>
    </div>
  );
}
