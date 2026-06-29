import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { SITE, AREAS } from "@/lib/site";
import "@/styles.css";

// Self-hosted, preloaded, zero render-blocking fonts. next/font generates a
// size-adjusted fallback automatically, which keeps CLS near zero during swap.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const FAVICON =
  "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🚛</text></svg>";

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
  icons: { icon: FAVICON },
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

const ORGANIZATION_ID = `${SITE.url}/#organization`;

// Brand-level Organization entity, linked to the LocalBusiness via @id so
// crawlers and AI answer engines resolve the business as a single entity.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  sameAs: [
    "https://www.google.com/maps/dir//Junk+removal+service+dubai,+19th+St+-+Al+Safa+1+-+Al+Safa+-+Dubai+-+United+Arab+Emirates/@31.4310656,74.2490112,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3e5f69af4048796f:0xcd05e3c3fe4f820a!2m2!1d55.2407944!2d25.17363",
    "https://www.facebook.com/share/1JbSHknboq/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    contactType: "customer service",
    areaServed: "AE",
    availableLanguage: ["English"],
  },
};

// Enriched LocalBusiness entity rendered server-side so crawlers and AI
// answer engines receive it in the initial HTML.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#localbusiness`,
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: `${SITE.url}/og.jpg`,
  priceRange: "$$",
  description: SITE.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "19th St - Al Safa 1",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2048,
    longitude: 55.2708,
  },
  areaServed: AREAS.map((a) => ({
    "@type": "Place",
    name: a.name,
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
