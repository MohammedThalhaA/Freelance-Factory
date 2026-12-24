import { addView } from "@/lib/views";

// Cubot is a phone, not a robot
const robots = /(?<!cu)bot|crawl|spider|preview|headless|lighthouse/i;

/** A page tells here that somebody opened it. Only the live site counts, not a copy on a computer or a test version. */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  if (process.env.VERCEL_ENV !== "production") return done;
  // Only our own pages may tell
  if (request.headers.get("origin")?.replace(/^https?:\/\//, "") !== request.headers.get("host")) return done;
  if (robots.test(request.headers.get("user-agent") || "bot")) return done;
  try {
    const { path, newToPage, newToday } = JSON.parse((await request.text()).slice(0, 300));
    if (typeof path === "string") await addView({ path, newToPage: newToPage === true, newToday: newToday === true });
    return done;
  } catch (e) {
    console.error("A view was not counted:", e instanceof Error ? e.message : e);
    return new Response(null, { status: 503 });
  }
}
