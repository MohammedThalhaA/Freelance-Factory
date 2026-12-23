import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Factory",
    description: "Freelance website, app and software developers and video editors.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0d0f16",
    icons: [192, 512].map((n) => ({ src: `/brand/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })),
  };
}
