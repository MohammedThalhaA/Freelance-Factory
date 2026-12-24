import type { PoolClient } from "pg";
import { database, hasDatabase, isGone, tables, type Items, type Kind } from "../database";

/** Saves what is changed on the /admin page into the database */

/** A picture to add, or null to remove one */
export type Pictures = Record<string, Buffer | null>;
type Edited<K extends Kind> = {
  list: Items[K][];
  pictures?: Pictures;
  /** A page whose views get a new address, or are forgotten when `to` is missing */
  views?: { from: string; to?: string };
};

/** A problem to show to the person as it is */
export class Trouble extends Error {}

const nameOf = (path: string) => path.split("/").pop();

/**
 * Reads the newest list, lets `edit` change it, and saves list and pictures together: all of it or nothing.
 * Two people who save at the same moment wait for each other, so no change is lost.
 */
export async function change<K extends Kind>(kind: K, edit: (list: Items[K][]) => Edited<K>) {
  if (!hasDatabase()) throw new Trouble("Saving is not set up yet. DATABASE_URL is missing.");
  let c: PoolClient | undefined;
  let finishing = false;
  let lost: Error | undefined;
  try {
    c = await database().connect();
    await c.query("begin");
    const { rows } = await c.query<{ items: Items[K][] }>(
      `select items from ${tables.lists} where kind = $1 for update`,
      [kind],
    );
    if (!rows[0]) throw new Error("The database is empty. Run: npm run database");
    const { list, pictures = {}, views } = edit(rows[0].items);
    for (const [path, data] of Object.entries(pictures))
      if (data) await c.query(`insert into ${tables.pictures} (name, data) values ($1, $2)`, [nameOf(path), data]);
      else await c.query(`delete from ${tables.pictures} where name = $1`, [nameOf(path)]);
    await c.query(`update ${tables.lists} set items = $2, changed = now() where kind = $1`, [
      kind,
      JSON.stringify(list),
    ]);
    if (views?.to) await c.query(`update ${tables.views} set path = $2 where path = $1`, [views.from, views.to]);
    else if (views) await c.query(`delete from ${tables.views} where path = $1`, [views.from]);
    finishing = true;
    await c.query("commit");
  } catch (e) {
    if (isGone(e)) lost = e as Error;
    else await c?.query("rollback").catch((x: Error) => (lost = x));
    if (!lost || e instanceof Trouble) throw e;
    console.error(e);
    throw new Trouble(
      finishing
        ? "The connection broke while saving. Open the list again to see if it was saved."
        : "The database did not answer. Nothing was saved. Try again in a minute.",
    );
  } finally {
    // A broken connection is thrown away
    c?.release(lost);
  }
}
