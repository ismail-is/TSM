import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./src/data/redirects";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return LEGACY_REDIRECTS;
  },
};

export default nextConfig;
