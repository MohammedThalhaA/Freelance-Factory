import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/cards";
import { Data } from "@/components/data";
import { Icon } from "@/components/icons";
import { pageMeta, trail } from "@/lib/seo";
import { serviceByName } from "@/lib/services";
import { getWork } from "@/lib/work";

export const metadata = pageMeta(
  "/work",
  "Portfolio: Websites, Apps, Software and Videos",
  "Website design, mobile app, billing software and video editing samples by the Freelance Factory team. See how we work before you hire us.",
);

export default async function WorkPage() {
  const work = await getWork();
  return (
    <>
      <PageHead lead="Websites, a mobile app, billing software and a product video. The ones marked as samples are made by us to show our style. They are not client jobs.">
        Our <span className="hot">portfolio</span>
      </PageHead>
      <div className="grid gap-16 px-(--pad) pt-12 pb-[4.75rem] tab:gap-24 tab:pt-19 tab:pb-28">
        {work.map((w, i) => {
          const service = serviceByName(w.service);
          return (
            <article key={w.slug} id={w.slug} className="grid items-center gap-7 tab:grid-cols-2 tab:gap-[4.5rem]">
              <Image
                src={w.image}
                alt={`${w.name}, ${w.what}`}
                width={1280}
                height={1280}
                sizes="(min-width: 800px) 45vw, 92vw"
                data-in="curtain"
                data-tilt
                className={`w-full rounded-[2rem] tab:rounded-[2.75rem] ${i % 2 ? "tab:order-2" : ""}`}
                preload={i === 0}
              />
              <div data-in="list">
                <p className="flex gap-2">
                  <span className="chip">{w.service}</span>
                  {w.sample && <span className="chip !bg-peach">Sample</span>}
                </p>
                <h2 className="mt-5">{w.name}</h2>
                <p className="mt-3 max-w-[32.5rem] text-soft tab:text-[1.25rem]">{w.text}</p>
                <ul className="mt-6 grid gap-3 font-medium">
                  {w.points.map((p) => (
                    <li key={p} className="tick">
                      <Icon name="check" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {w.link && (
                    <a href={w.link} target="_blank" rel="noopener" className="btn">
                      Open it
                      <Icon name="out" />
                    </a>
                  )}
                  <Link href={`/services/${service.slug}`} className="btn btn-line">
                    {service.full}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <Data value={trail(["Work", "/work"])} />
    </>
  );
}
