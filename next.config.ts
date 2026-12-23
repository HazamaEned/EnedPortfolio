import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so Cloudflare serves the built files in out/ directly.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
