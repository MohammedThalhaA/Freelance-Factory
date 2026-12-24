import Link from "next/link";
import { PageHead } from "@/components/cards";
import { Shell } from "@/components/shell";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <div className="pb-28">
        <PageHead lead="The link may be old, or the page has moved. Go back home, or see what we have made.">
          This page <span className="hot">is not here</span>
        </PageHead>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Go home
          </Link>
          <Link href="/work" className="btn btn-line">
            See our work
          </Link>
        </div>
      </div>
    </Shell>
  );
}
