import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./src/data/redirects";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim();
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : "standalone",
  ...(isGitHubPages
    ? {
        trailingSlash: true,
        ...(basePath ? { basePath } : {}),
      }
    : {}),
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
  images: isGitHubPages
    ? {
        unoptimized: true,
      }
    : {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 31536000,
      },
  ...(!isGitHubPages
    ? {
        async headers() {
          return [
            {
              source: "/images/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
            {
              source: "/:path*",
              headers: [
                {
                  key: "X-Content-Type-Options",
                  value: "nosniff",
                },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
              ],
            },
          ];
        },
        async redirects() {
          return LEGACY_REDIRECTS;
        },
      }
    : {}),
};

export default nextConfig;
