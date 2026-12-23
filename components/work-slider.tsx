"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Work } from "@/lib/work";
import { glide } from "./glide";
import { Icon } from "./icons";
import { useMotion } from "./motion";
import { Heading } from "./words";

export function WorkSlider({ work, names }: { work: Work[]; names: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const motion = useMotion();
  const current = work[index];

  const step = () => {
    const el = track.current!;
    return (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
  };
  const go = (to: number) => {
    const n = (to + work.length) % work.length;
    glide(track.current!, n * step(), motion);
  };

  /** Tells each picture how far it is from the middle, so it can bend while it slides */
  const bend = () => {
    const el = track.current;
    if (!el) return;
    const middle = el.scrollLeft + el.clientWidth / 2;
    for (const c of el.children as HTMLCollectionOf<HTMLElement>)
      c.style.setProperty(
        "--o",
        ((c.offsetLeft - el.offsetLeft + c.offsetWidth / 2 - middle) / el.clientWidth).toFixed(3),
      );
  };
  useEffect(() => {
    bend();
    window.addEventListener("resize", bend);
    return () => window.removeEventListener("resize", bend);
  }, []);

  return (
    <div role="group" aria-label="Sample projects">
      <div className="relative" data-in="rise">
        <div
          className="track shots"
          ref={track}
          tabIndex={0}
          aria-label="Project pictures"
          onScroll={(e) => {
            bend();
            setIndex(Math.min(work.length - 1, Math.round(e.currentTarget.scrollLeft / step())));
          }}
        >
          {work.map((w) => (
            <div key={w.slug}>
              <Image
                className="shot"
                src={w.image}
                alt={`${w.name}, ${w.what}`}
                width={1280}
                height={1280}
                sizes="(min-width: 800px) 45vw, 92vw"
              />
            </div>
          ))}
          {/* Fills the second place on a computer when the last project is first */}
          <div className="max-tab:hidden">
            <Image
              className="shot"
              src={work[0].image}
              alt=""
              width={1280}
              height={1280}
              sizes="(min-width: 800px) 45vw, 92vw"
            />
          </div>
        </div>
        <button type="button" className="arrow edge" aria-label="Previous project" onClick={() => go(index - 1)}>
          <Icon name="left" />
        </button>
        <button type="button" className="arrow edge next" aria-label="Next project" onClick={() => go(index + 1)}>
          <Icon name="right" />
        </button>
      </div>
      <div className="mt-[1.625rem] flex flex-wrap justify-center gap-2 px-5 tab:mt-[2.375rem] tab:gap-3">
        {names.map((n) => (
          <button
            key={n}
            type="button"
            className="pick"
            aria-pressed={n === current.service}
            onClick={() => go(work.findIndex((w) => w.service === n))}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="mt-[1.625rem] px-5 text-center" aria-live="polite">
        <Heading as="h3" now key={current.slug} className="text-[clamp(1.6875rem,2.5vw,2.25rem)]">
          {current.name}, {current.what}
        </Heading>
        <p className="mx-auto mt-3 max-w-[40rem] text-soft tab:text-[1.1875rem]">
          {current.sample && "Sample project. "}
          {current.line}
        </p>
      </div>
    </div>
  );
}
