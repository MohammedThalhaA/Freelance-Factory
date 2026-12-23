"use client";

import { useEffect, useState } from "react";

/** The list of headings beside an article. It marks the part being read. */
export function Contents({ items }: { items: { id: string; label: string }[] }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    const parts = items.map(({ id }) => document.getElementById(id));
    const line = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setNow(parts.indexOf(e.target as HTMLElement));
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    for (const part of parts) if (part) line.observe(part);
    return () => line.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-labelledby="contents-title">
      <h2 id="contents-title">In this post</h2>
      <ol>
        {items.map(({ id, label }, i) => (
          <li key={id} data-read={i <= now || undefined}>
            <a href={`#${id}`} aria-current={i === now ? "true" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
