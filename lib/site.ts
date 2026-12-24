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
  city: "Chennai",
  /** Country code first, only digits, for example "919876543210" */
  whatsapp: "916381265681",
  email: "freelancefactory12@gmail.com",
  /** Your Instagram name without the @ */
  instagram: "freelance_.factory",
};

export const place = site.city || "India";
/** Without a domain, Vercel tells the address of the live site. Share pictures need it. */
const onVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const baseUrl = (site.url || (onVercel ? `https://${onVercel}` : "http://localhost:3000")).replace(/\/$/, "");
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
