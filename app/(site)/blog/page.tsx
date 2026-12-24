import Link from "next/link";
import type { CSSProperties } from "react";
import { PostCard, niceDate } from "@/components/cards";
import { Data } from "@/components/data";
import { Icon } from "@/components/icons";
import { PostPicture } from "@/components/post-picture";
import { Heading } from "@/components/words";
import { getPosts } from "@/lib/posts";
import { pageMeta, trail } from "@/lib/seo";

export const metadata = pageMeta(
  "/blog",
  "Blog: Website Cost, Apps and Video Tips",
  "Simple guides for small businesses on website cost, choosing between an app and a website, and shooting reels that are easy to edit.",
);

export default async function BlogPage() {
  const [first, ...rest] = await getPosts();
  return (
    <>
      <header className="blog-head">
        <Heading as="h1" now>
          From our <span className="hot">blog</span>
        </Heading>
        <p data-in="soft" data-now="">
          Plain answers to the things people ask us before they start a project.
        </p>
      </header>

      {!first && <p className="blog-none">The first post is on its way.</p>}
      {first && (
        <article className="blog-first">
          <Link
            href={`/blog/${first.slug}`}
            className="cover"
            data-plain={!first.wide || undefined}
            data-text={first.text}
            style={{ "--wall": first.wall } as CSSProperties}
          >
            <PostPicture post={first} />
            <div className="cover-text">
              <span className="chip">{first.service}</span>
              <h2>{first.title}</h2>
              <p className="cover-lead">{first.description}</p>
              <p className="meta">
                <span>{first.author}</span>
                <time dateTime={first.date}>{niceDate(first.date)}</time>
                <span>{first.minutes} minute read</span>
              </p>
            </div>
            <span className="go">
              <Icon name="out" />
            </span>
          </Link>
        </article>
      )}

      <div className="blog-rest">
        {rest.map((p, i) => (
          <PostCard key={p.slug} post={p} level="h2" i={i} />
        ))}
      </div>
      <Data value={trail(["Blog", "/blog"])} />
    </>
  );
}
