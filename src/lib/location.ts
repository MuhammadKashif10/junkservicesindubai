// Single verified Google Business Profile location — the one source of truth
// for the business address, its coordinates, and every map link/embed on the
// site (footer map, area-page location section, contact page) as well as the
// PostalAddress/GeoCoordinates in the LocalBusiness JSON-LD.
// Never hardcode an address, a lat/lng or a maps URL in a component.

// Transcribed verbatim from the Google Business Profile "About" panel:
// "85-71 19th St - Al Safa First - Al Safa - Dubai".
export const BUSINESS_ADDRESS = {
  streetAddress: "85-71 19th St - Al Safa First - Al Safa",
  addressLocality: "Dubai",
  addressCountry: "AE",
} as const;

/** Human-readable one-line address used in visible UI (footer, contact). */
export const BUSINESS_ADDRESS_LINE = "85-71 19th St - Al Safa First - Al Safa - Dubai";

/** Exact Google Business Profile pin. */
export const BUSINESS_COORDS = {
  latitude: 25.1736919,
  longitude: 55.2410230,
} as const;

const LAT_LNG = `${BUSINESS_COORDS.latitude},${BUSINESS_COORDS.longitude}`;

// Coordinate-pinned rather than text-search based: a place-name query can
// resolve to a different pin, the lat/lng cannot.
export const MAP_QUERY = LAT_LNG;
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(LAT_LNG)}&z=16&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LAT_LNG)}`;

/** Canonical Google Maps place link for this location — used as the sameAs
 * reference on the LocalBusiness entity. */
export const GOOGLE_MAPS_URL = "https://goo.gl/maps/e8Wp38VYGCuaQvew8?g_st=awb";

// Official Google Business Profile share link — used by the "View on Google
// Business Profile" CTA on the GoogleReviews component. Central config so the
// URL is never hardcoded inside a component.
export const GOOGLE_BUSINESS_PROFILE_URL = "https://share.google/OmxGp044GDQzD9sJi";
