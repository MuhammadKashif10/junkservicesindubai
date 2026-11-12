import type { NextConfig } from "next";

// Cloudflare R2 image delivery (see src/lib/imageCdn.ts). Only used to allow
// the CDN host for next/image if optimization is ever re-enabled — while
// `unoptimized` is true, remote src strings are emitted as-is.
const imageCdnUrl = process.env.NEXT_PUBLIC_IMAGE_CDN_URL?.trim();
const imageCdnHost = imageCdnUrl ? new URL(imageCdnUrl) : null;

const nextConfig: NextConfig = {
  // Phase 1: ESLint flat config still targets the old Vite/TanStack setup.
  // Skip lint during build to keep the pipeline green; lint config is a
  // separate Phase 3 cleanup item.
  eslint: { ignoreDuringBuilds: true },

  // Image optimization is disabled: next/image emits the source file as-is
  // instead of routing through /_next/image. `formats` is retained but inert
  // while `unoptimized` is true (no Accept-header negotiation happens).
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageCdnHost
      ? [
          {
            protocol: imageCdnHost.protocol.replace(":", "") as "http" | "https",
            hostname: imageCdnHost.hostname,
            ...(imageCdnHost.port ? { port: imageCdnHost.port } : {}),
            pathname: "/blog/**",
          },
        ]
      : [],
  },
};

export default nextConfig;
