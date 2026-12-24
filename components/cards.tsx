import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Post } from "@/lib/posts";
import { Icon } from "./icons";
import { Heading } from "./words";

/** A picture with a round arrow button cut into its corner */
export function Notch({
  src,
  alt,
  sizes,
  className,
  style,
  tilt,
  early,
  icon = "out",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Leans towards the pointer */
  tilt?: boolean;
  /** Loads with the page, for pictures just below the first screen */
  early?: boolean;
  icon?: "out" | "plus";
}) {
  return (
    <span className={`notch ${className ?? ""}`} style={style} data-tilt={tilt || undefined}>
      <Image src={src} alt={alt} width={1080} height={1040} sizes={sizes} loading={early ? "eager" : "lazy"} />
      <span className="cut" />
      <span className="go">
        <Icon name={icon} />
      </span>
    </span>
  );
}

export const niceDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export function PostCard({
  post,
  lit,
  level = "h3",
  i = 0,
}: {
  post: Post;
  lit?: boolean;
  level?: "h2" | "h3";
  /** Place in the row, so the cards come in one after another */
  i?: number;
}) {
  const Title = level;
  return (
    <article className={`post ${lit ? "lit" : ""}`} data-in="card" style={{ "--i": i } as CSSProperties}>
      <Link href={`/blog/${post.slug}`} className="block rounded-[2rem]">
        <Notch src={post.image} alt="" sizes="(min-width: 800px) 33vw, 100vw" tilt />
        <span className="chip mt-[1.125rem] mb-3 tab:mt-6 tab:mb-4">{post.service}</span>
        <Title className="!text-[clamp(1.5625rem,2.02vw,1.8125rem)] !leading-[1.18]">{post.title}</Title>
      </Link>
      <p className="meta mt-4">
        <span>{post.author}</span>
        <time dateTime={post.date}>{niceDate(post.date)}</time>
      </p>
    </article>
  );
}

export function PageHead({ chip, children, lead }: { chip?: string; children: ReactNode; lead?: string }) {
  return (
    <header className="px-(--pad) pt-12 text-center tab:pt-[4.75rem]">
      {chip && (
        <span className="chip mb-5" data-in="soft" data-now="">
          {chip}
        </span>
      )}
      <Heading
        as="h1"
        now
        className="mx-auto max-w-[67.5rem] !text-[clamp(2.5rem,5.3vw,4.75rem)] !leading-[1.06] !tracking-[-0.025em]"
      >
        {children}
      </Heading>
      {lead && (
        <p
          data-in="soft"
          data-now=""
          style={{ "--wait": "0.45s" } as CSSProperties}
          className="mx-auto mt-5 max-w-[45rem] text-soft tab:text-[1.3125rem]"
        >
          {lead}
        </p>
      )}
    </header>
  );
}
