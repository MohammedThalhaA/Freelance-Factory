"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { glide } from "./glide";
import { Icon } from "./icons";
import { useMotion } from "./motion";

const promises = [
  {
    title: "Talk to the maker",
    text: "You speak with the person who is building your project, not a middle person.",
    icon: <path d="M10 14h76v54H48L26 86V68H10z" />,
  },
  {
    title: "Price first",
    text: "You agree to the full price before any work begins. If the plan changes, we talk about it first.",
    icon: (
      <>
        <path d="M50 8 88 14 92 52 52 90 10 48z" />
        <circle cx="70" cy="32" r="7" />
      </>
    ),
  },
  {
    title: "The files are yours",
    text: "When it is done and paid, everything belongs to you.",
    icon: <path d="M10 24h30l10 12h40v48H10z" />,
  },
];

export function Promises() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(1);
  const motion = useMotion();

  const left = (n: number) => {
    const el = track.current!;
    const card = el.children[n] as HTMLElement;
    return card.offsetLeft - el.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
  };
  const go = (to: number) => {
    const n = (to + promises.length) % promises.length;
    glide(track.current!, left(n), motion);
  };
  useLayoutEffect(() => {
    track.current!.scrollTo({ left: left(1), behavior: "instant" });
  }, []);

  return (
    <div role="group" aria-label="Our promises">
      <ul
        className="track vows"
        ref={track}
        tabIndex={0}
        aria-label="Promises"
        onScroll={(e) =>
          setIndex(
            Math.max(0, Math.min(promises.length - 1, Math.round(e.currentTarget.scrollLeft / (left(1) - left(0))))),
          )
        }
      >
        {promises.map((p, i) => (
          <li
            key={p.title}
            className="vow"
            data-on={i === index}
            data-side={i < index ? "left" : i > index ? "right" : undefined}
          >
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <svg
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth={7}
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {p.icon}
            </svg>
          </li>
        ))}
      </ul>
      <div className="mt-7 flex justify-center gap-3 tab:mt-11">
        <button
          type="button"
          className="arrow !bg-ink-3 hover:!bg-ink-2"
          aria-label="Previous promise"
          onClick={() => go(index - 1)}
        >
          <Icon name="left" />
        </button>
        <button type="button" className="arrow next" aria-label="Next promise" onClick={() => go(index + 1)}>
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
