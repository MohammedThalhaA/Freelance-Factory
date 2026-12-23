import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { PostCard, niceDate } from "@/components/cards";
import { Contents } from "@/components/contents";
import { Data } from "@/components/data";
import { Icon } from "@/components/icons";
import { PostPicture } from "@/components/post-picture";
import { posts, type Post } from "@/lib/posts";
import { pageMeta, postData, trail } from "@/lib/seo";
import { serviceByName } from "@/lib/services";
import { team } from "@/lib/site";
import { Heading } from "@/components/words";

/** Any other address shows the "not here" page */
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta(`/blog/${p.slug}`, p.seoTitle, p.description, {
    type: "article",
    publishedTime: p.date,
    images: [{ url: p.image, alt: p.imageAlt }],
  } as Metadata["openGraph"] & object);
}

/** Turns [words](link) into a link */
function rich(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    return m[2].startsWith("/") ? (
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>
    ) : (
      <a key={i} href={m[2]} target="_blank" rel="noopener">
        {m[1]}
      </a>
    );
  });
}

type Section = Post["sections"][number];

const idOf = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Part({ section: s, className }: { section: Section; className?: string }) {
  return (
    <section id={idOf(s.heading)} className={className} data-in="soft">
      <h2>{s.heading}</h2>
      {s.text?.map((t) => (
        <p key={t}>{rich(t)}</p>
      ))}
      {s.list && (
        <ul>
          {s.list.map((t) => (
            <li key={t}>{rich(t)}</li>
          ))}
        </ul>
      )}
      {s.after && <p>{rich(s.after)}</p>}
      {s.table && (
        <div className="table-wrap" tabIndex={0} role="region" aria-label={s.heading}>
          <table>
            <thead>
              <tr>
                {s.table.head.map((h, i) =>
                  h ? (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ) : (
                    <td key={i} />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) =>
                    i ? (
                      <td key={i}>{c}</td>
                    ) : (
                      <th key={i} scope="row">
                        {c}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const service = serviceByName(p.service);
  const maker = team.find((m) => m.service === p.service);
  const pair = p.sections.filter((s) => s.pair);

  return (
    <>
      <article>
        <header className="cover cover-top" data-text={p.text} style={{ "--wall": p.wall } as CSSProperties}>
          <PostPicture post={p} />
          <div className="cover-text">
            <p className="cover-way">
              <Link href="/blog">
                <Icon name="left" />
                All posts
              </Link>
              <span className="chip">{p.service}</span>
            </p>
            <Heading as="h1" now>
              {p.title}
            </Heading>
            <p className="cover-lead" data-in="soft" data-now="">
              {p.intro}
            </p>
            <p className="meta">
              <span>{p.author}</span>
              <time dateTime={p.date}>{niceDate(p.date)}</time>
              <span>{p.minutes} minute read</span>
            </p>
          </div>
        </header>

        <div className="story">
          <Contents items={p.sections.map((s) => ({ id: idOf(s.heading), label: s.heading }))} />
          <div className="prose">
            {p.sections.map((s) =>
              s !== pair[0] && s.pair ? null : s.pair ? (
                <div key={s.heading} className="versus">
                  {pair.map((x) => (
                    <Part key={x.heading} section={x} />
                  ))}
                </div>
              ) : (
                <Part key={s.heading} section={s} />
              ),
            )}
          </div>
          <aside className="helper" aria-labelledby="helper-title">
            <div>
              {maker && <Image src={maker.image} alt="" width={659} height={947} sizes="260px" />}
              <div className="helper-text">
                <h2 id="helper-title">Need help with {service.full.toLowerCase()}?</h2>
                <p>Tell us what you want to make. You get the full price before any work starts.</p>
                <Link href="/contact" className="btn">
                  Start a project
                  <Icon name="out" />
                </Link>
                <Link href={`/services/${service.slug}`} className="helper-more">
                  See the service
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="read-next">
        <div className="row">
          <Heading>
            Read <span className="hot">next</span>
          </Heading>
          <Link href="/blog" className="btn">
            View all posts
            <Icon name="out" />
          </Link>
        </div>
        <div className="next-posts">
          {posts
            .filter((x) => x !== p)
            .slice(0, 2)
            .map((x, i) => (
              <PostCard key={x.slug} post={x} i={i} />
            ))}
        </div>
      </section>
      <Data value={postData(p)} />
      <Data value={trail(["Blog", "/blog"], [p.title, `/blog/${p.slug}`])} />
    </>
  );
}
