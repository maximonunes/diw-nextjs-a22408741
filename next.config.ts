import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: false,
  // imagens dos produtos vêm da API da DEISI Shop
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "deisishop.pw.deisi.ulusofona.pt",
        pathname: "/media/**",
      },
    ],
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
