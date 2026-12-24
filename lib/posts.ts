import { readList } from "./database.ts";

/** Blog posts live in the database and are changed on the /admin page. */
export type Post = {
  slug: string;
  service: string;
  title: string;
  /** Title and description shown on Google */
  seoTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  /** The same picture drawn wide for computers, with room for the title on the left. Only our own 3D pictures have one. */
  wide?: string;
  /** Colour behind the title, and the text colour that is easy to read on it */
  wall: string;
  text: "ink" | "white";
  date: string;
  author: string;
  minutes: number;
  intro: string;
  sections: Section[];
  /** Saved, but not shown on the site yet */
  hidden?: boolean;
};

/**
 * In body an empty line starts a new paragraph, "- " makes a point, "| a | b |" makes a table row
 * and [words](link) makes a link.
 */
export type Section = {
  heading: string;
  /** Two sections in a row with this stand side by side */
  pair?: boolean;
  body: string;
};

export const getPosts = async () => (await readList("posts")).filter((p) => !p.hidden);
