import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Plain files, served by Cloudflare (no server). Old-address redirects and cache headers live in
  // public/_redirects and public/_headers, because next.config redirects/headers need a server.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1600, 2400],
    imageSizes: [96, 256],
  },
};

export default nextConfig;
