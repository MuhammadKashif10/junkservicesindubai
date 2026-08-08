import { FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import type { GoogleReview } from "@/lib/googleReviews";

// Shared markup used by both the static SSR grid (ReviewsGrid) and the
// client-only Swiper carousel (ReviewsCarousel) so the two stay visually
// identical when the carousel swaps in.
export function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div
          className="flex items-center gap-1 text-amber-500"
          role="img"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {[...Array(review.rating)].map((_, i) => (
            <FaStar key={i} className="h-4 w-4" aria-hidden="true" />
          ))}
        </div>
        <FcGoogle className="h-6 w-6 shrink-0" aria-hidden="true" />
      </div>

      {/* flex-1 makes the quote absorb the height difference between a
          four-word review and a four-hundred-character one (Swiper stretches
          every slide in a row to the tallest card). justify-center then
          balances a short quote in the middle of that space instead of
          stranding it against the header, while a long quote fills the box
          and is never clipped. */}
      <blockquote className="mt-4 flex flex-1 flex-col justify-center text-sm leading-relaxed text-foreground">
        <p className="text-pretty">&ldquo;{review.text}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {review.name.charAt(0)}
          </div>
          <p className="text-sm font-semibold text-foreground">{review.name}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
          <FcGoogle className="h-3.5 w-3.5" aria-hidden="true" /> Verified Google Review
        </span>
      </figcaption>
    </figure>
  );
}
