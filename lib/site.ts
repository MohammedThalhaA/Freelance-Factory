/**
 * YOUR DETAILS
 * Fill this in before the website goes live. Everything else on the site reads from here.
 * Until the domain and one contact are added, Google is told not to list the site.
 */
export const site = {
  name: "Freelance Factory",
  /** Your domain, for example "https://freelancefactory.in" */
  url: "",
  /** Your city, for example "Chennai". It goes into page titles for local Google search. */
  city: "",
  /** Country code first, only digits, for example "919876543210" */
  whatsapp: "",
  email: "",
  /** Your Instagram name without the @ */
  instagram: "",
};

export const team = [
  { service: "Website", name: "", text: "Designs and builds your site", image: "/images/maker-website.webp" },
  { service: "App", name: "", text: "Makes your Android and iPhone app", image: "/images/maker-app.webp" },
  { service: "Software", name: "", text: "Writes the tools your shop runs on", image: "/images/maker-software.webp" },
  { service: "Video editing", name: "", text: "Cuts your reels, ads and videos", image: "/images/maker-video.webp" },
];

export const place = site.city || "India";
export const baseUrl = (site.url || "http://localhost:3000").replace(/\/$/, "");
export const readyForGoogle = Boolean(site.url && (site.whatsapp || site.email));

export const contacts = [
  {
    label: site.whatsapp ? "WhatsApp" : "Your WhatsApp number",
    href: site.whatsapp ? `https://wa.me/${site.whatsapp}` : "/contact",
  },
  { label: site.email || "Your email address", href: site.email ? `mailto:${site.email}` : "/contact" },
  {
    label: site.instagram ? `@${site.instagram}` : "Your Instagram page",
    href: site.instagram ? `https://www.instagram.com/${site.instagram}` : "/contact",
  },
];
