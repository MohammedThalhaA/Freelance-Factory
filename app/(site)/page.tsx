import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Notch, PostCard } from "@/components/cards";
import { IdeaField } from "@/components/forms";
import { Icon, ServiceIcon, Sparks, Star } from "@/components/icons";
import { MotionButton } from "@/components/motion";
import { Promises } from "@/components/promises";
import { Robot } from "@/components/robot";
import { Testimonials } from "@/components/testimonials";
import { WorkSlider } from "@/components/work-slider";
import { getPosts } from "@/lib/posts";
import { getReviews } from "@/lib/reviews";
import { pageMeta } from "@/lib/seo";
import { serviceByName, services } from "@/lib/services";
import { place, site, team } from "@/lib/site";
import { getWork } from "@/lib/work";
import { Heading, ReadAlong } from "@/components/words";

const title = `Freelance Web and App Developers, Video Editors | ${site.name}`;

export const metadata = {
  ...pageMeta(
    "/",
    title,
    `Hire freelance website, app and software developers and video editors in ${place}. One team, a clear price before work starts, and you talk to the maker.`,
  ),
  title: { absolute: title },
};

const badges = [
  ["Website", 189],
  ["App", 213],
  ["Software", 328],
  ["Video editing", 352],
] as const;

const steps = [
  [
    "You share the idea",
    "A message or a call is enough.",
    "We listen and ask",
    "We note what you need and who it is for.",
  ],
  [
    "You see the plan",
    "Check the plan and the price. Say yes only when you are happy.",
    "We plan and price",
    "You get the steps and the full cost before work starts.",
  ],
  [
    "You watch it grow",
    "Ask for changes early, while they are still easy.",
    "We build and show",
    "You see real screens and real cuts, not just updates.",
  ],
  [
    "You take it home",
    "The finished work and all its files are yours.",
    "We hand over and help",
    "We show you how to use it and fix what needs fixing.",
  ],
];

export default async function Home() {
  const [work, posts, reviews] = await Promise.all([getWork(), getPosts(), getReviews()]);
  return (
    <>
      <header className="hero" data-spot="/" data-scrub="leave">
        <span className="hello">
          Hello!
          <Sparks className="text-orange-deep" />
        </span>
        <Heading as="h1" now>
          We’re <span className="hot">Freelance Factory,</span> <span className="line">your digital build team</span>
        </Heading>
        <p className="sub">Freelance website, app and software developers and video editors, in one team.</p>
        <div className="stage">
          <div className="disc" />
          <Robot />
        </div>
        {badges.map(([name, angle]) => (
          <Link
            key={name}
            href={`/services/${serviceByName(name).slug}`}
            className="badge"
            style={{ "--a": `${angle}deg` } as CSSProperties}
            aria-label={serviceByName(name).full}
          >
            <ServiceIcon name={name} />
          </Link>
        ))}
        <div className="side top-[22rem] left-(--pad) w-[17.8125rem]">
          <svg width="46" viewBox="0 0 46 36" className="mb-[1.125rem] text-ink" fill="currentColor" aria-hidden="true">
            <path d="M0 24C0 10 7 2 18 0l2 5c-6 2-9 6-9 10h8v21H0zM26 24C26 10 33 2 44 0l2 5c-6 2-9 6-9 10h8v21H26z" />
          </svg>
          <p>We are freelance developers and video editors. You bring the idea, we make it real.</p>
        </div>
        <div className="side bottom-11 left-(--pad)">
          <strong>4 services</strong>
          <p>Under one roof</p>
        </div>
        <div className="side right top-[22rem] right-(--pad) w-[14.5rem] !text-right">
          <strong>Price first</strong>
          <p>You know the cost before any work starts</p>
        </div>
        <svg
          className="draw absolute bottom-1.5 left-[calc(50%-20.625rem)] w-[5.5rem] max-desk:hidden text-white"
          viewBox="0 0 104 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path pathLength="1" d="M4 8c6 40 44 58 92 42" />
          <path pathLength="1" d="M84 38l14 11-12 14" />
        </svg>
        <MotionButton />
        <div className="pair">
          <Link href="/contact" className="btn max-tab:!px-5">
            Start a project
            <Icon name="out" />
          </Link>
          <Link href="/work" className="btn btn-line max-tab:!px-5">
            See our work
          </Link>
        </div>
      </header>

      <section
        id="services"
        data-spot="/#services"
        className="dark px-4 pt-[4.75rem] pb-7 tab:px-(--pad) tab:pt-28 tab:pb-21"
      >
        <div className="row">
          <Heading>
            Our <span className="hot">services</span>
          </Heading>
          <p data-in="soft">
            Freelance website development, app development, custom software and video editing. Pick one, or let us
            handle everything together.
          </p>
        </div>
        <div className="services mt-8 grid gap-4 tab:mt-[3.25rem] tab:grid-cols-2 tab:gap-[1.375rem] desk:grid-cols-4">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              data-in="rise"
              data-tilt
              style={{ "--i": i } as CSSProperties}
              href={`/services/${s.slug}`}
              className={`service ${s.name === "Software" ? "first-pick" : ""}`}
              aria-label={s.full}
            >
              <h3>{s.name}</h3>
              <i />
              <i />
              <Notch src={s.image} alt="" sizes="(min-width: 1200px) 25vw, (min-width: 800px) 50vw, 100vw" early />
            </Link>
          ))}
        </div>
      </section>

      <section id="process" data-spot="/#services" className="block-y">
        <Heading className="text-center">
          How your <span className="hot">project moves</span>
        </Heading>
        <ol className="steps" data-scrub="read">
          {steps.map(([you, youText, we, weText], i) => (
            <li key={you} data-in="step" style={{ "--i": i } as CSSProperties}>
              <div>
                <h3>{you}</h3>
                <p>{youText}</p>
              </div>
              <em />
              <div>
                <h3>{we}</h3>
                <p>{weText}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="why" data-spot="/#team">
        <div className="portrait" data-scrub="through">
          <div className="circle" />
          <div className="crop">
            <Image
              src="/images/robot-peace.webp"
              alt=""
              width={1303}
              height={1498}
              sizes="(min-width: 800px) 540px, 320px"
            />
          </div>
          <svg viewBox="0 0 96 96" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
            <path d="M10 52l8-8M30 34l8-8M52 18l8-8M12 78l8-8M34 58l8-8M56 40l8-8M78 22l8-8" />
          </svg>
        </div>
        <div className="tab:pb-16">
          <Heading>
            Why <span className="hot">choose us</span> for your next project?
          </Heading>
          <ReadAlong
            className="display mt-3.5 max-w-[38rem] text-[1.3125rem] leading-[1.4] tab:mt-[1.375rem] tab:text-[1.625rem]"
            text="You talk straight to the people who make your work. No middle person, no confusing words, and every file is yours at the end."
          />
          <dl data-in="list" className="mt-6 mb-7 flex gap-[2.125rem] tab:mt-[2.125rem] tab:mb-[2.375rem] tab:gap-16">
            {[
              ["4", "Services in one place"],
              ["1", "Team from start to finish"],
            ].map(([n, label]) => (
              <div key={n} className="flex flex-col-reverse justify-end">
                <dt className="text-soft">{label}</dt>
                <dd className="display mb-2 text-[2.625rem] leading-none tab:text-[3.375rem]">{n}</dd>
              </div>
            ))}
          </dl>
          <Link href="/contact" className="btn btn-line">
            Hire us
          </Link>
        </div>
      </section>

      <section id="team" data-spot="/#team" className="block-y">
        <div className="row">
          <Heading>
            Meet the <span className="hot">makers</span>
          </Heading>
          <p data-in="soft" className="text-soft">
            The people who will work on your project. You can talk to them any time.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 tab:mt-[3.25rem] tab:gap-[1.375rem] desk:grid-cols-4">
          {team.map((m, i) => (
            <Link
              key={m.service}
              data-in="card"
              style={{ "--i": i } as CSSProperties}
              href={`/services/${serviceByName(m.service).slug}`}
              className="maker block"
            >
              <Notch
                src={m.image}
                tilt
                alt=""
                sizes="(min-width: 1200px) 300px, 50vw"
                style={{ background: i % 2 ? "var(--color-peach)" : "var(--color-steel)" }}
              />
              <span className="chip mt-3.5 mb-2 max-tab:!px-3 max-tab:!py-1.5 max-tab:!text-[0.875rem] tab:mt-6 tab:mb-3.5">
                {m.service}
              </span>
              <h3 className="text-[1.3125rem] tab:text-[1.6875rem]">{m.name || "Your name"}</h3>
              <p className="mt-1.5 text-soft max-tab:text-[0.9375rem] max-tab:leading-[1.4]">{m.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {work.length > 0 && (
        <section data-spot="/work" className="pb-[4.75rem] tab:pb-28">
          <div className="row px-(--pad)">
            <Heading>
              Have a look at
              <br />
              our <span className="hot">portfolio</span>
            </Heading>
            <Link href="/work" className="btn">
              See all work
              <Icon name="out" />
            </Link>
          </div>
          <WorkSlider
            work={work}
            names={services.map((s) => s.name).filter((n) => work.some((w) => w.service === n))}
          />
        </section>
      )}

      <section
        id="clients"
        data-spot="/work"
        className="dark relative overflow-hidden pt-[3.75rem] pb-12 text-center tab:pt-22 tab:pb-19"
      >
        <div className="px-6">
          <Heading>
            {reviews.length > 0 ? (
              <>
                What our
                <br />
                <span className="hot">clients say</span>
              </>
            ) : (
              <>
                Promises we keep on
                <br />
                <span className="hot">every project</span>
              </>
            )}
          </Heading>
          <p data-in="soft" className="mx-auto mt-5 max-w-[32.5rem]">
            {reviews.length > 0
              ? reviews[0].sample
                ? "These are samples. Real words from our clients come here."
                : "In their own words, after we worked together."
              : "Simple rules, so you always know where you stand with us."}
          </p>
        </div>
        {reviews.length > 0 ? <Testimonials reviews={reviews} /> : <Promises />}
      </section>

      <section data-spot="/contact" className="px-4 py-20 text-center tab:px-(--pad) tab:pt-29 tab:pb-27.5">
        <Heading className="!text-[clamp(2.75rem,5.3vw,4.75rem)] !tracking-[-0.025em]">
          Have a project idea?
          <br />
          <span className="hot">Let’s discuss</span>
        </Heading>
        <IdeaField />
        <ul
          data-in="list"
          className="mt-6 flex flex-col items-center gap-3 font-medium tab:mt-8 tab:flex-row tab:justify-center tab:gap-13"
        >
          {["WhatsApp or email", "No technical words needed", "Price before work starts"].map((t) => (
            <li key={t} className="tick">
              <Icon name="check" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <div className="strip" aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <ul key={n}>
              {["Websites", "Apps", "Software", "Video editing", "Websites", "Apps", "Software", "Video editing"].map(
                (t, i) => (
                  <li key={i}>
                    {t}
                    <Star />
                  </li>
                ),
              )}
            </ul>
          ))}
        </div>
      </div>

      {posts.length > 0 && (
        <section data-spot="/blog" className="block-y">
          <div className="row tab:!items-center">
            <Heading>
              From our <span className="hot">blog</span>
            </Heading>
            <Link href="/blog" className="btn">
              View all posts
              <Icon name="out" />
            </Link>
          </div>
          <div className="mt-8 grid gap-11 tab:mt-[3.25rem] tab:grid-cols-3 tab:gap-[1.625rem]">
            {posts.slice(0, 3).map((p, i) => (
              <PostCard key={p.slug} post={p} lit={i === 1} i={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
