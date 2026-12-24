import { firstContent, readList } from "./database.ts";

/** The people on the home page. They live in the database and are changed on the /admin page. */
export type Member = {
  slug: string;
  /** Empty while only the robot stands there */
  name: string;
  service: string;
  /** What they do, for example "Designs and builds your site" */
  text: string;
  /** Without a photo the robot of the service stands there */
  image?: string;
  /** Saved, but not shown on the site yet */
  hidden?: boolean;
};

/** A robot without a name leaves as soon as a person does the same service */
export async function getTeam() {
  const shown = (await readList("team")).filter((m) => !m.hidden);
  const team = shown.filter((m) => m.name || !shown.some((x) => x.name && x.service === m.service));
  // The menu leads to the team, so there is always somebody
  return team.length ? team : firstContent("team");
}
