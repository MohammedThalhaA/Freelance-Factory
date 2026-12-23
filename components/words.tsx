import {
  Children,
  cloneElement,
  isValidElement,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";

/** Puts every word in its own box, so words can move one after another. The text itself stays the same. */
function split(children: ReactNode, count: { n: number }): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === "string" || typeof child === "number")
      return String(child)
        .split(/(\s+)/)
        .map((part, i) =>
          part.trim() ? (
            <span key={i} className="w">
              <span style={{ "--i": count.n++ } as CSSProperties}>{part}</span>
            </span>
          ) : (
            part
          ),
        );
    if (isValidElement<{ children?: ReactNode }>(child) && child.props.children != null)
      return cloneElement(child, undefined, split(child.props.children, count));
    return child;
  });
}

type Props = ComponentPropsWithoutRef<"h2"> & {
  as?: "h1" | "h2" | "h3";
  /** Plays as soon as it is on the page. Otherwise it waits until it is scrolled into view. */
  now?: boolean;
};

/** A heading whose words flip up into place */
export function Heading({ as: Tag = "h2", now, children, ...rest }: Props) {
  return (
    <Tag data-in="words" data-now={now ? "" : undefined} {...rest}>
      {split(children, { n: 0 })}
    </Tag>
  );
}

/** A paragraph that fills with colour word by word as the visitor scrolls */
export function ReadAlong({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`read ${className ?? ""}`} data-scrub="read" style={{ "--n": words.length } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {w}
          {i < words.length - 1 && " "}
        </span>
      ))}
    </p>
  );
}
