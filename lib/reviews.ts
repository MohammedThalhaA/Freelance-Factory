import { readList } from "./database.ts";

/** What clients said. Lives in the database and is changed on the /admin page. Only real words from real clients. */
export type Review = {
  slug: string;
  name: string;
  /** Who they are, for example "Owner of a bakery in Madurai" */
  role?: string;
  service: string;
  quote: string;
  image?: string;
  /** Only shows how a card looks. Goes away when the first real one is added. */
  sample?: boolean;
  /** Saved, but not shown on the site yet */
  hidden?: boolean;
};

/** The real ones. While there are none, the samples, which are marked on the page. */
export async function getReviews() {
  const shown = (await readList("reviews")).filter((r) => !r.hidden);
  const real = shown.filter((r) => !r.sample);
  return real.length ? real : shown;
}
