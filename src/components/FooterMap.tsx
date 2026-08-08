import { FaMapMarkerAlt } from "react-icons/fa";
import { MAP_EMBED, MAP_DIRECTIONS } from "@/lib/location";

/**
 * Compact, footer-sized map block shown site-wide in the global footer.
 * Separate from the area-page AreaLocationSection (which is untouched) — this
 * is a small, secondary block, not a full page section. Standard iframe embed.
 */
export function FooterMap() {
  return (
    <div className="grid gap-5 sm:grid-cols-[1fr_260px] sm:items-center">
      <div>
        <h2 className="text-sm font-semibold text-foreground">Find Us in Dubai</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Our operations team is based in Al Safa, Dubai. We provide junk removal
          services across all Dubai communities.
        </p>
        <a
          href={MAP_DIRECTIONS}
          target="_blank"
          rel="noopener"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <FaMapMarkerAlt className="h-3.5 w-3.5" /> Get Directions
        </a>
      </div>
      <div className="overflow-hidden rounded-xl border border-border shadow-soft">
        <iframe
          title="Our Dubai location — 19th St, Al Safa First"
          src={MAP_EMBED}
          width="100%"
          height="150"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0 }}
        />
      </div>
    </div>
  );
}
