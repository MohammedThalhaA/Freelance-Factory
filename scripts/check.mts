/** Lists what is still missing before the website can go live. Run: npm run check */
import { site, team } from "../lib/site.ts";
import { work } from "../lib/work.ts";

const missing = [
  !site.url && "Domain (url). Google will not list the site without it.",
  !site.whatsapp && !site.email && "WhatsApp number or email. The contact form cannot send without one.",
  !site.city && "City. Helps people near you find the site on Google.",
  !site.instagram && "Instagram name.",
  team.some((m) => !m.name) && "Names of the team.",
  work.every((w) => w.sample) && "At least one real project. All of them are samples now.",
].filter(Boolean);

console.log(
  missing.length
    ? `\nBefore going live, add these (lib/site.ts and lib/work.ts):\n${missing.map((m) => `  - ${m}`).join("\n")}\n`
    : "\nAll details are filled in. Ready to go live.\n",
);
