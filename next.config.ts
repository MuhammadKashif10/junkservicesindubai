import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Phase 1: ESLint flat config still targets the old Vite/TanStack setup.
  // Skip lint during build to keep the pipeline green; lint config is a
  // separate Phase 3 cleanup item.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
