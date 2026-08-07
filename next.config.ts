import type { NextConfig } from "next";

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
  },
};

export default nextConfig;
