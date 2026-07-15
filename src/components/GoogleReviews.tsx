"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { GOOGLE_REVIEW_COUNT, GOOGLE_AVERAGE_RATING } from "@/lib/googleReviews";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/lib/location";
import { ReviewsGrid } from "./ReviewsGrid";

// ssr:false — the Swiper carousel (and its JS/CSS) must never be part of the
// server-rendered HTML or the initial client bundle. ReviewsGrid below is
// the SSR'd, crawlable, no-JS-required content; this is a client-only
// progressive enhancement layered on top once the section is actually seen.
const ReviewsCarousel = dynamic(() => import("./ReviewsCarousel"), {
  ssr: false,
});

/**
 * Dedicated Google Reviews section for the homepage. Every review here comes
 * verbatim from the Google Business Profile listing via src/lib/googleReviews.ts.
 *
 * Renders the static ReviewsGrid on the server (and on first client paint,
 * so there's no hydration mismatch) for SEO and immediate content. Once this
 * section scrolls near the viewport, an IntersectionObserver swaps in the
 * Swiper-based ReviewsCarousel — deferring that JS/CSS entirely for users
 * who never scroll this far, and off the critical rendering path for those
 * who do. This keeps GoogleReviews out of the homepage's initial JS bundle
 * and out of mobile Total Blocking Time.
 */
export function GoogleReviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [carouselEnabled, setCarouselEnabled] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || carouselEnabled) return;

    if (typeof IntersectionObserver === "undefined") {
      setCarouselEnabled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCarouselEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [carouselEnabled]);

  return (
    <div>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="h-5 w-5" />
          ))}
          <span className="ml-2 text-lg font-bold text-foreground">{GOOGLE_AVERAGE_RATING.toFixed(1)}</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          Based on {GOOGLE_REVIEW_COUNT} Google Reviews
        </p>
      </div>

      <div ref={sectionRef}>{carouselEnabled ? <ReviewsCarousel /> : <ReviewsGrid />}</div>

      <div className="mt-4 text-center">
        <a
          href={GOOGLE_BUSINESS_PROFILE_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground shadow-soft transition hover:border-primary hover:text-primary"
        >
          <FcGoogle className="h-5 w-5" aria-hidden="true" /> View on Google Business Profile
        </a>
      </div>
    </div>
  );
}
