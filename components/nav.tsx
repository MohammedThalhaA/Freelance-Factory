"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "./icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/#team", label: "Team" },
  { href: "/blog", label: "Blog" },
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState("/");
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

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

  const here = (href: string) => {
    if (path === "/") return href !== spot ? undefined : href === "/" ? "page" : "true";
    return href !== "/" && path.startsWith(href.replace("/#", "/")) ? "page" : undefined;
  };
  const item = ({ href, label }: (typeof links)[number]) => {
    return (
      <li key={href}>
        <Link href={href} aria-current={here(href)} onClick={() => setOpen(false)}>
          <span className="flip" data-word={label}>
            <span>{label}</span>
          </span>
        </Link>
      </li>
    );
  };
  const contact = (
    <li>
      <Link href="/contact" className="cta" aria-current={here("/contact")} onClick={() => setOpen(false)}>
        Contact us
      </Link>
    </li>
  );

  return (
    <>
      <nav className="bar" aria-label="Main" ref={bar}>
        <ul>{links.slice(0, 3).map(item)}</ul>
        <Link href="/" aria-label="Freelance Factory, home" onClick={() => setOpen(false)}>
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
          {links.slice(3).map(item)}
          {contact}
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
          {links.map(({ href, label }, i) => (
            <li key={href} style={{ "--i": i } as CSSProperties}>
              <Link href={href} aria-current={here(href)} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-robot">
          <Image src="/images/robot-hello.webp" alt="" width={1560} height={1350} sizes="480px" />
        </div>
        <Link href="/contact" className="btn menu-cta" onClick={() => setOpen(false)}>
          Contact us
          <Icon name="out" />
        </Link>
      </nav>
    </>
  );
}
