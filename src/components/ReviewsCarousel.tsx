"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y, Keyboard } from "swiper/modules";
import { GOOGLE_REVIEWS } from "@/lib/googleReviews";
import { ReviewCard } from "./ReviewCard";

import "swiper/css";
import "swiper/css/pagination";

// Interactive upgrade over ReviewsGrid. Lives in its own chunk and is only
// ever loaded client-side (see GoogleReviews.tsx: next/dynamic ssr:false,
// mounted after an IntersectionObserver reports the section is near the
// viewport) so the Swiper JS/CSS never ships in the initial page load.
export default function ReviewsCarousel() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, A11y, Keyboard]}
      loop
      // Without this the wrapper is sized by the single tallest review in the
      // whole set, so every card — including "Fast" — is padded out to that
      // height. autoHeight sizes the slider to the reviews actually in view,
      // so short rows stay short; cards within a row still match each other.
      autoHeight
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
      // pb reserves the strip the pagination sits in (it's absolutely
      // positioned at bottom:0), so this value sets the gap above the dots.
      className="google-reviews-swiper !pb-[60px] mt-10"
    >
      {GOOGLE_REVIEWS.map((review) => (
        <SwiperSlide key={review.id} className="!h-auto">
          <ReviewCard review={review} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
