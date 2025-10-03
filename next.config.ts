// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Simple allow-list — least fussy and works across versions
    domains: ["images.unsplash.com", "picsum.photos", "res.cloudinary.com"],
  },
};

export default nextConfig;