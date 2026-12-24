import { database, hasDatabase, tables } from "./database.ts";
import { services } from "./services.ts";

/**
 * Counts how often each page was opened. Only numbers are kept: no names, no addresses, no cookies.
 * Every page has one row a day, and "*" is the whole site.
 */
const pages = new Set(["/", "/work", "/blog", "/contact", ...services.map((s) => `/services/${s.slug}`)]);
const today = "(now() at time zone 'Asia/Kolkata')::date";

export type View = {
  path: string;
  /** This browser opens this page for the first time */
  newToPage: boolean;
  /** This browser opens the site for the first time today */
  newToday: boolean;
};

export async function addView({ path, newToPage, newToday }: View) {
  const post = /^\/blog\/([a-z0-9-]{1,80})$/.exec(path)?.[1];
  if (!hasDatabase() || (!post && !pages.has(path))) return;
  // Only posts that are on the site count, so nobody can fill the table with addresses they made up
  await database().query(
    `insert into ${tables.views} as v (path, day, views, people)
     select n.path, ${today}, 1, n.people from (values ($1, $2::int), ('*', $3::int)) n (path, people)
     where $4::text is null or exists (
       select 1 from ${tables.lists}, jsonb_array_elements(items) p
       where kind = 'posts' and p->>'slug' = $4 and p->>'hidden' is null)
     on conflict (path, day) do update set views = v.views + 1, people = v.people + excluded.people`,
    [path, Number(newToPage), Number(newToday), post ?? null],
  );
}

/** Visitors of the whole site. Somebody who comes back on another day counts again. */
export async function readVisitors() {
  if (!hasDatabase()) return;
  const { rows } = await database().query<{ today: number; week: number; month: number; all: number; since?: string }>(
    `select coalesce(sum(people) filter (where day = ${today}), 0)::int as today,
       coalesce(sum(people) filter (where day > ${today} - 7), 0)::int as week,
       coalesce(sum(people) filter (where day > ${today} - 30), 0)::int as month,
       coalesce(sum(people), 0)::int as "all",
       min(day)::text as since
     from ${tables.views} where path = '*'`,
  );
  return rows[0];
}

/** For each post: how many people opened it, and how often it was opened */
export async function readPostViews() {
  if (!hasDatabase()) return new Map<string, { people: number; views: number }>();
  const { rows } = await database().query<{ path: string; people: number; views: number }>(
    `select path, sum(people)::int as people, sum(views)::int as views
     from ${tables.views} where path like '/blog/%' group by path`,
  );
  return new Map(rows.map(({ path, ...counts }) => [path.slice("/blog/".length), counts]));
}
