"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y, Keyboard } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { GOOGLE_REVIEWS, GOOGLE_REVIEW_COUNT, GOOGLE_AVERAGE_RATING } from "@/lib/googleReviews";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/lib/location";

import "swiper/css";
import "swiper/css/pagination";

/**
 * Dedicated Google Reviews slider for the homepage. Replaces the old fake
 * testimonials block — every review here comes verbatim from the Google
 * Business Profile listing via src/lib/googleReviews.ts.
 */
export function GoogleReviews() {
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

      <Swiper
        modules={[Autoplay, Pagination, A11y, Keyboard]}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        grabCursor
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        speed={600}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        a11y={{
          prevSlideMessage: "Previous review",
          nextSlideMessage: "Next review",
          paginationBulletMessage: "Go to review {{index}}",
        }}
        className="google-reviews-swiper !pb-12 mt-10"
      >
        {GOOGLE_REVIEWS.map((review) => (
          <SwiperSlide key={review.id} className="!h-auto">
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="h-4 w-4" />
                  ))}
                </div>
                <FcGoogle className="h-6 w-6 shrink-0" aria-hidden="true" />
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{review.text}&rdquo;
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
          </SwiperSlide>
        ))}
      </Swiper>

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
