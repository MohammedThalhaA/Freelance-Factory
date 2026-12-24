import { readPicture } from "@/lib/database";

/** Pictures added on the /admin page. Each has its own name, so browsers may keep them for good. */
export const dynamic = "force-static";
export const generateStaticParams = () => [];

const types: Record<string, string> = { webp: "image/webp", jpg: "image/jpeg", png: "image/png" };
const good = /^[a-z0-9-]+\.(webp|jpg|png)$/;

export async function GET(_: Request, { params }: RouteContext<"/uploads/[name]">) {
  const { name } = await params;
  const type = types[good.exec(name)?.[1] ?? ""];
  const data = type && (await readPicture(name));
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable" },
  });
}
