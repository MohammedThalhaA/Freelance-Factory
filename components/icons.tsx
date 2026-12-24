import type { ReactNode } from "react";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const small: Record<string, ReactNode> = {
  out: <path d="M5 19 19 5M8 5h11v11" />,
  left: <path d="M20 12H4M10 6l-6 6 6 6" />,
  right: <path d="M4 12h16M14 6l6 6-6 6" />,
  check: <path d="M4 13l5 6L20 5" strokeWidth={3.4} />,
  plus: <path d="M12 4v16M4 12h16" />,
  play: <path d="M7 4l13 8-13 8z" fill="currentColor" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth={4} />,
  up: <path d="M12 20V4M6 10l6-6 6 6" />,
  down: <path d="M12 4v16M6 14l6 6 6-6" />,
  eye: (
    <>
      <path d="M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  chat: <path d="M3 5h18v12H11l-5 4.4V17H3z" />,
};

export function Icon({ name }: { name: keyof typeof small }) {
  return (
    <svg viewBox="0 0 24 24" {...line} aria-hidden="true">
      {small[name]}
    </svg>
  );
}

const forService: Record<string, ReactNode> = {
  Website: (
    <>
      <rect x="3" y="6" width="26" height="20" rx="5" />
      <path d="M3 13h26M8 9.6h.1M12 9.6h.1" />
    </>
  ),
  App: (
    <>
      <rect x="9" y="3" width="14" height="26" rx="4" />
      <path d="M14.5 24.5h3" />
    </>
  ),
  Software: <path d="M10 9l-7 7 7 7M22 9l7 7-7 7M18.5 6l-5 20" />,
  "Video editing": (
    <>
      <rect x="3" y="6" width="26" height="20" rx="5" />
      <path d="M13.5 11.8v8.4l7-4.2z" fill="currentColor" />
    </>
  ),
};

export function ServiceIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 32 32" {...line} aria-hidden="true">
      {forService[name]}
    </svg>
  );
}

export function Star() {
  return (
    <svg viewBox="0 0 34 34" fill="currentColor" aria-hidden="true">
      <path d="M17 0c2 11 6 15 17 17-11 2-15 6-17 17C15 23 11 19 0 17 11 15 15 11 17 0z" />
    </svg>
  );
}

export function Sparks({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 34 34"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 13 3 3M14 17 24 5M18 25l12-3" />
    </svg>
  );
}
