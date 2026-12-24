"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { isLight } from "./light";
import { useMotion } from "./motion";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** How far an element has travelled up the screen, from 0 to 1. The styles read it as --p. */
function progress(el: HTMLElement) {
  const { top, height } = el.getBoundingClientRect();
  const screen = window.innerHeight;
  if (el.dataset.scrub === "leave") return clamp(-top / height);
  if (el.dataset.scrub === "through") return clamp((screen - top) / (screen + height));
  // "read": starts low on the screen and is done when the end reaches the middle
  return clamp((screen * 0.85 - top) / (height + screen * 0.35));
}

/** Smooth scrolling, scroll animations and 3D tilt for the whole site. The looks are in app/effects.css. */
export function Effects() {
  const motion = useMotion();

  // The top bar gets smaller after the first bit of scrolling
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ready = "true";
    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marks things as seen when they come into view, and the styles bring them in
  useEffect(() => {
    if (!motion) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          (e.target as HTMLElement).dataset.seen = "";
          seen.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );
    // The moving strip only runs while it is on the screen
    const strip = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-run", e.isIntersecting);
    });
    const look = () => {
      document.querySelectorAll("[data-in]:not([data-seen]):not([data-now])").forEach((el) => seen.observe(el));
      document.querySelectorAll(".strip").forEach((el) => strip.observe(el));
    };
    look();
    const added = new MutationObserver(look);
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      added.disconnect();
      seen.disconnect();
      strip.disconnect();
    };
  }, [motion]);

  useEffect(() => {
    if (!motion) return;
    const light = isLight();

    // Fingers scroll with the browser's own scrolling, which nothing can make smoother.
    // Only a mouse wheel needs help, so on phones this starts with the first turn of a wheel.
    let lenis: Lenis | undefined;
    const smoothWheel = () => {
      lenis ??= new Lenis({
        // Follows the hand more closely on small screens, where a long glide feels heavy
        lerp: light ? 0.14 : 0.09,
        autoRaf: true,
        smoothKeyboard: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        // The visitor's choice is the movement button on the page
        respectReducedMotion: false,
      });
    };
    if (light) window.addEventListener("wheel", smoothWheel, { once: true, passive: true });
    else smoothWheel();

    // Links to a place on the same page glide there
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.origin !== location.origin || link.pathname !== location.pathname) return;
      // Another list or form on the same address is a new page
      if (link.search !== location.search) return;
      if (link.hash === "#main") return;
      const place = link.hash ? document.getElementById(link.hash.slice(1)) : null;
      if (link.hash && !place) return;
      e.preventDefault();
      if (link.href !== location.href) history.pushState(null, "", link.href);
      if (lenis) lenis.scrollTo(place ?? 0, { duration: 1.5, easing: (t) => 1 - (1 - t) ** 4 });
      else if (place) place.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      if (place) {
        place.tabIndex = -1;
        place.focus({ preventScroll: true });
      }
    };

    // Cards lean towards the pointer. Buttons only need to know where it is.
    type Lean = { x: number; y: number; toX: number; toY: number };
    const leaning = new Map<HTMLElement, Lean>();
    let over: HTMLElement | null = null;
    const pointer = { x: 0, y: 0, toX: 0, toY: 0 };
    const letGo = () => {
      const lean = over && leaning.get(over);
      if (lean) lean.toX = lean.toY = 0;
      over = null;
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (light || e.pointerType !== "mouse") return;
      wake();
      pointer.toX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.toY = (e.clientY / window.innerHeight) * 2 - 1;
      const el = (e.target as Element).closest<HTMLElement>("[data-tilt], .btn");
      if (el !== over) letGo();
      if (!el) return;
      over = el;
      const box = el.getBoundingClientRect();
      const x = clamp((e.clientX - box.left) / box.width);
      const y = clamp((e.clientY - box.top) / box.height);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      if (el.dataset.tilt === undefined) return;
      const lean = leaning.get(el) ?? { x: 0, y: 0, toX: 0, toY: 0 };
      lean.toX = x * 2 - 1;
      lean.toY = y * 2 - 1;
      leaning.set(el, lean);
    };

    let last = 0,
      drawn = -1,
      speed = 1,
      until = 0,
      id = 0;
    const sent = new WeakMap<HTMLElement, string>();

    const frame = (ms: number) => {
      const dt = Math.max(0.001, Math.min((ms - last) / 1000, 0.05));
      last = ms;
      const ease = 1 - Math.exp(-dt * 9);

      for (const [el, l] of leaning) {
        l.x += (l.toX - l.x) * ease;
        l.y += (l.toY - l.y) * ease;
        if (el !== over && Math.abs(l.x) + Math.abs(l.y) < 0.004) {
          for (const name of ["--rx", "--ry"]) el.style.removeProperty(name);
          leaning.delete(el);
          continue;
        }
        el.style.setProperty("--rx", l.y.toFixed(3));
        el.style.setProperty("--ry", l.x.toFixed(3));
      }

      const y = window.scrollY;
      const moved = drawn < 0 ? 0 : Math.abs(y - drawn);
      if (y !== drawn) {
        drawn = y;
        // Measures everything first and writes after, and only what changed
        const news: [HTMLElement, string][] = [];
        for (const el of document.querySelectorAll<HTMLElement>("[data-scrub]")) {
          if (light && el.dataset.scrub === "leave") continue;
          const p = progress(el).toFixed(light ? 2 : 4);
          if (sent.get(el) !== p) news.push([el, p]);
        }
        for (const [el, p] of news) {
          sent.set(el, p);
          el.style.setProperty("--p", p);
        }
      }

      // The first screen has depth: its parts shift a little with the pointer
      const hero = !light && y < window.innerHeight ? document.querySelector<HTMLElement>(".hero") : null;
      const drift = Math.abs(pointer.toX - pointer.x) + Math.abs(pointer.toY - pointer.y);
      if (hero && drift > 0.002) {
        pointer.x += (pointer.toX - pointer.x) * ease * 0.5;
        pointer.y += (pointer.toY - pointer.y) * ease * 0.5;
        hero.style.setProperty("--px", pointer.x.toFixed(3));
        hero.style.setProperty("--py", pointer.y.toFixed(3));
        until = Math.max(until, ms + 50);
      }

      // The moving strip runs faster while the page is scrolling
      const wanted = light ? 1 : 1 + Math.min((moved / dt / 60) * 0.15, 6);
      if (Math.abs(wanted - speed) > 0.02) {
        speed += (wanted - speed) * ease;
        for (const list of document.querySelectorAll(".strip[data-run] ul"))
          for (const run of list.getAnimations()) run.playbackRate = speed;
        until = Math.max(until, ms + 50);
      }

      // Rests when nothing is moving, so the page costs nothing while it is only being read
      id = ms < until || leaning.size ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      // On phones it works once per scroll step, and only on pages that have something to move
      if (light && !document.querySelector('[data-scrub]:not([data-scrub="leave"])')) return;
      const now = performance.now();
      until = light ? 0 : now + 200;
      if (id) return;
      last = now;
      id = requestAnimationFrame(frame);
    };
    const resized = new ResizeObserver(() => {
      drawn = -1;
      wake();
    });
    resized.observe(document.body);

    const root = document.documentElement;
    window.addEventListener("click", onClick, true);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    root.addEventListener("pointerleave", letGo);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("wheel", smoothWheel);
      root.removeEventListener("pointerleave", letGo);
      resized.disconnect();
      lenis?.destroy();
      for (const el of document.querySelectorAll<HTMLElement>("[data-scrub], [data-tilt], .hero"))
        for (const name of ["--p", "--rx", "--ry", "--px", "--py"]) el.style.removeProperty(name);
    };
  }, [motion]);

  return null;
}
