"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "./icons";

const KEY = "idea";

/** One line on the home page. It carries the text to the contact page. */
export function IdeaField() {
  const router = useRouter();
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const idea = String(new FormData(e.currentTarget).get("idea") ?? "").trim();
    try {
      sessionStorage.setItem(KEY, idea);
    } catch {
      // The visitor can type it again on the next page.
    }
    router.push("/contact");
  };
  return (
    <form className="field" onSubmit={send}>
      <i>
        <Icon name="chat" />
      </i>
      <input name="idea" aria-label="Tell us your idea" placeholder="Tell us your idea" autoComplete="off" />
      <button className="btn">Send idea</button>
    </form>
  );
}

type Props = { services: string[]; whatsapp: string; email: string };

/** Opens WhatsApp or the visitor's mail app with the message ready. Nothing is stored on the site. */
export function ContactForm({ services, whatsapp, email }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const idea = sessionStorage.getItem(KEY);
      const box = form.current?.elements.namedItem("idea");
      if (idea && box instanceof HTMLTextAreaElement && !box.value) box.value = idea;
      sessionStorage.removeItem(KEY);
    } catch {
      // Nothing to bring over.
    }
  }, []);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const picked = data.getAll("service").join(", ");
    const text = [`Hi Freelance Factory, I am ${name}.`, picked && `I need: ${picked}`, String(data.get("idea")).trim()]
      .filter(Boolean)
      .join("\n\n");
    const by = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (by === "whatsapp" && whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setNote("WhatsApp is open with your message. Press send there.");
    } else if (by === "email" && email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Project idea from ${name}`)}&body=${encodeURIComponent(text)}`;
      setNote("Your mail app is open with your message. Press send there.");
    } else {
      setNote(
        `This button starts working when the ${by === "email" ? "email address" : "WhatsApp number"} is added to the site.`,
      );
    }
  };

  const both = !whatsapp && !email;
  return (
    <form ref={form} onSubmit={send} className="grid gap-7">
      <label className="grid gap-2">
        <span className="font-semibold">Your name</span>
        <input className="input" name="name" required autoComplete="name" />
      </label>
      <fieldset>
        <legend className="mb-3 font-semibold">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <label
              key={s}
              className="pick cursor-pointer select-none has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-orange-deep"
            >
              <input type="checkbox" name="service" value={s} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-2">
        <span className="font-semibold">Your idea</span>
        <textarea
          className="input"
          name="idea"
          rows={5}
          required
          placeholder="What do you want to make, and who is it for?"
        />
      </label>
      <div className="flex flex-wrap gap-3">
        {(whatsapp || both) && (
          <button className="btn" value="whatsapp">
            Send on WhatsApp
          </button>
        )}
        {(email || both) && (
          <button className={`btn ${whatsapp || both ? "btn-line" : ""}`} value="email">
            Send by email
          </button>
        )}
      </div>
      <p role="status" className="min-h-[1.5em] font-medium">
        {note}
      </p>
    </form>
  );
}
