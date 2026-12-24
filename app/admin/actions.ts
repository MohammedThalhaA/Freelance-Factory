"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { logIn, logOut, mustBeLoggedIn } from "@/lib/admin/auth";
import { Trouble, change, type Pictures } from "@/lib/admin/store";
import { walls } from "@/lib/admin/walls";
import { firstContent, isKind, type Items, type Kind } from "@/lib/database";
import type { Post } from "@/lib/posts";
import type { Review } from "@/lib/reviews";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import type { Member } from "@/lib/team";
import type { Work } from "@/lib/work";

export type Result = { error?: string };

export async function enter(_: Result, form: FormData): Promise<Result> {
  const error = await logIn(String(form.get("password") ?? "").slice(0, 500));
  if (error) return { error };
  redirect("/admin");
}

export async function leave() {
  await logOut();
  redirect("/admin/login");
}

/* Everything from the browser is checked again here */

type Item = Items[Kind];

function words(form: FormData, field: string, label: string, max: number, needed = true) {
  const text = String(form.get(field) ?? "")
    .replace(/\r\n/g, "\n")
    .trim();
  if (needed && !text) throw new Trouble(`Fill in “${label}”.`);
  if (text.length > max) throw new Trouble(`“${label}” is too long. Use at most ${max} letters.`);
  return text;
}

const address = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-|-$/g, "");

async function newPicture(form: FormData, slug: string) {
  const file = form.get("picture");
  if (!(file instanceof File) || !file.size) return;
  if (file.size > 3_500_000) throw new Trouble("This picture is too big. Choose a smaller one.");
  const data = Buffer.from(await file.arrayBuffer());
  // Told by the first bytes, not by the name
  const type =
    data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP"
      ? "webp"
      : data.toString("hex", 0, 3) === "ffd8ff"
        ? "jpg"
        : data.toString("hex", 0, 8) === "89504e470d0a1a0a"
          ? "png"
          : undefined;
  if (!type) throw new Trouble("This file is not a JPG, PNG or WebP picture.");
  return { path: `/uploads/${slug.slice(0, 40).replace(/-$/, "")}-${randomBytes(4).toString("hex")}.${type}`, data };
}

function readWork(form: FormData, slug: string, old?: Work): Work {
  const link = words(form, "link", "Link", 500, false);
  if (link && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(link)) throw new Trouble("The link must start with https://");
  const points = words(form, "points", "Points", 1200)
    .split("\n")
    .map((p) => p.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
  return {
    slug,
    service: words(form, "service", "Service", 60),
    name: words(form, "name", "Name", 60),
    what: words(form, "what", "What it is", 90),
    line: words(form, "line", "One line", 160),
    text: words(form, "text", "About the project", 700),
    points,
    image: old?.image ?? "",
    sample: form.get("sample") === "on",
    ...(link && { link }),
    ...(form.get("hidden") === "on" && { hidden: true }),
  };
}

function readPost(form: FormData, slug: string, old: Post | undefined, fresh: boolean): Post {
  const title = words(form, "title", "Title", 120);
  const intro = words(form, "intro", "First lines", 600);
  const date = words(form, "date", "Date", 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) throw new Trouble("Choose a date.");
  let given: unknown;
  try {
    given = JSON.parse(String(form.get("sections")));
  } catch {}
  if (!Array.isArray(given) || !given.length) throw new Trouble("Add at least one part to the post.");
  if (given.length > 40) throw new Trouble("A post can have at most 40 parts.");
  const sections = given.map((s, i) => {
    const heading = String(s?.heading ?? "").trim();
    const body = String(s?.body ?? "")
      .replace(/\r\n/g, "\n")
      .trim();
    if (!heading || !body) throw new Trouble(`Part ${i + 1} needs a heading and some text.`);
    if (heading.length > 160 || body.length > 20_000) throw new Trouble(`Part ${i + 1} is too long.`);
    return { heading, ...(s.pair === true && { pair: true }), body };
  });
  const count = [intro, ...sections.map((s) => s.body)].join(" ").split(/\s+/).length;
  const wide = fresh ? undefined : old?.wide;
  const colour = walls.find((w) => w.wall === form.get("wall")) ?? walls[0];
  const short = intro.length > 155 ? `${intro.slice(0, 152).replace(/\s+\S*$/, "")}...` : intro;
  return {
    slug,
    service: words(form, "service", "Service", 60),
    title,
    seoTitle: words(form, "seoTitle", "Title on Google", 120, false) || title,
    description: words(form, "description", "Text on Google", 300, false) || short,
    image: old?.image ?? "",
    imageAlt: words(form, "imageAlt", "What the picture shows", 200, false) || title,
    ...(wide && { wide }),
    // Our own wide pictures have their colour painted in, so it stays
    wall: wide ? old!.wall : colour.wall,
    text: wide ? old!.text : colour.text,
    date,
    author: words(form, "author", "Written by", 60, false) || site.name,
    minutes: Math.max(1, Math.round(count / 200)),
    intro,
    sections,
    ...(form.get("hidden") === "on" && { hidden: true }),
  };
}

function readReview(form: FormData, slug: string, old?: Review): Review {
  const role = words(form, "role", "Who they are", 90, false);
  const image = form.get("nophoto") === "on" ? undefined : old?.image;
  return {
    slug,
    name: words(form, "name", "Name", 60),
    ...(role && { role }),
    service: words(form, "service", "Service", 60),
    quote: words(form, "quote", "What the client said", 400),
    ...(image && { image }),
    ...(form.get("hidden") === "on" && { hidden: true }),
  };
}

function readMember(form: FormData, slug: string, old?: Member): Member {
  const image = form.get("nophoto") === "on" ? undefined : old?.image;
  return {
    slug,
    name: words(form, "name", "Name", 60),
    service: words(form, "service", "Service", 60),
    text: words(form, "text", "What they do", 90),
    ...(image && { image }),
    ...(form.get("hidden") === "on" && { hidden: true }),
  };
}

const isUpload = (path?: string): path is string => Boolean(path?.startsWith("/uploads/"));

function showChanges() {
  revalidatePath("/admin", "layout");
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}

async function answer(work: () => Promise<void>): Promise<Result> {
  try {
    await work();
    showChanges();
    return {};
  } catch (e) {
    if (e instanceof Trouble) return { error: e.message };
    console.error(e);
    return { error: "Something went wrong and nothing was saved. Try again." };
  }
}

/** Adds an item when `was` is empty, or changes the one with that address */
export async function save(kind: Kind, was: string, form: FormData): Promise<Result> {
  await mustBeLoggedIn();
  return answer(async () => {
    if (!isKind(kind)) throw new Trouble("Unknown list.");
    if (!services.some((s) => s.name === form.get("service"))) throw new Trouble("Choose a service.");
    // Testimonials and people have no page of their own, so their address only has to be different from the others
    const noPage = kind === "reviews" || kind === "team";
    const slug = noPage
      ? was || `${address(String(form.get("name") ?? "")) || kind}-${randomBytes(3).toString("hex")}`
      : address(String(form.get("slug") || form.get(kind === "work" ? "name" : "title") || ""));
    if (!slug) throw new Trouble("Write the page address in English letters.");
    const picture = await newPicture(form, slug);
    await change(kind, (all) => {
      const list = all as Item[];
      const at = list.findIndex((x) => x.slug === was);
      if (was && at < 0) throw new Trouble("This was deleted by somebody else.");
      if (list.some((x, i) => x.slug === slug && i !== at))
        throw new Trouble("Another one already has this page address. Change it a little.");
      const old = was ? list[at] : undefined;
      if (!noPage && !picture && !old?.image) throw new Trouble("Choose a picture.");
      const item =
        kind === "work"
          ? readWork(form, slug, old as Work)
          : kind === "posts"
            ? readPost(form, slug, old as Post, Boolean(picture))
            : kind === "reviews"
              ? readReview(form, slug, old as Review)
              : readMember(form, slug, old as Member);
      const pictures: Pictures = {};
      if (picture) {
        item.image = picture.path;
        pictures[picture.path] = picture.data;
      }
      if (isUpload(old?.image) && old.image !== item.image) pictures[old.image] = null;
      const next = old ? list.with(at, item) : [item, ...list];
      // The first real testimonial takes the place of the samples
      const samplesGo = kind === "reviews" && !item.hidden;
      return {
        list: (samplesGo ? next.filter((x) => !("sample" in x && x.sample)) : next) as Items[typeof kind][],
        pictures,
        // With a new address the post keeps its views
        views: kind === "posts" && old && was !== slug ? { from: `/blog/${was}`, to: `/blog/${slug}` } : undefined,
      };
    });
  });
}

export async function remove(kind: Kind, slug: string): Promise<Result> {
  await mustBeLoggedIn();
  return answer(async () => {
    if (!isKind(kind)) throw new Trouble("Unknown list.");
    const samples = kind === "reviews" ? (await firstContent(kind)).filter((r) => r.sample) : [];
    await change(kind, (all) => {
      const list = all as Item[];
      const old = list.find((x) => x.slug === slug);
      if (!old) throw new Trouble("This is already deleted.");
      const left = list.filter((x) => x !== old);
      // Without the last real testimonial the samples come back. Deleting the samples themselves removes them for good.
      const samplesBack = kind === "reviews" && !left.length && !("sample" in old && old.sample);
      return {
        list: (samplesBack ? samples : left) as Items[typeof kind][],
        pictures: isUpload(old.image) ? { [old.image]: null } : {},
        views: kind === "posts" ? { from: `/blog/${slug}` } : undefined,
      };
    });
  });
}

/** Moves an item one place up (-1) or down (1) */
export async function move(kind: Kind, slug: string, by: number): Promise<Result> {
  await mustBeLoggedIn();
  return answer(async () => {
    if (!isKind(kind) || (by !== 1 && by !== -1)) throw new Trouble("Unknown list.");
    await change(kind, (all) => {
      const list = [...all] as Item[];
      const at = list.findIndex((x) => x.slug === slug);
      const to = at + by;
      if (at < 0 || to < 0 || to >= list.length) throw new Trouble("It cannot move further.");
      [list[at], list[to]] = [list[to], list[at]];
      return { list: list as Items[typeof kind][] };
    });
  });
}
