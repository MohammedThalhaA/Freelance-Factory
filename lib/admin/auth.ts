import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

/**
 * One password for the team, kept in ADMIN_PASSWORD and never in the code.
 * After login the browser holds a signed cookie. Changing the password logs everybody out.
 */
const COOKIE = "ff-admin";
const DAYS = 7;
export const SHORTEST = 12;

const password = () => process.env.ADMIN_PASSWORD ?? "";
export const isSetUp = () => password().length >= SHORTEST;

let made: { from: string; key: Buffer } | undefined;
function key() {
  if (made?.from !== password())
    made = { from: password(), key: scryptSync(password(), "freelance-factory-admin", 32) };
  return made.key;
}
const sign = (text: string) => createHmac("sha256", key()).update(text).digest("base64url");
const same = (a: string, b: string) => {
  const hash = (t: string) => createHash("sha256").update(t).digest();
  return timingSafeEqual(hash(a), hash(b));
};

export async function isLoggedIn() {
  if (!isSetUp()) return false;
  const [until, mark] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Boolean(until && mark) && same(mark, sign(until)) && Number(until) > Date.now();
}

/** Every admin page and every change starts with this */
export async function mustBeLoggedIn() {
  if (!(await isLoggedIn())) redirect("/admin/login");
}

/* Wrong tries are counted per visitor. The count is kept in memory, so a long password still matters most. */
const TRIES = 5;
const WAIT = 15 * 60_000;
const wrong = new Map<string, { count: number; until: number }>();

export async function logIn(given: string): Promise<string | undefined> {
  if (!isSetUp()) return "Login is not set up yet.";
  const now = Date.now();
  for (const [who, w] of wrong) if (w.until < now) wrong.delete(who);
  const who = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const before = wrong.get(who);
  if (before && before.count >= TRIES) return "Too many wrong tries. Wait 15 minutes and try again.";
  // Counted before the check, so many tries sent at once are counted too
  wrong.set(who, { count: (before?.count ?? 0) + 1, until: now + WAIT });
  if (!same(given, password())) {
    await new Promise((done) => setTimeout(done, 700));
    return "That password is not right.";
  }
  wrong.delete(who);
  const until = String(now + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${until}.${sign(until)}`, {
    httpOnly: true,
    secure: Boolean(process.env.VERCEL),
    sameSite: "strict",
    path: "/admin",
    maxAge: DAYS * 86_400,
  });
}

export async function logOut() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
