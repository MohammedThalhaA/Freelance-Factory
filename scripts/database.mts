/** Makes the tables and puts the first content in, if they are not there yet. Runs before every build. Changes nothing that exists. */
import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { database, firstContent, hasDatabase, kinds, tables } = await import("../lib/database.ts");

if (!hasDatabase()) {
  console.log("No DATABASE_URL: the site shows the first content, and /admin cannot save.");
} else {
  const c = await database().connect();
  try {
    await c.query("begin");
    // Two builds at the same moment wait for each other
    await c.query("select pg_advisory_xact_lock(hashtext($1))", [`freelance-factory ${tables.room}`]);
    await c.query(`create schema if not exists ${tables.room}`);
    await c.query(`create table if not exists ${tables.lists} (
      kind text primary key, items jsonb not null, changed timestamptz not null default now())`);
    await c.query(`create table if not exists ${tables.pictures} (
      name text primary key, data bytea not null, added timestamptz not null default now())`);
    await c.query(`create table if not exists ${tables.views} (
      path text not null, day date not null, views int not null default 0, people int not null default 0,
      primary key (path, day))`);
    for (const kind of kinds) {
      const { rowCount } = await c.query(
        `insert into ${tables.lists} (kind, items) values ($1, $2) on conflict (kind) do nothing`,
        [kind, JSON.stringify(await firstContent(kind))],
      );
      if (rowCount) console.log(`Database: put the first ${kind} in.`);
    }
    await c.query("commit");
    console.log("Database: ready.");
  } finally {
    c.release();
    await database().end();
  }
}
