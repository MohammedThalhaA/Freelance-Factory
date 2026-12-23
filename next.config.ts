import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // After pictures change under the same name, change this number a little: browsers then load the new ones
  images: { formats: ["image/avif", "image/webp"], qualities: [77] },
  redirects: async () => [{ source: "/services", destination: "/#services", permanent: false }],
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
