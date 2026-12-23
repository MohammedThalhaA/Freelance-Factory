# Freelance Factory website

Built with Next.js, React, Tailwind CSS and Three.js.

## Start it on this computer

1. `npm install` (only the first time)
2. `npm run dev` and open http://localhost:3000
3. `npm run check` lists what is still missing before going live

## Where to change things

| What | File |
| --- | --- |
| WhatsApp, email, Instagram, domain, city, team names | `lib/site.ts` |
| Services, their text and questions | `lib/services.ts` |
| Projects in the portfolio | `lib/work.ts` |
| Blog posts | `lib/posts.ts` |
| Pictures | `public/images` |
| Colours, and the size of everything (`font-size: 80%`) | top of `app/globals.css` |
| Animations, buttons and 3D cards | `app/effects.css` |

## Google

Titles, descriptions, the sitemap (`/sitemap.xml`) and business facts are made from the files above.
Google is kept out until `url` and a WhatsApp number or email are filled in `lib/site.ts`.
After going live, add the site to Google Search Console and submit the sitemap.
