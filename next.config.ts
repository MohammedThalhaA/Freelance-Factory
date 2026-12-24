import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // After pictures change under the same name, change this number a little: browsers then load the new ones
  images: { formats: ["image/avif", "image/webp"], qualities: [77] },
  // Files the server reads while it runs
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  // Pictures are made smaller in the browser first. Vercel takes at most 4.5 MB.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  headers: async () => [
    {
      source: "/admin/:path*",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Referrer-Policy", value: "same-origin" },
        { key: "X-Content-Type-Options", value: "nosniff" },
      ],
    },
  ],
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
