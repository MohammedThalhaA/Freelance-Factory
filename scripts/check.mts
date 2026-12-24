/** Lists what is still missing before the website can go live. Run: npm run check */
import { existsSync } from "node:fs";
import { site } from "../lib/site.ts";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { database, hasDatabase } = await import("../lib/database.ts");
const { getReviews } = await import("../lib/reviews.ts");
const { getTeam } = await import("../lib/team.ts");
const { getWork } = await import("../lib/work.ts");

const [work, reviews, team] = await Promise.all([getWork(), getReviews(), getTeam()]);
if (hasDatabase()) await database().end();
const missing = [
  !site.url && "Domain (url). Google will not list the site without it.",
  !site.whatsapp && !site.email && "WhatsApp number or email. The contact form cannot send without one.",
  !site.city && "City. Helps people near you find the site on Google.",
  !site.instagram && "Instagram name.",
  team.some((m) => !m.name) && "People for the team. Some cards still show a robot without a name.",
  reviews.every((r) => r.sample) && "At least one real testimonial. The ones on the home page are samples.",
  work.every((w) => w.sample) && "At least one real project. All of them are samples now.",
].filter(Boolean);

console.log(
  missing.length
    ? `\nBefore going live, add these (lib/site.ts, and projects, testimonials and the team on the /admin page):\n${missing.map((m) => `  - ${m}`).join("\n")}\n`
    : "\nAll details are filled in. Ready to go live.\n",
);
