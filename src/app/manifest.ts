import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Auto-served at /manifest.webmanifest and linked into <head> by Next's
// file-convention metadata — no explicit <link rel="manifest"> needed.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0B2A4A",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
