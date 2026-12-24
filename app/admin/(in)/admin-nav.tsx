"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Icon } from "@/components/icons";
import { TopBar } from "@/components/nav";
import { leave } from "../actions";

const lists = [
  { href: "/admin", label: "Projects" },
  { href: "/admin?show=posts", label: "Blogs" },
  { href: "/admin?show=reviews", label: "Testimonials" },
  { href: "/admin?show=team", label: "Team" },
];

export function AdminNav() {
  const path = usePathname();
  const params = useSearchParams();
  const kind = params.get(path === "/admin/edit" ? "kind" : "show");
  const now = (lists.find((l) => l.href.endsWith(`=${kind}`)) ?? lists[0]).href;
  return (
    <TopBar
      left={lists}
      right={[{ href: "/", label: "See the site", out: true }]}
      here={(href) => (href === now ? "page" : undefined)}
      home={{ href: "/admin", label: "Admin, all projects" }}
      action={(place) => (
        <form action={leave} className="log-out">
          <button className={place === "bar" ? "cta" : "btn menu-cta"}>
            Log out
            {place === "menu" && <Icon name="out" />}
          </button>
        </form>
      )}
    />
  );
}
