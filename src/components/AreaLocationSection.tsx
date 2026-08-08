import { FaMapMarkerAlt } from "react-icons/fa";
import { Container } from "./Container";
// Single verified Google Business Profile location from @/lib/location, shown
// identically on every area page. No area-specific addresses, no hardcoded
// area names, and no second copy of the map URLs.
import { MAP_EMBED, MAP_DIRECTIONS } from "@/lib/location";

export function AreaLocationSection() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-foreground text-balance md:text-3xl">
              Find Our Dubai Team
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our verified Dubai location is on 19th Street in Al Safa First. From there our mobile junk
              removal crews serve communities across Dubai, including the area you're viewing now.
              We come directly to your property, so there is no need to visit an office.
            </p>
            <a
              href={MAP_DIRECTIONS}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              <FaMapMarkerAlt className="h-4 w-4 text-primary" /> Get Directions
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
            <iframe
              title="Our Dubai location — 19th St, Al Safa First"
              src={MAP_EMBED}
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
