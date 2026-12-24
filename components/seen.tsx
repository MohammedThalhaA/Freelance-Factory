"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const own = "ff-own";
const memory = "ff-seen";

/** Tells the server that this page was opened. The numbers are on the /admin page. */
export function Seen() {
  const path = usePathname();
  useEffect(() => {
    const tell = async () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", tell);
      let newToPage = false;
      let newToday = false;
      let keep = () => {};
      try {
        if (localStorage.getItem(own)) return;
        const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
        const read = (): { day?: string; pages?: string[] } => JSON.parse(localStorage.getItem(memory) || "{}");
        const old = read();
        newToPage = !old.pages?.includes(path);
        newToday = old.day !== day;
        keep = () => {
          const pages = new Set(read().pages).add(path);
          localStorage.setItem(memory, JSON.stringify({ day, pages: [...pages].slice(-200) }));
        };
      } catch {
        // This browser remembers nothing: the view counts, but not as a new person
      }
      const body = JSON.stringify({ path, newToPage, newToday });
      const answer = await fetch("/api/seen", { method: "POST", body, keepalive: true }).catch(() => undefined);
      try {
        if (answer?.ok) keep();
      } catch {}
    };
    // A page opened in a tab behind counts when somebody looks at it
    document.addEventListener("visibilitychange", tell);
    void tell();
    return () => document.removeEventListener("visibilitychange", tell);
  }, [path]);
  return null;
}

/** On the admin pages: your own visits in this browser are not counted from now on */
export function NotSeen() {
  useEffect(() => {
    try {
      localStorage.setItem(own, "1");
    } catch {}
  }, []);
  return null;
}
