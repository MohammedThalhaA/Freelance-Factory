"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./icons";

export type BarLink = {
  href: string;
  label: string;
  /** Opens beside this page instead of replacing it */
  out?: boolean;
};
type BarProps = {
  left: BarLink[];
  right: BarLink[];
  /** Says if a link leads to the place that is on the screen */
  here: (href: string) => "page" | "true" | undefined;
  home: BarLink;
  /** The orange button at the end of the bar, and at the bottom of the phone menu */
  action: (place: "bar" | "menu", close: () => void) => ReactNode;
};

const links: BarLink[] = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/#team", label: "Team" },
  { href: "/blog", label: "Blog" },
];

/** The bar on the pages that visitors see */
export function Nav() {
  const path = usePathname();
  const [spot, setSpot] = useState("/");

  // On the first page the bar shows which part is on the screen. Each part says its link in data-spot.
  useEffect(() => {
    if (path !== "/") return;
    const line = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSpot((e.target as HTMLElement).dataset.spot ?? "/");
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("[data-spot]").forEach((part) => line.observe(part));
    return () => line.disconnect();
  }, [path]);

  const here = (href: string) => {
    if (path === "/") return href !== spot ? undefined : href === "/" ? "page" : "true";
    return href !== "/" && path.startsWith(href.replace("/#", "/")) ? "page" : undefined;
  };

  return (
    <TopBar
      left={links.slice(0, 3)}
      right={links.slice(3)}
      here={here}
      home={{ href: "/", label: "Freelance Factory, home" }}
      action={(place, close) =>
        place === "bar" ? (
          <Link href="/contact" className="cta" aria-current={here("/contact")} onClick={close}>
            Contact us
          </Link>
        ) : (
          <Link href="/contact" className="btn menu-cta" onClick={close}>
            Contact us
            <Icon name="out" />
          </Link>
        )
      }
    />
  );
}

export function TopBar({ left, right, here, home, action }: BarProps) {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Answers a tap that came before this script was ready (see motionScript)
  useEffect(() => {
    const { dataset } = document.documentElement;
    dataset.nav = "ready";
    if (!dataset.early) return;
    delete dataset.early;
    button.current?.click();
  }, []);

  // While the phone menu is open the page behind it holds still
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.menu = "open";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onFocus = (e: FocusEvent) => {
      const to = e.target as Node;
      if (!bar.current?.contains(to) && !menu.current?.contains(to)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 50rem)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    wide.addEventListener("change", onWide);
    return () => {
      delete root.dataset.menu;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const item = ({ href, label, out }: BarLink) => (
    <li key={href}>
      <Link href={href} aria-current={here(href)} target={out ? "_blank" : undefined} onClick={close}>
        <span className="flip" data-word={label}>
          <span>{label}</span>
        </span>
      </Link>
    </li>
  );

  return (
    <>
      <nav className="bar" aria-label="Main" ref={bar}>
        <ul>{left.map(item)}</ul>
        <Link href={home.href} aria-label={home.label} onClick={close}>
          <Image
            src="/brand/logo-on-dark.svg"
            alt=""
            width={168}
            height={47}
            className="h-[2.625rem] w-auto tab:h-[2.9375rem]"
            unoptimized
            loading="eager"
          />
        </Link>
        <ul>
          {right.map(item)}
          <li>{action("bar", close)}</li>
        </ul>
        <button
          ref={button}
          type="button"
          className="menu-button tab:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onPointerDown={(e) => (e.currentTarget.dataset.tap = "")}
          onBlur={(e) => delete e.currentTarget.dataset.tap}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </nav>

      {/* On phones the round button grows into this full screen menu */}
      <nav
        ref={menu}
        id="menu"
        className="menu tab:hidden"
        aria-label="Phone menu"
        data-open={open || undefined}
        data-lenis-prevent
        inert={!open}
      >
        <ul>
          {[...left, ...right].map(({ href, label, out }, i) => (
            <li key={href} style={{ "--i": i } as CSSProperties}>
              <Link href={href} aria-current={here(href)} target={out ? "_blank" : undefined} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-robot">
          <Image src="/images/robot-hello.webp" alt="" width={1560} height={1350} sizes="480px" />
        </div>
        {action("menu", close)}
      </nav>
    </>
  );
}
