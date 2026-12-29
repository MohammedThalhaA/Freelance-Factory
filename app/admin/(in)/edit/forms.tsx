"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { robotOf } from "@/components/maker";
import { Testimonial } from "@/components/testimonials";
import type { Kind } from "@/lib/database";
import { walls } from "@/lib/admin/walls";
import type { Post, Section } from "@/lib/posts";
import type { Review } from "@/lib/reviews";
import type { Member } from "@/lib/team";
import type { Work } from "@/lib/work";
import { save } from "../../actions";

/** Makes a photo smaller before it is sent, so phone photos of any size work */
async function smaller(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const pen = canvas.getContext("2d")!;
  // White behind see-through pictures, for browsers that can only make a JPG
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const make = (type: string) => new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.86));
  let blob = await make("image/webp");
  if (blob?.type !== "image/webp") blob = await make("image/jpeg");
  if (!blob) throw new Error("no picture");
  return new File([blob], "picture", { type: blob.type });
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="edit-field" data-in="soft">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

/** Slides like a light switch */
function Switch({ name, on, children }: { name: string; on?: boolean; children: ReactNode }) {
  return (
    <label className="switch">
      <input type="checkbox" name={name} defaultChecked={on} />
      <i />
      {children}
    </label>
  );
}

function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="ask" data-in="soft">
      <summary>
        {title}
        <Icon name="plus" />
      </summary>
      {children}
    </details>
  );
}

/** What the card beside the form shows */
type Look = { title: string; line: string; service: string; wall?: string; quote?: string; nophoto?: boolean };

type ShellProps = {
  kind: Kind;
  was: string;
  image?: string;
  hidden?: boolean;
  shape: string;
  look: Look;
  /** Reads the card's words from the form, each time something changes */
  read: (form: FormData) => Look;
  /** Adds what the plain fields do not hold */
  extra?: (form: FormData) => void;
  side: (fresh: boolean) => ReactNode;
  /** Draws the whole card itself. The picture is then a small photo that may be left out. */
  card?: (look: Look, photo?: string) => ReactNode;
  /** The picture while there is no photo */
  robot?: (service: string) => string;
  children: ReactNode;
};

function FormShell({
  kind,
  was,
  image,
  hidden,
  shape,
  look: start,
  read,
  extra,
  side,
  card,
  robot,
  children,
}: ShellProps) {
  const router = useRouter();
  const [busy, saving] = useTransition();
  const [error, setError] = useState<string>();
  const [picture, setPicture] = useState<{ file: File; url: string }>();
  const [look, setLook] = useState(start);
  const [over, setOver] = useState(false);
  const changed = useRef(false);

  // Asks before unsaved changes are lost, also when a link on the page is used
  useEffect(() => {
    const ask = (e: BeforeUnloadEvent) => {
      if (changed.current) e.preventDefault();
    };
    const onLink = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || !changed.current) return;
      if (window.confirm("Leave without saving?")) changed.current = false;
      else {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener("beforeunload", ask);
    document.addEventListener("click", onLink, true);
    return () => {
      window.removeEventListener("beforeunload", ask);
      document.removeEventListener("click", onLink, true);
    };
  }, []);
  useEffect(() => () => void (picture && URL.revokeObjectURL(picture.url)), [picture]);

  const choose = async (file?: File) => {
    if (!file) return;
    try {
      const small = await smaller(file);
      setPicture({ file: small, url: URL.createObjectURL(small) });
      setError(undefined);
      changed.current = true;
    } catch {
      setError("This picture cannot be opened. Choose a JPG, PNG or WebP picture.");
    }
  };

  const photo = picture?.url ?? (look.nophoto ? undefined : image);
  const shown = photo ?? robot?.(look.service);
  const wall = walls.find((w) => w.wall === look.wall);
  return (
    <form
      className="admin-form"
      onChange={(e) => {
        changed.current = true;
        setLook(read(new FormData(e.currentTarget)));
      }}
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        if (picture) form.set("picture", picture.file);
        extra?.(form);
        saving(async () => {
          const result = await save(kind, was, form).catch(() => ({ error: "No connection. Nothing was saved." }));
          setError(result?.error);
          if (result?.error) return;
          changed.current = false;
          router.push(`/admin?show=${kind}&done=saved`);
        });
      }}
    >
      <div className="edit-fields">{children}</div>

      <aside className="dark edit-side" data-in="soft" aria-label="Picture and saving">
        {card && (
          <div className="edit-quote" aria-hidden="true">
            {card(look, shown)}
          </div>
        )}
        <label
          className={card ? "edit-photo" : "edit-picture"}
          data-over={over || undefined}
          data-person={robot && ""}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            void choose(e.dataTransfer.files[0]);
          }}
        >
          <input
            type="file"
            className="sr-only"
            aria-label="Picture"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => void choose(e.currentTarget.files?.[0])}
          />
          {card ? (
            <span className="btn btn-line">
              {shown ? "Change the photo" : "Add a photo"}
              <Icon name="plus" />
            </span>
          ) : (
            <span
              className="notch"
              data-tilt
              data-empty={!shown || undefined}
              data-robot={(robot && !photo) || undefined}
            >
              {shown ? (
                <Image key={shown} src={shown} alt="The chosen picture" width={1080} height={1040} unoptimized />
              ) : (
                <b>Choose a picture</b>
              )}
              <span className="cut" />
              <span className="go">
                <Icon name="plus" />
              </span>
            </span>
          )}
          <small>
            {!card && (shown ? "Press the picture to change it. " : "Press here, or drop a picture. ")}
            {shape}
          </small>
        </label>
        {!card && (
          <div
            className="edit-look"
            style={
              wall && ({ "--wall": wall.wall, "--on-wall": wall.text === "ink" ? "#1b1e29" : "#fff" } as CSSProperties)
            }
            aria-hidden="true"
          >
            <span className="chip">{look.service}</span>
            <strong>{look.title || "Your title"}</strong>
            {look.line && <p>{look.line}</p>}
          </div>
        )}

        {side(Boolean(picture))}
        <Switch name="hidden" on={hidden}>
          Hide from the site
        </Switch>

        <div className="edit-save">
          {error && (
            <p role="alert" className="admin-error">
              {error}
            </p>
          )}
          <button className="btn" disabled={busy}>
            {busy ? (
              <>
                <span className="gear" /> Saving
              </>
            ) : (
              <>
                Save
                <Icon name="out" />
              </>
            )}
          </button>
        </div>
      </aside>
    </form>
  );
}

function Services({ services, value }: { services: string[]; value?: string }) {
  return (
    <fieldset data-in="soft">
      <legend className="mb-3 font-semibold">Service</legend>
      <div className="flex flex-wrap gap-2">
        {services.map((s, i) => (
          <label
            key={s}
            className="pick cursor-pointer select-none has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-orange-deep"
          >
            <input
              type="radio"
              name="service"
              value={s}
              defaultChecked={value ? s === value : i === 0}
              className="sr-only"
            />
            {s}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const text = (form: FormData, name: string) => String(form.get(name) ?? "");

export function WorkForm({ item, services }: { item?: Work; services: string[] }) {
  return (
    <FormShell
      kind="work"
      was={item?.slug ?? ""}
      image={item?.image}
      hidden={item?.hidden}
      shape="A square one looks best."
      look={{
        title: item ? `${item.name}, ${item.what}` : "",
        line: item?.line ?? "",
        service: item?.service ?? services[0],
      }}
      read={(form) => ({
        title: [text(form, "name"), text(form, "what")].filter(Boolean).join(", "),
        line: text(form, "line"),
        service: text(form, "service"),
      })}
      side={() => (
        <Switch name="sample" on={item?.sample}>
          A sample, not a client job
        </Switch>
      )}
    >
      <Field label="Name">
        <input className="input" name="name" defaultValue={item?.name} maxLength={60} required />
      </Field>
      <Services services={services} value={item?.service} />
      <Field label="What it is" hint="For example: a website for a pottery studio">
        <input className="input" name="what" defaultValue={item?.what} maxLength={90} required />
      </Field>
      <Field label="One line" hint="Shown under the picture on the home page">
        <input className="input" name="line" defaultValue={item?.line} maxLength={160} required />
      </Field>
      <Field label="About the project">
        <textarea className="input" name="text" rows={4} defaultValue={item?.text} maxLength={700} required />
      </Field>
      <Field label="Points" hint="One on each line. Three is a good number.">
        <textarea
          className="input"
          name="points"
          rows={4}
          defaultValue={item?.points.join("\n")}
          maxLength={1200}
          required
        />
      </Field>
      <Field label="Link, if people can open it" hint="Starts with https://">
        <input className="input" name="link" type="url" defaultValue={item?.link} maxLength={500} />
      </Field>
      {item && <input type="hidden" name="slug" value={item.slug} />}
    </FormShell>
  );
}

export function ReviewForm({ item, services }: { item?: Review; services: string[] }) {
  return (
    <FormShell
      kind="reviews"
      was={item?.slug ?? ""}
      image={item?.image}
      hidden={item?.hidden}
      shape="Without a photo the card shows the first letters of the name."
      look={{
        title: item?.name ?? "",
        line: item?.role ?? "",
        service: item?.service ?? services[0],
        quote: item?.quote ?? "",
      }}
      read={(form) => ({
        title: text(form, "name"),
        line: text(form, "role"),
        service: text(form, "service"),
        quote: text(form, "quote"),
        nophoto: form.get("nophoto") === "on",
      })}
      card={(look, photo) => (
        <Testimonial
          review={{
            name: look.title || "Client name",
            role: look.line,
            service: look.service,
            quote: look.quote || "Their words come here.",
            image: photo,
          }}
        />
      )}
      side={(fresh) => !fresh && item?.image && <Switch name="nophoto">Remove the photo</Switch>}
    >
      <Field label="What the client said" hint="At most 400 letters. Two or three sentences read best.">
        <textarea className="input" name="quote" rows={5} defaultValue={item?.quote} maxLength={400} required />
      </Field>
      <Field label="Name">
        <input className="input" name="name" defaultValue={item?.name} maxLength={60} required />
      </Field>
      <Field label="Who they are" hint="For example: owner of a bakery in Madurai">
        <input className="input" name="role" defaultValue={item?.role} maxLength={90} />
      </Field>
      <Services services={services} value={item?.service} />
    </FormShell>
  );
}

export function MemberForm({ item, services }: { item?: Member; services: string[] }) {
  return (
    <FormShell
      kind="team"
      was={item?.slug ?? ""}
      image={item?.image}
      hidden={item?.hidden}
      robot={robotOf}
      shape="It stands like this on the site. An upright photo looks best. Without one the robot stands there."
      look={{ title: item?.name || "Their name", line: item?.text ?? "", service: item?.service ?? services[0] }}
      read={(form) => ({
        title: text(form, "name") || "Their name",
        line: text(form, "text"),
        service: text(form, "service"),
        nophoto: form.get("nophoto") === "on",
      })}
      side={(fresh) => !fresh && item?.image && <Switch name="nophoto">Remove the photo</Switch>}
    >
      <Field label="Name">
        <input className="input" name="name" defaultValue={item?.name} maxLength={60} required />
      </Field>
      <Services services={services} value={item?.service} />
      <Field label="What they do" hint="For example: designs and builds your site">
        <input className="input" name="text" defaultValue={item?.text} maxLength={90} required />
      </Field>
    </FormShell>
  );
}

type Part = Section & { id: number };

export function PostForm({
  item,
  services,
  author,
  today,
}: {
  item?: Post;
  services: string[];
  author: string;
  today: string;
}) {
  const [parts, setParts] = useState<Part[]>(() =>
    (item?.sections ?? [{ heading: "", body: "" }]).map((s, id) => ({ ...s, id })),
  );
  const [first] = useState(parts.length);
  const next = useRef(first);
  const edit = (id: number, to: Partial<Part>) =>
    setParts((all) => all.map((p) => (p.id === id ? { ...p, ...to } : p)));
  const shift = (i: number, by: number) =>
    setParts((all) => {
      const list = [...all];
      [list[i], list[i + by]] = [list[i + by], list[i]];
      return list;
    });
  const painted = walls.some((w) => w.wall === item?.wall) ? item?.wall : walls[0].wall;

  return (
    <FormShell
      kind="posts"
      was={item?.slug ?? ""}
      image={item?.image}
      hidden={item?.hidden}
      shape="A square or upright one looks best."
      look={{
        title: item?.title ?? "",
        line: "",
        service: item?.service ?? services[0],
        wall: item?.wide ? undefined : painted,
      }}
      read={(form) => ({
        title: text(form, "title"),
        line: "",
        service: text(form, "service"),
        wall: text(form, "wall") || undefined,
      })}
      extra={(form) =>
        form.set("sections", JSON.stringify(parts.map(({ heading, body, pair }) => ({ heading, body, pair }))))
      }
      side={(fresh) =>
        (fresh || !item?.wide) && (
          <fieldset className="walls">
            <legend>Colour behind the title</legend>
            {walls.map((w) => (
              <label key={w.wall} style={{ "--wall": w.wall } as CSSProperties}>
                <input type="radio" name="wall" value={w.wall} defaultChecked={w.wall === painted} />
                <i />
                {w.name}
              </label>
            ))}
          </fieldset>
        )
      }
    >
      <Field label="Title">
        <input className="input" name="title" defaultValue={item?.title} maxLength={120} required />
      </Field>
      <Services services={services} value={item?.service} />
      <Field label="First lines" hint="Two or three sentences. They stand under the title.">
        <textarea className="input" name="intro" rows={4} defaultValue={item?.intro} maxLength={600} required />
      </Field>

      <section className="admin-parts" aria-labelledby="parts-title">
        <h2 id="parts-title">
          Parts of the <span className="hot">post</span>
        </h2>
        <Fold title="How to make points, links and tables">
          <ul className="writing">
            <li>An empty line starts a new paragraph.</li>
            <li>
              A line that starts with <code>-</code> becomes a point.
            </li>
            <li>
              <code>[our work](/work)</code> or <code>[words](https://link)</code> becomes a link.
            </li>
            <li>
              <code>| one | two |</code> becomes a row of a table. The first row is the heading.
            </li>
          </ul>
        </Fold>
        <ol>
          {parts.map((p, i) => (
            <li key={p.id} data-in="rise">
              <em />
              <div>
                <header>
                  <h3>Part {i + 1}</h3>
                  <button
                    type="button"
                    className="arrow"
                    aria-label={`Move part ${i + 1} up`}
                    disabled={i === 0}
                    onClick={() => shift(i, -1)}
                  >
                    <Icon name="up" />
                  </button>
                  <button
                    type="button"
                    className="arrow next"
                    aria-label={`Move part ${i + 1} down`}
                    disabled={i === parts.length - 1}
                    onClick={() => shift(i, 1)}
                  >
                    <Icon name="down" />
                  </button>
                  <button
                    type="button"
                    className="pick"
                    aria-label={`Remove part ${i + 1}`}
                    disabled={parts.length === 1}
                    onClick={() => {
                      if ((!p.heading && !p.body) || window.confirm(`Remove part ${i + 1}?`))
                        setParts((all) => all.filter((x) => x.id !== p.id));
                    }}
                  >
                    Remove
                  </button>
                </header>
                <label className="edit-field">
                  <span>Heading</span>
                  <input
                    className="input"
                    value={p.heading}
                    onChange={(e) => edit(p.id, { heading: e.target.value })}
                    maxLength={160}
                    autoFocus={p.id >= first}
                    required
                  />
                </label>
                <label className="edit-field">
                  <span>Text</span>
                  <textarea
                    className="input"
                    rows={Math.min(16, Math.max(5, p.body.split("\n").length + 2))}
                    value={p.body}
                    onChange={(e) => edit(p.id, { body: e.target.value })}
                    required
                  />
                </label>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={Boolean(p.pair)}
                    onChange={(e) => edit(p.id, { pair: e.target.checked })}
                  />
                  <i />
                  Half width. Use it on two parts in a row to put them side by side.
                </label>
              </div>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="btn btn-line"
          onClick={() => setParts((all) => [...all, { id: next.current++, heading: "", body: "" }])}
        >
          Add a part
          <Icon name="plus" />
        </button>
      </section>

      <Fold title="Google, author and page address">
        <div className="edit-more">
          <Field label="Title on Google" hint="Empty: the title of the post">
            <input className="input" name="seoTitle" defaultValue={item?.seoTitle} maxLength={120} />
          </Field>
          <Field label="Text on Google" hint="Empty: the first lines. About 150 letters is best.">
            <textarea className="input" name="description" rows={3} defaultValue={item?.description} maxLength={300} />
          </Field>
          <Field label="What the picture shows" hint="For people who cannot see it, and for Google">
            <input className="input" name="imageAlt" defaultValue={item?.imageAlt} maxLength={200} />
          </Field>
          <Field label="Written by">
            <input className="input" name="author" defaultValue={item?.author ?? author} maxLength={60} />
          </Field>
          <Field label="Date">
            <input className="input" name="date" type="date" defaultValue={item?.date ?? today} />
          </Field>
          <Field
            label="Page address, after /blog/"
            hint={
              item
                ? "Old links to this post stop working when you change this."
                : "Empty: made from the title. For a Tamil title, write it here in English letters."
            }
          >
            <input className="input" name="slug" defaultValue={item?.slug} maxLength={80} />
          </Field>
        </div>
      </Fold>
    </FormShell>
  );
}
