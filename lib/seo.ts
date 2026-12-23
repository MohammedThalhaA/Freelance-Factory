import type { Metadata } from "next";
import { baseUrl, contacts, place, site } from "./site";
import { services } from "./services";
import type { Post } from "./posts";

/** Title, description, address and share picture for one page */
export function pageMeta(
  path: string,
  title: string,
  description: string,
  extra: Partial<Metadata["openGraph"]> = {},
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [shareImage],
      ...extra,
    } as Metadata["openGraph"],
    twitter: { card: "summary_large_image", title, description },
  };
}

const shareImage = {
  url: "/images/share.png",
  width: 1200,
  height: 630,
  alt: "Freelance Factory, your digital build team",
};

/* Facts about the business in the form Google reads (schema.org) */

const id = `${baseUrl}/#business`;

export const businessData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": id,
      name: site.name,
      url: baseUrl,
      logo: `${baseUrl}/brand/icon-512.png`,
      image: `${baseUrl}/images/share.png`,
      description: `Freelance website, app and software developers and video editors in ${place}.`,
      areaServed: place,
      knowsAbout: services.map((s) => s.full),
      ...(site.email && { email: site.email }),
      ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
      ...(site.instagram && { sameAs: [contacts[2].href] }),
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": id },
    },
  ],
};

export const trail = (...steps: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...steps].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${baseUrl}${path}`,
  })),
});

export const serviceData = (s: (typeof services)[number]) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.full,
  serviceType: s.full,
  description: s.description,
  url: `${baseUrl}/services/${s.slug}`,
  image: `${baseUrl}${s.image}`,
  areaServed: place,
  provider: { "@id": id },
});

export const postData = (p: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  image: `${baseUrl}${p.image}`,
  datePublished: p.date,
  dateModified: p.date,
  author: { "@type": p.author === site.name ? "Organization" : "Person", name: p.author },
  publisher: { "@id": id },
  mainEntityOfPage: `${baseUrl}/blog/${p.slug}`,
});
