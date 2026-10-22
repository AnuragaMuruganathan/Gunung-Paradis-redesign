import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: adding AVIF doubles every cached variant on Vercel for a small byte saving.
    formats: ["image/webp"],
    // Source photos are at most 1600–2000 px wide, so 2048/3840 variants only re-serve the original.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256, 384],
    qualities: [75],
    // Static imports are content-hashed, so optimised copies can be cached for a month.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
