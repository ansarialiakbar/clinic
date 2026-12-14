import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows SVG placeholders in /public/images while still optimizing real JPG/WebP photos
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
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
