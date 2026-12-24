import Link from "next/link";
import type { CSSProperties } from "react";
import { serviceByName } from "@/lib/services";
import type { Member } from "@/lib/team";
import { Notch } from "./cards";

const robots: Record<string, string> = {
  Website: "/images/maker-website.webp",
  App: "/images/maker-app.webp",
  Software: "/images/maker-software.webp",
  "Video editing": "/images/maker-video.webp",
};
export const robotOf = (service: string) => robots[service] ?? "/images/robot-hello.webp";

/** One person of the team on the home page */
export function Maker({ member: m, i }: { member: Member; i: number }) {
  return (
    <Link
      data-in="card"
      data-photo={m.image ? "" : undefined}
      style={{ "--i": i % 4 } as CSSProperties}
      href={`/services/${serviceByName(m.service).slug}`}
      className="maker block"
    >
      <Notch
        src={m.image ?? robotOf(m.service)}
        tilt
        alt=""
        sizes="(min-width: 1200px) 300px, 50vw"
        style={{ background: i % 2 ? "var(--color-peach)" : "var(--color-steel)" }}
      />
      <span className="chip mt-3.5 mb-2 max-tab:!px-3 max-tab:!py-1.5 max-tab:!text-[0.875rem] tab:mt-6 tab:mb-3.5">
        {m.service}
      </span>
      <h3 className="text-[1.3125rem] tab:text-[1.6875rem]">{m.name || m.text}</h3>
      {m.name && <p className="mt-1.5 text-soft max-tab:text-[0.9375rem] max-tab:leading-[1.4]">{m.text}</p>}
    </Link>
  );
}
