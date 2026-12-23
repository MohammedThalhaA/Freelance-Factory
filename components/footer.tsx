import Image from "next/image";
import Link from "next/link";
import { contacts, place, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Icon } from "./icons";
import { MotionButton } from "./motion";
import { Heading } from "@/components/words";

const pages = [
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#team", label: "Team" },
  { href: "/blog", label: "Blog" },
];

export function Footer() {
  const column = (title: string, links: { href: string; label: string }[], wide = false) => (
    <div className={wide ? "col-span-2 desk:col-span-1" : ""}>
      <h3 className="mb-3 text-[1.3125rem] text-orange">{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="inline-block py-[0.4375rem] text-[#e4e7ef] hover:text-orange">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="dark !rounded-b-none px-(--pad) pt-[3.25rem] pb-[2.125rem] tab:pt-20 tab:pb-11">
      <div className="row tab:!items-center">
        <Heading>
          Let’s build it <span className="hot">together</span>
        </Heading>
        <Link href="/contact" className="btn">
          Start a project
          <Icon name="out" />
        </Link>
      </div>
      <hr className="my-[2.125rem] border-white/15 tab:my-[3.25rem]" />
      <div className="grid grid-cols-2 gap-x-5 gap-y-[2.125rem] desk:grid-cols-[1.7fr_1fr_1.1fr_1.1fr] desk:gap-[3.125rem]">
        <div className="col-span-2 desk:col-span-1">
          <Image
            src="/brand/logo-on-dark.svg"
            alt="Freelance Factory"
            width={236}
            height={66}
            className="mb-[1.375rem] h-14 w-auto tab:h-[4.125rem]"
            unoptimized
          />
          <p className="max-w-[20.625rem]">
            Freelance website, app and software developers and video editors in {place}, working as one team.
          </p>
        </div>
        {column("Pages", pages)}
        {column(
          "Services",
          services.map((s) => ({ href: `/services/${s.slug}`, label: s.full })),
        )}
        {column("Contact", contacts, true)}
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-[1rem] text-cloud tab:mt-11 tab:flex-row tab:items-center tab:justify-between">
        <span>© 2026 {site.name}</span>
        <MotionButton />
        <span>Made by us, of course</span>
      </div>
    </footer>
  );
}
