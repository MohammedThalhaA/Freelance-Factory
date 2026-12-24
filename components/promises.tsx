import { Slides } from "./slides";

const promises = [
  {
    title: "Talk to the maker",
    text: "You speak with the person who is building your project, not a middle person.",
    icon: <path d="M10 14h76v54H48L26 86V68H10z" />,
  },
  {
    title: "Price first",
    text: "You agree to the full price before any work begins. If the plan changes, we talk about it first.",
    icon: (
      <>
        <path d="M50 8 88 14 92 52 52 90 10 48z" />
        <circle cx="70" cy="32" r="7" />
      </>
    ),
  },
  {
    title: "The files are yours",
    text: "When it is done and paid, everything belongs to you.",
    icon: <path d="M10 24h30l10 12h40v48H10z" />,
  },
];

/** Stands on the home page only when there is no testimonial at all, not even a sample */
export function Promises() {
  return (
    <Slides label="Our promises" one="promise">
      {promises.map((p) => (
        <div key={p.title}>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <svg
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth={7}
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {p.icon}
          </svg>
        </div>
      ))}
    </Slides>
  );
}
