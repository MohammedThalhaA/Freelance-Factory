import type { ReactNode } from "react";
import { Shell } from "@/components/shell";

/**
 * Saving on /admin shows at once on the site it was saved from. Another copy of the site,
 * for example the one on your computer, looks for changes every 5 minutes.
 */
export const revalidate = 300;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>;
}
