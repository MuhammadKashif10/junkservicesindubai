import { GOOGLE_REVIEWS } from "@/lib/googleReviews";
import { ReviewCard } from "./ReviewCard";

// Zero-JS static fallback: server-rendered so review text is always in the
// initial HTML (crawlers, no-JS, and the first paint before the Swiper
// carousel is lazy-mounted by GoogleReviews). Swapped for ReviewsCarousel
// once the section is near the viewport.
export function ReviewsGrid() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {GOOGLE_REVIEWS.slice(0, 6).map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
