import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  outputFileTracingIncludes: {
    "/admin": ["./fonts/**/*", "./public/*.png", "./public/icons/*.png"],
    "/api/**/*": ["./fonts/**/*", "./public/*.png", "./public/icons/*.png"],
  },
};

export default nextConfig;