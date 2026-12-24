import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { services } from "@/lib/services";
import { baseUrl } from "@/lib/site";

export const revalidate = 300;

/** The list of pages Google reads. New services and blog posts are added by themselves. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...["", "/work", "/blog", "/contact", ...services.map((s) => `/services/${s.slug}`)].map((path) => ({
      url: `${baseUrl}${path}`,
    })),
    ...(await getPosts()).map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: p.date,
      images: [`${baseUrl}${p.image}`],
    })),
  ];
}
