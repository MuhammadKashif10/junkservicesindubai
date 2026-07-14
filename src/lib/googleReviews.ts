// Authentic Google Business Profile reviews for Junk Services Dubai.
// Single source of truth for the homepage GoogleReviews slider and for the
// aggregateRating/review JSON-LD emitted in app/layout.tsx — never hardcode
// review copy anywhere else.
export type GoogleReview = {
  id: string;
  name: string;
  rating: number;
  text: string;
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  { id: "pauly", name: "Pauly", rating: 5, text: "Super fast, polite and super professional. Highly recommended. Will use again." },
  { id: "rebecca-coby", name: "Rebecca Coby", rating: 5, text: "Great service! Highly recommend." },
  { id: "perrine-devaux", name: "Perrine DEVAUX", rating: 5, text: "Great service." },
  { id: "m-f", name: "M F", rating: 5, text: "These guys are like magic. They cleared the house from everything in minutes. Highly recommend." },
  { id: "martin-faucheux", name: "Martin Faucheux", rating: 5, text: "Excellent service! They went beyond expectations. 100% recommended." },
  { id: "nourj-hamzehop", name: "nourj hamzehop", rating: 5, text: "Quick to respond." },
  { id: "v-shopsuae", name: "V Shopsuae", rating: 5, text: "They are super professional and efficient. They wrapped my glass items perfectly and nothing broke or was damaged. Highly recommended." },
  { id: "ben-dixon", name: "Ben Dixon", rating: 5, text: "Team was very efficient and came the same day. Strongly recommend!" },
  { id: "taghrid-elsary", name: "Taghrid Elsary", rating: 5, text: "Team was very fast and very professional. I was really impressed they came the same day as I needed them urgently. Highly recommended." },
  { id: "alex-bambrough", name: "Alex Bambrough", rating: 5, text: "Great service. Came as soon as I called and were happy to take more rubbish than planned after arriving. Did the job quickly and left everything tidy. Will use again." },
  { id: "zee-cee", name: "Zee Cee", rating: 5, text: "Had a very good experience with them. Very good service." },
  { id: "anna-cook", name: "Anna Cook", rating: 5, text: "Same day service, quick responses, very efficient! Will use services again." },
  { id: "josh-rodger", name: "Josh Rodger", rating: 5, text: "Excellent service + quick." },
];

export const GOOGLE_REVIEW_COUNT = GOOGLE_REVIEWS.length;

export const GOOGLE_AVERAGE_RATING =
  Math.round((GOOGLE_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / GOOGLE_REVIEW_COUNT) * 10) / 10;
