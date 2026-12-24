import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, PostCard } from "@/components/cards";
import { Data } from "@/components/data";
import { Icon } from "@/components/icons";
import { getPosts } from "@/lib/posts";
import { pageMeta, serviceData, trail } from "@/lib/seo";
import { services } from "@/lib/services";
import { getWork } from "@/lib/work";
import { Heading } from "@/components/words";

/** Any other address shows the "not here" page */
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta(`/services/${s.slug}`, s.title, s.description) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const [posts, work] = await Promise.all([getPosts(), getWork()]);
  const samples = work.filter((w) => w.service === s.name);
  const post = posts.find((p) => p.slug === s.post) ?? posts.find((p) => p.service === s.name) ?? posts[0];
  const others = services.filter((x) => x !== s);

  return (
    <>
      <PageHead chip={s.name} lead={s.lead}>
        {s.heading[0]} <span className="hot">{s.heading[1]}</span>
      </PageHead>
      <div className="mt-8 flex flex-wrap justify-center gap-3 px-5">
        <Link href="/contact" className="btn">
          Get a price
          <Icon name="out" />
        </Link>
        <Link href="#questions" className="btn btn-line">
          Common questions
        </Link>
      </div>

      <section className="dark mt-14 grid items-center gap-10 px-4 pt-4 pb-14 tab:mt-19 tab:px-(--pad) tab:py-20 desk:grid-cols-2 desk:gap-[4.5rem]">
        <Image
          src={s.image}
          alt={s.imageAlt}
          width={1080}
          height={906}
          sizes="(min-width: 1200px) 620px, 100vw"
          data-in="rise"
          data-tilt
          className="w-full rounded-[1.5rem] tab:rounded-[2.5rem]"
          preload
        />
        <div className="max-tab:px-2">
          <Heading className="!text-[clamp(2.125rem,3.4vw,3rem)]">
            What we <span className="hot">make</span>
          </Heading>
          <dl data-in="list" className="mt-7 grid gap-6 tab:grid-cols-2 tab:gap-x-9 tab:gap-y-8">
            {s.makes.map((m) => (
              <div key={m.title}>
                <dt className="display text-[1.4375rem] leading-tight">{m.title}</dt>
                <dd className="mt-1.5 text-cloud">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="block-y grid gap-9 desk:grid-cols-[1fr_1.35fr] desk:gap-[4.5rem]">
        <Heading>
          Every project <span className="hot">comes with</span>
        </Heading>
        <ul data-in="list" className="grid content-center gap-x-10 gap-y-5 text-[1.1em] font-medium tab:grid-cols-2">
          {[...s.included, "The full price before work starts", "All the files at the end"].map((t) => (
            <li key={t} className="tick">
              <Icon name="check" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-0 rounded-(--round) bg-mist block-y">
        <div className="row tab:!items-center">
          <Heading>
            Sample <span className="hot">work</span>
          </Heading>
          <Link href="/work" className="btn">
            See all work
            <Icon name="out" />
          </Link>
        </div>
        <div className="mt-8 grid gap-8 tab:mt-[3.25rem] tab:grid-cols-2 tab:gap-7">
          {samples.map((w) => (
            <div
              key={w.slug}
              className={
                samples.length === 1 ? "grid items-center gap-6 tab:col-span-2 tab:grid-cols-2 tab:gap-14" : ""
              }
            >
              <Image
                src={w.image}
                alt={`${w.name}, ${w.what}`}
                width={1280}
                height={1280}
                sizes="(min-width: 800px) 45vw, 92vw"
                data-in="curtain"
                data-tilt
                className="aspect-[1.15] w-full rounded-[2rem] object-cover object-top"
              />
              <div data-in="list">
                <h3 className="mt-5 text-[clamp(1.5625rem,2.2vw,2rem)]">
                  {w.name}, {w.what}
                </h3>
                <p className="mt-2 max-w-[32.5rem] text-soft">
                  {w.sample && "Sample project. "}
                  {w.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="questions" className="block-y grid gap-9 desk:grid-cols-[1fr_1.6fr] desk:gap-[4.5rem]">
        <Heading>
          Common <span className="hot">questions</span>
        </Heading>
        <div data-in="list">
          {s.faqs.map((f, i) => (
            <details key={f.q} className="ask" open={i === 0}>
              <summary>
                {f.q}
                <Icon name="plus" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="grid gap-11 px-(--pad) pb-[4.75rem] tab:grid-cols-[1fr_1.35fr] tab:gap-[4.5rem] tab:pb-28">
        {post && <PostCard post={post} level="h2" />}
        <div>
          <Heading className="!text-[clamp(1.875rem,2.9vw,2.625rem)]">
            We also <span className="hot">do</span>
          </Heading>
          <ul data-in="list" className="mt-6">
            {others.map((o) => (
              <li key={o.slug} className="border-t border-[#d9dce5] last:border-b">
                <Link href={`/services/${o.slug}`} className="group flex items-center justify-between gap-6 py-6">
                  <span>
                    <span className="display block text-[clamp(1.375rem,1.9vw,1.6875rem)] group-hover:text-orange-deep">
                      {o.full}
                    </span>
                    <span className="text-soft">
                      {o.makes
                        .map((m) => m.title)
                        .slice(0, 2)
                        .join(", ")}{" "}
                      and more
                    </span>
                  </span>
                  <span className="w-6 flex-none">
                    <Icon name="out" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Data value={serviceData(s)} />
      <Data value={trail([s.full, `/services/${s.slug}`])} />
    </>
  );
}
