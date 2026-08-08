import type { StaticImageData } from "next/image";
import { junkRemovalContent, furnitureRemovalContent, sofaRemovalContent, applianceDisposalContent, houseClearanceContent, sameDayContent, garbageRemovalContent, wasteRemovalContent, gardenWasteContent } from "./serviceContent";
import {
  dubaiMarinaContent,
  downtownDubaiContent,
  businessBayContent,
  jvcContent,
  palmJumeirahContent,
  dubaiHillsContent,
  arabianRanchesContent,
  jumeirahContent,
  alFurjanContent,
  theSpringsContent,
  emiratesHillsContent,
  dipContent,
  motorCityContent,
  dubaiSouthContent,
  internetCityContent,
  theGreensContent,
  damacHillsContent,
  mudonContent,
  creekHarbourContent,
  sportsCityContent,
  arabianRanches2Content,
  alBarariContent,
  damacHills2Content,
  jumeirah1Content,
  jumeirah2Content,
  d3Content,
  jumeirahGolfEstatesContent,
  productionCityContent,
  greenCommunityContent,
  theVillaContent,
  bluewatersContent,
  difcContent,
  jbrContent,
  meydanContent,
  nadAlShebaContent,
  townSquareContent,
  jvtContent,
  jltContent,
  oudMethaContent,
  alSafaContent,
  jumeirahIslandsContent,
  ummSuqeimContent,
  wadiAlSafa3Content,
} from "./areaContent";
import furniture from "@/assets/furniture.webp";
import appliance from "@/assets/appliance.webp";
import garbage from "@/assets/garbage.webp";
import garden from "@/assets/garden.webp";
import clearance from "@/assets/clearance.webp";
import mattress from "@/assets/mattress.webp";
import electronics from "@/assets/electronics.webp";
import hero from "@/assets/hero.webp";

export const SITE = {
  name: "Junk Services Dubai",
  domain: "junkserviceindubai.com",
  url: "https://www.junkserviceindubai.com",
  phone: "+971567256386",
  phoneDisplay: "+971 56 725 6386",
  whatsapp: "971567256386",
  email: "info@junkserviceindubai.com",
  // Verified Google Business Profile address. Structured parts + coordinates
  // live in ./location.ts; this is the visible one-line form.
  address: "85-71 19th St - Al Safa First - Al Safa - Dubai",
  tagline:
    "Professional junk removal dubai services. Fast, affordable & same-day garbage removal, furniture disposal, waste collection, and junk pickup across all Dubai areas.",
};

export const waLink = (msg = "Hi, I'd like to avail your Junk services.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const telLink = `tel:${SITE.phone}`;

// Shared FAQ shape used by the homepage, service spokes, and area spokes.
export type FAQ = { q: string; a: string };

// ─── Authored body content model ───────────────────────────────────────────
// Inline span: plain text, or an in-content link (used for "Related Services"
// prose that links to other service spokes). Renders verbatim.
export type Inline = string | { text: string; href: string };

// Ordered content blocks that make up the gold-standard authored body
// (Trust → Common Reasons → Process → Benefits → Items → Across Dubai →
// Related Services). The hero intro, FAQ, and CTA are stored separately.
export type ContentBlock =
  | { kind: "h2"; text: string }
  | { kind: "p"; spans: Inline[] }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "groups"; items: { label: string; text: string }[] };

export type CTAContent = { heading: string; paragraphs: Inline[][] };
export type LinkRef = { anchor: string; slug: string };

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: StaticImageData;
  // Phase 2 content slots — populated during the separate content pass.
  // Templates fall back to deterministic placeholders when these are absent.
  seoTitle?: string;
  seoDescription?: string;
  intro?: string;
  // Authored gold-standard body. When present the spoke renders the full
  // multi-section layout; when absent it falls back to the lean auto layout.
  body?: ContentBlock[];
  // Approved internal-link set (curated anchors → area spokes).
  relatedAreas?: LinkRef[];
  // Approved CTA section copy (heading + paragraphs).
  cta?: CTAContent;
  // Service-specific FAQ set (frozen template = 5). When present, the spoke
  // renders the FAQ section AND emits FAQPage schema from these exact items.
  faqs?: FAQ[];
};

export const SERVICES: Service[] = [
  { slug: "junk-removal-dubai", title: "Junk Removal Dubai", short: "Professional junk removal dubai for homes, villas, and businesses.", description: "Top-rated junk removal dubai services. We haul away any unwanted items, providing the most reliable junk pickup dubai residents trust.", image: hero, ...junkRemovalContent },
  { slug: "garbage-removal-dubai", title: "Garbage Removal Dubai", short: "Reliable garbage removal dubai with quick local pickup.", description: "Looking for garbage removal dubai? We provide fast and efficient garbage removal service dubai for residential and commercial properties.", image: garbage, ...garbageRemovalContent },
  { slug: "furniture-removal-dubai", title: "Furniture Removal Dubai", short: "Fast furniture removal dubai for sofas, beds, and bulky items.", description: "Professional furniture removal dubai. We handle old sofas, beds, and heavy items with our expert furniture removal dubai team.", image: furniture, ...furnitureRemovalContent },
  { slug: "sofa-removal-dubai", title: "Sofa Removal Dubai", short: "Same-day sofa removal dubai for couches, sectionals, recliners and sofa beds.", description: "Sofa removal dubai for couches, sectionals, recliners and sofa beds — insured crews dismantle, lift and haul from any apartment, villa or office.", image: furniture, ...sofaRemovalContent },
  { slug: "appliance-disposal-dubai", title: "Appliance Disposal Dubai", short: "Fridge, washer, and appliance removal dubai made simple.", description: "Eco-friendly appliance removal dubai. We pick up and recycle old appliances, offering practical appliance disposal dubai for homes and villas.", image: appliance, ...applianceDisposalContent },
  { slug: "waste-removal-dubai", title: "Waste Removal Dubai", short: "Complete waste removal dubai and waste collection dubai solutions.", description: "Reliable waste removal dubai and waste collection dubai services. We manage all types of rubbish removal dubai and trash removal dubai.", image: electronics, ...wasteRemovalContent },
  { slug: "garden-waste-removal-dubai", title: "Garden Waste Removal Dubai", short: "Green garden waste removal dubai.", description: "Fast garden waste removal dubai. We clear branches, leaves, and debris, providing expert garden waste removal dubai services.", image: garden, ...gardenWasteContent },
  { slug: "house-clearance-dubai", title: "House & Villa Clearance Dubai", short: "Full house clearance dubai and villa clearouts.", description: "Specialized villa clearance dubai and house clearance dubai. Our team handles large-scale junk collection dubai with ease.", image: clearance, ...houseClearanceContent },
  { slug: "same-day-junk-removal-dubai", title: "Same-Day Junk Removal Dubai", short: "Express same day junk removal dubai for urgent pickups.", description: "Need same day junk removal dubai? Our crews are ready for urgent junk pickup dubai and immediate rubbish removal dubai.", image: mattress, ...sameDayContent },
];

export type Area = {
  name: string;
  slug: string;
  // Phase 2 content slots — populated during the separate content pass.
  seoTitle?: string;
  seoDescription?: string;
  intro?: string;
  // Authored gold-standard body. When present the area spoke renders the full
  // multi-section layout; when absent it falls back to the lean auto layout.
  // Same mechanism (ContentBlock/CTAContent/LinkRef) as Service.
  body?: ContentBlock[];
  // Approved CTA section copy (heading + paragraphs).
  cta?: CTAContent;
  // Curated "nearby areas" internal-link set (anchor → area spoke). Falls back
  // to auto `otherAreas()` when absent.
  relatedAreas?: LinkRef[];
  // Area-specific FAQ set — same mechanism as Service.faqs.
  faqs?: FAQ[];
};

// Decision #1: AREAS converted from string[] to { name, slug }[] so that
// Phase 2 can address each area at /areas/[slug]. Slugs are stable, lowercase,
// hyphenated derivations of the display name.
export const AREAS: Area[] = [
  { name: "Dubai Marina", slug: "dubai-marina", ...dubaiMarinaContent },
  { name: "Palm Jumeirah", slug: "palm-jumeirah", ...palmJumeirahContent },
  { name: "Downtown Dubai", slug: "downtown-dubai", ...downtownDubaiContent },
  { name: "JVC", slug: "jvc", ...jvcContent },
  { name: "Business Bay", slug: "business-bay", ...businessBayContent },
  { name: "Jumeirah", slug: "jumeirah", ...jumeirahContent },
  { name: "Arabian Ranches", slug: "arabian-ranches", ...arabianRanchesContent },
  { name: "Motor City", slug: "motor-city", ...motorCityContent },
  { name: "Sports City", slug: "sports-city", ...sportsCityContent },
  // Phase 4 expansion areas (added with authored content)
  { name: "Dubai Hills Estate", slug: "dubai-hills-estate", ...dubaiHillsContent },
  { name: "Al Furjan", slug: "al-furjan", ...alFurjanContent },
  { name: "The Springs", slug: "the-springs", ...theSpringsContent },
  { name: "Emirates Hills", slug: "emirates-hills", ...emiratesHillsContent },
  { name: "Dubai Investment Park", slug: "dubai-investment-park", ...dipContent },
  { name: "Dubai South", slug: "dubai-south", ...dubaiSouthContent },
  { name: "Dubai Internet City", slug: "dubai-internet-city", ...internetCityContent },
  { name: "The Greens", slug: "the-greens", ...theGreensContent },
  { name: "Damac Hills", slug: "damac-hills", ...damacHillsContent },
  { name: "Mudon", slug: "mudon", ...mudonContent },
  { name: "Dubai Creek Harbour", slug: "dubai-creek-harbour", ...creekHarbourContent },
  { name: "Arabian Ranches 2", slug: "arabian-ranches-2", ...arabianRanches2Content },
  { name: "Al Barari", slug: "al-barari", ...alBarariContent },
  // Phase 4 final expansion batch
  { name: "Damac Hills 2", slug: "damac-hills-2", ...damacHills2Content },
  { name: "Jumeirah 1", slug: "jumeirah-1", ...jumeirah1Content },
  { name: "Jumeirah 2", slug: "jumeirah-2", ...jumeirah2Content },
  { name: "Dubai Design District", slug: "dubai-design-district", ...d3Content },
  { name: "Jumeirah Golf Estates", slug: "jumeirah-golf-estates", ...jumeirahGolfEstatesContent },
  { name: "Dubai Production City", slug: "dubai-production-city", ...productionCityContent },
  { name: "Green Community Village", slug: "green-community-village", ...greenCommunityContent },
  { name: "The Villa", slug: "the-villa", ...theVillaContent },
  { name: "Bluewaters Island", slug: "bluewaters-island", ...bluewatersContent },
  { name: "DIFC", slug: "difc", ...difcContent },
  { name: "Jumeirah Beach Residence", slug: "jbr", ...jbrContent },
  { name: "Meydan", slug: "meydan", ...meydanContent },
  { name: "Nad Al Sheba", slug: "nad-al-sheba", ...nadAlShebaContent },
  // Phase 5 area batch (authored content)
  { name: "Town Square", slug: "town-square", ...townSquareContent },
  { name: "JVT", slug: "jvt", ...jvtContent },
  { name: "JLT", slug: "jlt", ...jltContent },
  { name: "Oud Metha", slug: "oud-metha", ...oudMethaContent },
  { name: "Al Safa", slug: "al-safa", ...alSafaContent },
  { name: "Jumeirah Islands", slug: "jumeirah-islands", ...jumeirahIslandsContent },
  { name: "Umm Suqeim", slug: "umm-suqeim", ...ummSuqeimContent },
  { name: "Wadi Al Safa 3", slug: "wadi-al-safa-3", ...wadiAlSafa3Content },
];

// Homepage / brand-level FAQ set. Service- and area-specific sets live on
// their own records via the optional `faqs` field above.
export const FAQS: FAQ[] = [
  { q: "How much does junk removal dubai cost?", a: "Pricing for junk removal dubai depends on volume, access, and item type. For cheap junk removal dubai with clear rates, send us a photo on WhatsApp for a quick quote." },
  { q: "Do you offer same day junk removal dubai?", a: "Yes. We provide same day junk removal dubai whenever crews are available, with fast junk pickup dubai for homes, villas, and apartments." },
  { q: "What types of junk collection dubai do you provide?", a: "We handle junk collection dubai for furniture removal dubai, appliance removal dubai, garden waste removal dubai, waste removal dubai, and house clearance dubai across Dubai." },
  { q: "Are you a licensed garbage removal service dubai?", a: "Yes, we are a professional garbage removal dubai team. We manage waste collection dubai and rubbish removal dubai responsibly and follow local disposal requirements." },
  { q: "Where can I find junk removal near me in Dubai?", a: "We serve all major areas. Whether you need a junk removal company dubai in Marina, Downtown, JVC, or Mirdif, our local crews are nearby." },
];

// ─── Phase 2: routing + internal-linking helpers ───────────────────────────
// Single source of truth for spoke URLs so routes, sitemap, breadcrumbs, and
// internal links never drift.
export const serviceUrl = (slug: string) => `/services/${slug}`;
export const areaUrl = (slug: string) => `/areas/${slug}`;

export const getService = (slug: string): Service | undefined =>
  SERVICES.find((s) => s.slug === slug);
export const getArea = (slug: string): Area | undefined =>
  AREAS.find((a) => a.slug === slug);

/** Other services for "related services" cross-linking (silo siblings). */
export const otherServices = (slug: string, count = 3): Service[] =>
  SERVICES.filter((s) => s.slug !== slug).slice(0, count);

/** Other areas for "nearby areas" cross-linking. */
export const otherAreas = (slug: string, count = 6): Area[] =>
  AREAS.filter((a) => a.slug !== slug).slice(0, count);
