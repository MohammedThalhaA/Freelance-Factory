"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Icon } from "@/components/icons";
import type { Kind } from "@/lib/database";
import { move, remove, type Result } from "../actions";

type Props = { kind: Kind; slug: string; title: string; page?: string; first: boolean; last: boolean };

/** Move, look at and delete one card. The card itself opens the form to change it. */
export function CardButtons({ kind, slug, title, page, first, last }: Props) {
  const router = useRouter();
  const box = useRef<HTMLDialogElement>(null);
  const [busy, start] = useTransition();
  const [error, setError] = useState<string>();

  const run = (action: () => Promise<Result>, then?: () => void) =>
    start(async () => {
      const result = await action().catch(() => ({ error: "No connection. Try again." }));
      setError(result.error);
      if (!result.error) then?.();
    });

  return (
    <div className="card-buttons" aria-busy={busy}>
      <button
        type="button"
        className="arrow"
        aria-label={`Move ${title} forward`}
        disabled={busy || first}
        onClick={() => run(() => move(kind, slug, -1))}
      >
        <Icon name="left" />
      </button>
      <button
        type="button"
        className="arrow next"
        aria-label={`Move ${title} back`}
        disabled={busy || last}
        onClick={() => run(() => move(kind, slug, 1))}
      >
        <Icon name="right" />
      </button>
      {busy && <span className="gear" />}
      <span className="grow" />
      {page && (
        <a href={page} target="_blank" className="pick" aria-label={`View ${title} on the site`}>
          View
        </a>
      )}
      <button
        type="button"
        className="pick"
        aria-label={`Delete ${title}`}
        disabled={busy}
        onClick={() => box.current?.showModal()}
      >
        Delete
      </button>
      {error && (
        <p role="alert" className="admin-error">
          {error}
        </p>
      )}
      <dialog
        ref={box}
        aria-labelledby={`delete-${slug}`}
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
      >
        <div>
          <h2 id={`delete-${slug}`}>
            Delete <span className="hot">{title}</span>?
          </h2>
          <p>It goes away from the site. To keep it for later, open it and switch on “Hide from the site”.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              className="btn"
              data-delete
              onClick={() => {
                box.current?.close();
                run(
                  () => remove(kind, slug),
                  () => router.push(`/admin?show=${kind}&done=deleted`),
                );
              }}
            >
              Delete
            </button>
            <button type="button" className="btn btn-line" onClick={() => box.current?.close()}>
              Keep it
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
