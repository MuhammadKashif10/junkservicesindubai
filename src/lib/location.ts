// Single verified Google Business Profile location, shared by the footer map.
// Standard Google Maps iframe embed — no API key, no Maps SDK.
export const MAP_QUERY = "Al Safa Street 19 Dubai";
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
