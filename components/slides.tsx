"use client";

import { Children, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { glide } from "./glide";
import { Icon } from "./icons";
import { useMotion } from "./motion";

/** Wide cards that slide sideways. The one in the middle is lit and its neighbours turn away. */
export function Slides({ label, one, children }: { label: string; one: string; children: ReactNode }) {
  const cards = Children.toArray(children);
  const start = cards.length > 2 ? 1 : 0;
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(start);
  const motion = useMotion();

  const left = (n: number) => {
    const el = track.current!;
    const card = el.children[n] as HTMLElement;
    return card.offsetLeft - el.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
  };
  const go = (to: number) => glide(track.current!, left((to + cards.length) % cards.length), motion);
  useLayoutEffect(() => {
    track.current!.scrollTo({ left: left(start), behavior: "instant" });
  }, [start]);

  return (
    <div role="group" aria-label={label}>
      <ul
        className="track vows"
        ref={track}
        tabIndex={0}
        aria-label={label}
        onScroll={(e) => {
          if (cards.length < 2) return;
          const at = Math.round(e.currentTarget.scrollLeft / (left(1) - left(0)));
          setIndex(Math.max(0, Math.min(cards.length - 1, at)));
        }}
      >
        {cards.map((card, i) => (
          <li
            key={i}
            className="vow"
            data-on={i === index}
            data-side={i < index ? "left" : i > index ? "right" : undefined}
          >
            {card}
          </li>
        ))}
      </ul>
      {cards.length > 1 && (
        <div className="mt-7 flex justify-center gap-3 tab:mt-11">
          <button
            type="button"
            className="arrow !bg-ink-3 hover:!bg-ink-2"
            aria-label={`Previous ${one}`}
            onClick={() => go(index - 1)}
          >
            <Icon name="left" />
          </button>
          <button type="button" className="arrow next" aria-label={`Next ${one}`} onClick={() => go(index + 1)}>
            <Icon name="right" />
          </button>
        </div>
      )}
    </div>
  );
}
