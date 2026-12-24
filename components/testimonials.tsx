import Image from "next/image";
import type { Review } from "@/lib/reviews";
import { Slides } from "./slides";

/** The client's photo, or the first letters of the name */
export function Face({ name, image }: { name: string; image?: string }) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => Array.from(word)[0].toUpperCase());
  return (
    <span className="face" aria-hidden="true">
      {image ? <Image src={image} alt="" width={160} height={160} sizes="80px" /> : letters}
    </span>
  );
}

export function QuoteMark() {
  return (
    <svg viewBox="0 0 46 36" fill="currentColor" aria-hidden="true">
      <path d="M0 24C0 10 7 2 18 0l2 5c-6 2-9 6-9 10h8v21H0zM26 24C26 10 33 2 44 0l2 5c-6 2-9 6-9 10h8v21H26z" />
    </svg>
  );
}

/** One testimonial, on the home page and beside the form on the admin page */
export function Testimonial({ review: r }: { review: Omit<Review, "slug"> }) {
  return (
    <figure className="said">
      {r.sample ? <span className="chip sample">Sample</span> : <span className="chip">{r.service}</span>}
      <blockquote>{r.quote}</blockquote>
      <figcaption>
        <Face name={r.name} image={r.image} />
        <span>
          <strong>{r.name}</strong>
          {r.role}
        </span>
      </figcaption>
      <QuoteMark />
    </figure>
  );
}

export function Testimonials({ reviews }: { reviews: Review[] }) {
  return (
    <Slides label="What our clients say" one="testimonial">
      {reviews.map((r) => (
        <Testimonial key={r.slug} review={r} />
      ))}
    </Slides>
  );
}
