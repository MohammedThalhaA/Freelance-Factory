"use client";

import Link from "next/link";
import { PageHead } from "@/components/cards";
import { Icon } from "@/components/icons";

export default function AdminError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="pb-28">
      <PageHead lead="The database did not answer. Your projects and posts are safe. Wait a moment and try again.">
        This did not <span className="hot">open</span>
      </PageHead>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <button className="btn" onClick={() => retry()}>
          Try again
          <Icon name="out" />
        </button>
        <Link href="/" className="btn btn-line">
          See the site
        </Link>
      </div>
    </div>
  );
}
