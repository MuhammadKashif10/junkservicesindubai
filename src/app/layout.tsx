import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { SITE, SERVICES, AREAS } from "@/lib/site";
import { IMAGE_CDN_URL } from "@/lib/imageCdn";
import { BUSINESS_ADDRESS, BUSINESS_COORDS, GOOGLE_MAPS_URL } from "@/lib/location";
import { GOOGLE_REVIEWS, GOOGLE_REVIEW_COUNT, GOOGLE_AVERAGE_RATING } from "@/lib/googleReviews";
import { ORGANIZATION_ID, LOCALBUSINESS_ID, serviceEntityId, websiteJsonLd } from "@/lib/schema";
import "@/styles.css";

// Self-hosted, preloaded, zero render-blocking fonts. next/font generates a
// size-adjusted fallback automatically, which keeps CLS near zero during swap.
// Fonts are self-hosted from src/fonts (latin subset, same files Google Fonts
// serves; SIL Open Font License) so production builds never depend on a
// network fetch to fonts.googleapis.com — a bad response there failed a
// Vercel build. Output is identical: next/font still emits hashed, preloaded
// files with size-adjusted fallbacks under the same CSS variables.
const inter = localFont({
  src: "../fonts/inter-latin-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: ["Arial"],
});

const poppins = localFont({
  src: [
    { path: "../fonts/poppins-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins-latin-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-latin-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins-latin-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Junk Removal Dubai – Same-Day Pickup`,
    template: `%s`,
  },
  description: SITE.tagline,
  keywords: [
    "junk removal dubai",
    "garbage removal dubai",
    "junk removal near me",
    "waste removal dubai",
    "junk collection dubai",
    "same day junk removal dubai",
    "junk pickup dubai",
    "furniture removal dubai",
    "appliance disposal dubai",
    "garden waste removal dubai",
    "house clearance dubai",
    "villa clearance dubai",
    "rubbish removal dubai",
    "waste collection dubai",
  ],
  authors: [{ name: SITE.name }],
  applicationName: SITE.name,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: SITE.url,
    title: `${SITE.name} | Junk Removal Dubai`,
    description: SITE.tagline,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Junk Removal Dubai`,
    description: SITE.tagline,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B2A4A",
  width: "device-width",
  initialScale: 1,
};

// Brand-level Organization entity, linked to the LocalBusiness via @id so
// crawlers and AI answer engines resolve the business as a single entity.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  logo: {
    "@type": "ImageObject",
    url: `${SITE.url}/icon-512.png`,
    width: 512,
    height: 512,
  },
  sameAs: [
    GOOGLE_MAPS_URL,
    "https://www.facebook.com/share/1JbSHknboq/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    contactType: "customer service",
    areaServed: "AE",
    availableLanguage: ["English"],
  },
  // Catalog of the 9 core services already declared as their own Service
  // entities (see serviceJsonLd) — referenced by @id, not redeclared, so the
  // Organization node exposes its offerings without duplicating them.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Junk Removal Services in Dubai",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": serviceEntityId(s.slug) },
    })),
  },
};

// Enriched LocalBusiness entity rendered server-side so crawlers and AI
// answer engines receive it in the initial HTML.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": LOCALBUSINESS_ID,
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: `${SITE.url}/og.jpg`,
  priceRange: "$$",
  description: SITE.tagline,
  address: {
    "@type": "PostalAddress",
    ...BUSINESS_ADDRESS,
  },
  geo: {
    "@type": "GeoCoordinates",
    ...BUSINESS_COORDS,
  },
  areaServed: AREAS.map((a) => ({
    "@type": "Place",
    name: a.name,
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: GOOGLE_AVERAGE_RATING,
    reviewCount: GOOGLE_REVIEW_COUNT,
    bestRating: 5,
  },
  review: GOOGLE_REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    reviewBody: r.text,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "22:00",
    },
  ],
  parentOrganization: { "@id": ORGANIZATION_ID },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Maps iframes are lazy; warm the DNS so the embed resolves faster. */}
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />
        <link rel="dns-prefetch" href="https://maps.gstatic.com" />
        {/* Blog images are served from Cloudflare R2 when enabled; open the
            connection early so the LCP featured image isn't delayed. */}
        {IMAGE_CDN_URL && <link rel="preconnect" href={IMAGE_CDN_URL} />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyCTA />
        </div>
      </body>
    </html>
  );
}
