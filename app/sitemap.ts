import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { baseUrl } from "@/lib/site";

/** The list of pages Google reads. New services and blog posts are added by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/work", "/blog", "/contact", ...services.map((s) => `/services/${s.slug}`)].map((path) => ({
      url: `${baseUrl}${path}`,
    })),
    ...posts.map((p) => ({ url: `${baseUrl}/blog/${p.slug}`, lastModified: p.date, images: [`${baseUrl}${p.image}`] })),
  ];
}
