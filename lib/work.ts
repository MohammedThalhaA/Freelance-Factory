import { readList } from "./database.ts";

/** Projects live in the database and are changed on the /admin page. */
export type Work = {
  slug: string;
  service: string;
  name: string;
  what: string;
  line: string;
  text: string;
  points: string[];
  image: string;
  /** Made by us to show our style, not a client job */
  sample: boolean;
  /** The finished website or video, if people can open it */
  link?: string;
  /** Saved, but not shown on the site yet */
  hidden?: boolean;
};

export const getWork = async () => (await readList("work")).filter((w) => !w.hidden);
