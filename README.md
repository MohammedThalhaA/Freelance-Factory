# Freelance Factory website

Built with Next.js, React, Tailwind CSS and Three.js.

## Start it on this computer

1. `npm install` (only the first time)
2. `npm run dev` and open http://localhost:3000
3. `npm run check` lists what is still missing before going live

## Where to change things

| What | File |
| --- | --- |
| WhatsApp, email, Instagram, domain, city | `lib/site.ts` |
| Services, their text and questions | `lib/services.ts` |
| Projects in the portfolio | `/admin` on the site |
| Client testimonials | `/admin` on the site |
| Team | `/admin` on the site. A robot without a name leaves when a person with the same service is added. |
| Blog posts | `/admin` on the site |
| Pictures | `public/images` |
| Colours, and the size of everything (`font-size: 80%`) | top of `app/globals.css` |
| Animations, buttons and 3D cards | `app/effects.css` |

## The admin page

Open `/admin` to add, change, hide, move and delete projects, blog posts, testimonials and people of the team. The sample testimonials go away when the first real one is added. The names of its settings are in `.env.example`.

Everything is kept in the Postgres database that `DATABASE_URL` points to. Every build makes the tables if they are missing and fills a new database with the first content from the `content` folder. After that the `content` folder is not used.

- On your computer: put `ADMIN_PASSWORD` and `DATABASE_URL` in `.env.local`.
- On Vercel: connect the database to the project, add `ADMIN_PASSWORD`, and deploy again.
- Your computer and the live site use the same database. What you change on your computer shows on the live site within about 5 minutes.

### Visitors

The admin page shows how many people visit the site, and how often each post was opened. Only the live site counts. Robots, and browsers in which somebody opened `/admin`, are left out. Only numbers are kept (`lib/views.ts`), nothing about the person.

## Google

Titles, descriptions, the sitemap (`/sitemap.xml`) and business facts are made from the files above.
Google is kept out until `url` and a WhatsApp number or email are filled in `lib/site.ts`.
After going live, add the site to Google Search Console and submit the sitemap.
