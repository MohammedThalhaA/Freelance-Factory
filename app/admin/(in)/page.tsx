import Link from "next/link";
import type { CSSProperties } from "react";
import { Notch, PageHead, niceDate } from "@/components/cards";
import { Icon } from "@/components/icons";
import { mustBeLoggedIn } from "@/lib/admin/auth";
import { readList, type Kind } from "@/lib/database";
import { Face, QuoteMark } from "@/components/testimonials";
import { CardButtons } from "./card-buttons";

const saved: Record<string, string> = { saved: "Saved.", deleted: "Deleted." };
const sizes = "(min-width: 1200px) 33vw, (min-width: 800px) 50vw, 100vw";

const text = {
  work: {
    title: "projects",
    lead: "Add your new work, or choose a project to change it.",
    add: "Add a project",
    needs: "A name, a picture and a few points.",
  },
  posts: {
    title: "blog posts",
    lead: "Write a new post, or choose one to change it.",
    add: "Write a post",
    needs: "A title, a picture and your text.",
  },
  reviews: {
    title: "testimonials",
    lead: "What your clients say, for the home page. The samples go away when you add the first real one.",
    add: "Add a testimonial",
    needs: "The client’s own words and name.",
  },
};

type Card = {
  slug: string;
  title: string;
  about?: string;
  service: string;
  page: string;
  image?: string;
  quote?: string;
  sample?: boolean;
  hidden?: boolean;
};

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  await mustBeLoggedIn();
  const { show, done } = await searchParams;
  const kind: Kind = show === "posts" || show === "reviews" ? show : "work";
  const [work, posts, reviews] = await Promise.all([readList("work"), readList("posts"), readList("reviews")]);
  const cards: Card[] = {
    work: () => work.map((w) => ({ ...w, title: w.name, about: w.what, page: `/work#${w.slug}` })),
    posts: () => posts.map((p) => ({ ...p, about: niceDate(p.date), page: `/blog/${p.slug}` })),
    reviews: () => reviews.map((r) => ({ ...r, title: r.name, about: r.role, page: "/#clients" })),
  }[kind]();
  const note = saved[String(done)];
  const lists = [
    { of: "work", href: "/admin", label: "Projects", count: work.length },
    { of: "posts", href: "/admin?show=posts", label: "Blogs", count: posts.length },
    { of: "reviews", href: "/admin?show=reviews", label: "Testimonials", count: reviews.length },
  ];

  return (
    <div key={kind}>
      <PageHead lead={text[kind].lead}>
        Your <span className="hot">{text[kind].title}</span>
      </PageHead>
      <nav aria-label="Lists" className="mt-7 flex flex-wrap justify-center gap-2 px-5 tab:gap-3" data-in="soft">
        {lists.map((l) => (
          <Link key={l.of} href={l.href} className="pick" aria-current={l.of === kind ? "page" : undefined}>
            {l.label} <b>{l.count}</b>
          </Link>
        ))}
      </nav>
      {note && (
        <p role="status" className="admin-ok">
          <Icon name="check" />
          {note} The site shows it now.
        </p>
      )}

      <section className="dark shelf" aria-label={`Your ${text[kind].title}`}>
        <article className="maker lit add-card" data-in="card">
          <Link href={`/admin/edit?kind=${kind}`} className="block rounded-[2rem]">
            <Notch src="/images/robot-peace.webp" alt="" sizes="400px" icon="plus" early />
            <h2>{text[kind].add}</h2>
            <p>{text[kind].needs}</p>
          </Link>
        </article>
        {cards.map((c, i) => (
          <article
            key={c.slug}
            className="post"
            data-in="card"
            data-hidden={c.hidden || undefined}
            style={{ "--i": (i + 1) % 3 } as CSSProperties}
          >
            <Link href={`/admin/edit?kind=${kind}&slug=${c.slug}`} className="block rounded-[2rem]">
              {c.quote ? (
                <span className="quote-card" data-tilt>
                  <QuoteMark />
                  <span>{c.quote}</span>
                  <Face name={c.title} image={c.image} />
                </span>
              ) : (
                <Notch src={c.image!} alt="" sizes={sizes} tilt early={i < 2} />
              )}
              <span className="chips">
                <span className="chip">{c.service}</span>
                {c.sample && <span className="chip !bg-peach !text-ink">Sample</span>}
                {c.hidden && <span className="chip !bg-white !text-ink">Not on the site</span>}
              </span>
              <h2>
                <span className="sr-only">Edit </span>
                {c.title}
              </h2>
            </Link>
            {c.about && (
              <p className="meta">
                <span>{c.about}</span>
              </p>
            )}
            <CardButtons
              kind={kind}
              slug={c.slug}
              title={c.title}
              page={c.hidden ? undefined : c.page}
              first={i === 0}
              last={i === cards.length - 1}
            />
          </article>
        ))}
      </section>
    </div>
  );
}
