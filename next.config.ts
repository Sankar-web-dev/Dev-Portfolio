import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Custom domain sankar-dev.me serves at the root — no basePath.
  // If the domain is removed, set this to "/Dev-Portfolio" (and BASE_PATH
  // in src/lib/base-path.ts) so assets resolve under the project path.
  basePath: "",
  assetPrefix: "",
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
  },
  trailingSlash: true,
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
