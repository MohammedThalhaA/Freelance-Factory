import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { PostCard, niceDate } from "@/components/cards";
import { Contents } from "@/components/contents";
import { Data } from "@/components/data";
import { Icon } from "@/components/icons";
import { PostPicture } from "@/components/post-picture";
import { Body } from "@/components/rich";
import { getPosts, type Section } from "@/lib/posts";
import { pageMeta, postData, trail } from "@/lib/seo";
import { serviceByName } from "@/lib/services";
import { team } from "@/lib/site";
import { Heading } from "@/components/words";

export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta(`/blog/${p.slug}`, p.seoTitle, p.description, {
    type: "article",
    publishedTime: p.date,
    images: [{ url: p.image, alt: p.imageAlt }],
  } as Metadata["openGraph"] & object);
}

/** A name for each heading that links can point to. Works for headings in Tamil too. */
const withIds = (sections: Section[]) => {
  const used = new Set<string>();
  return sections.map((s, i) => {
    let id = s.heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!id || used.has(id)) id = `part-${i + 1}`;
    used.add(id);
    return { ...s, id };
  });
};

function Part({ section: s }: { section: Section & { id: string } }) {
  return (
    <section id={s.id} data-in="soft">
      <h2>{s.heading}</h2>
      <Body text={s.body} label={s.heading} />
    </section>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const service = serviceByName(p.service);
  const maker = team.find((m) => m.service === p.service);
  const sections = withIds(p.sections);
  const rows: (typeof sections)[] = [];
  for (const s of sections) {
    const last = rows.at(-1);
    if (s.pair && last?.length === 1 && last[0].pair) last.push(s);
    else rows.push([s]);
  }

  return (
    <>
      <article>
        <header
          className="cover cover-top"
          data-plain={!p.wide || undefined}
          data-text={p.text}
          style={{ "--wall": p.wall } as CSSProperties}
        >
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
          <Contents items={sections.map((s) => ({ id: s.id, label: s.heading }))} />
          <div className="prose">
            {rows.map((row) =>
              row.length > 1 ? (
                <div key={row[0].id} className="versus">
                  {row.map((s) => (
                    <Part key={s.id} section={s} />
                  ))}
                </div>
              ) : (
                <Part key={row[0].id} section={row[0]} />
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

      {posts.length > 1 && (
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
      )}
      <Data value={postData(p)} />
      <Data value={trail(["Blog", "/blog"], [p.title, `/blog/${p.slug}`])} />
    </>
  );
}
