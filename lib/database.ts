import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";
import type { Post } from "./posts.ts";
import type { Review } from "./reviews.ts";
import type { Member } from "./team.ts";
import type { Work } from "./work.ts";

/**
 * Projects, blog posts, testimonials, the team and their pictures live in a Postgres database.
 * Without DATABASE_URL the site shows the first content from the content folder, and nothing can be saved.
 */
export type Kind = "work" | "posts" | "reviews" | "team";
export const kinds: Kind[] = ["work", "posts", "reviews", "team"];
export const isKind = (k: unknown): k is Kind => kinds.includes(k as Kind);
export type Items = { work: Work; posts: Post; reviews: Review; team: Member };

const address = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const hasDatabase = () => Boolean(address());

/** Our tables have a room of their own in the database. Tests use another one. */
const room = process.env.DATABASE_SCHEMA || "site";
if (!/^[a-z_]+$/.test(room)) throw new Error("DATABASE_SCHEMA may only have small letters and _");
export const tables = { room, lists: `${room}.lists`, pictures: `${room}.pictures`, views: `${room}.views` };

let pool: Pool | undefined;
export function database() {
  if (!pool) {
    pool = new Pool({
      // The strict check of the certificate, which "require" also means in this driver
      connectionString: address().replace(/sslmode=(require|prefer|verify-ca)/, "sslmode=verify-full"),
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 15_000,
      query_timeout: 20_000,
    });
    // A sleeping connection that the database closes is not a problem, the next question opens a new one
    pool.on("error", (e) => console.error("Database connection closed:", e.message));
    attachDatabasePool(pool);
  }
  return pool;
}

/** Only for reading: asks a second time when the connection was lost */
async function ask<Row extends object>(question: string, values: unknown[]): Promise<Row[]> {
  try {
    return (await database().query<Row>(question, values)).rows;
  } catch (e) {
    // Problems the database itself reports have a five letter code, and asking again does not help
    if (/^[0-9A-Z]{5}$/.test((e as { code?: string }).code ?? "") && !isGone(e)) throw e;
    return (await database().query<Row>(question, values)).rows;
  }
}

/** The database closed or never answered */
export const isGone = (e: unknown) => {
  const { code = "", message = "" } = e as { code?: string; message?: string };
  return (
    /^(08|57P)/.test(code) ||
    /^E[A-Z]{4,}/.test(code) ||
    /timeout|terminated|connection (error|ended|closed)/i.test(message)
  );
};

export async function readList<K extends Kind>(kind: K): Promise<Items[K][]> {
  if (!hasDatabase()) return firstContent(kind);
  const [row] = await ask<{ items: Items[K][] }>(`select items from ${tables.lists} where kind = $1`, [kind]);
  if (!row) throw new Error("The database is empty. Run: npm run database");
  return row.items;
}

export async function readPicture(name: string) {
  if (!hasDatabase()) return;
  return (await ask<{ data: Buffer }>(`select data from ${tables.pictures} where name = $1`, [name]))[0]?.data;
}

/** What a new database starts with */
export const firstContent = async <K extends Kind>(kind: K): Promise<Items[K][]> =>
  JSON.parse(await readFile(join(process.cwd(), "content", `${kind}.json`), "utf8"));
