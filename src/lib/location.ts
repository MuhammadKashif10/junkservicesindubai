// Single verified Google Business Profile location, shared by the footer map.
// Standard Google Maps iframe embed — no API key, no Maps SDK.
export const MAP_QUERY = "Al Safa Street 19 Dubai";
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

// Official Google Business Profile share link — used by the "View on Google
// Business Profile" CTA on the GoogleReviews component. Central config so the
// URL is never hardcoded inside a component.
export const GOOGLE_BUSINESS_PROFILE_URL = "https://share.google/OmxGp044GDQzD9sJi";
