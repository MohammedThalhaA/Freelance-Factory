import type { ReactNode } from "react";
import { businessData } from "@/lib/seo";
import { Data } from "./data";
import { Effects } from "./effects";
import { Footer } from "./footer";
import { Nav } from "./nav";
import { Seen } from "./seen";

/** Everything around a page that visitors see. The admin pages do not use it. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3"
      >
        Skip to the page
      </a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <Effects />
      <Seen />
      <Data value={businessData} />
    </>
  );
}
