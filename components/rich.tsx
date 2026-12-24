import Link from "next/link";
import type { ReactNode } from "react";

/** Turns [words](link) into a link */
function rich(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!m) return part;
    if (/^\/(?!\/)/.test(m[2]))
      return (
        <Link key={i} href={m[2]}>
          {m[1]}
        </Link>
      );
    if (/^(https?:\/\/|mailto:|tel:)/i.test(m[2]))
      return (
        <a key={i} href={m[2]} target="_blank" rel="noopener">
          {m[1]}
        </a>
      );
    return m[1];
  });
}

const cells = (line: string) =>
  line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

/** Plain text from the admin page as paragraphs, points and tables */
export function Body({ text, label }: { text: string; label: string }) {
  const groups: { kind: "p" | "ul" | "table"; lines: string[] }[] = [];
  let fresh = true;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      fresh = true;
      continue;
    }
    const kind = /^[-*•]\s/.test(line) ? "ul" : /^\|.*\|$/.test(line) ? "table" : "p";
    const last = groups.at(-1);
    if (last?.kind === kind && (kind !== "p" || !fresh)) last.lines.push(line);
    else groups.push({ kind, lines: [line] });
    fresh = false;
  }
  return groups.map(({ kind, lines }, g) => {
    if (kind === "p") return <p key={g}>{rich(lines.join(" "))}</p>;
    if (kind === "ul")
      return (
        <ul key={g}>
          {lines.map((l, i) => (
            <li key={i}>{rich(l.replace(/^[-*•]\s+/, ""))}</li>
          ))}
        </ul>
      );
    const [head, ...rows] = lines.map(cells).filter((r) => !r.every((c) => /^:?-+:?$/.test(c)));
    if (!head) return null;
    return (
      <div key={g} className="table-wrap" tabIndex={0} role="region" aria-label={label}>
        <table>
          <thead>
            <tr>
              {head.map((h, i) =>
                h ? (
                  <th key={i} scope="col">
                    {rich(h)}
                  </th>
                ) : (
                  <td key={i} />
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, n) => (
              <tr key={n}>
                {r.map((c, i) =>
                  i ? (
                    <td key={i}>{rich(c)}</td>
                  ) : (
                    <th key={i} scope="row">
                      {rich(c)}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}
