import type { MetadataRoute } from "next";
import { baseUrl, readyForGoogle } from "@/lib/site";

/** Google stays out until the domain and a contact are filled in lib/site.ts */
export default function robots(): MetadataRoute.Robots {
  if (!readyForGoogle) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${baseUrl}/sitemap.xml` };
}
