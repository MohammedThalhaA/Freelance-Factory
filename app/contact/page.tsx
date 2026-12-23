import Image from "next/image";
import { PageHead } from "@/components/cards";
import { Data } from "@/components/data";
import { ContactForm } from "@/components/forms";
import { pageMeta, trail } from "@/lib/seo";
import { services } from "@/lib/services";
import { contacts, place, site } from "@/lib/site";
import { Heading } from "@/components/words";

export const metadata = pageMeta(
  "/contact",
  "Contact: Get a Price for Your Project",
  `Tell our freelance developers and video editors in ${place} about your website, app, software or video. You get the full price before any work starts.`,
);

export default function ContactPage() {
  return (
    <>
      <PageHead lead="Write it the way you would tell a friend. No technical words needed.">
        Tell us <span className="hot">your idea</span>
      </PageHead>
      <div className="grid gap-12 px-(--pad) pt-10 pb-[4.75rem] tab:pt-16 tab:pb-28 desk:grid-cols-[1.3fr_1fr] desk:gap-[4.5rem]">
        <ContactForm services={services.map((s) => s.name)} whatsapp={site.whatsapp} email={site.email} />
        <aside
          data-in="soft"
          className="dark relative overflow-hidden px-8 pt-10 desk:min-h-[38.75rem] desk:px-11 desk:pt-12"
        >
          <Heading className="!text-[clamp(1.875rem,2.6vw,2.375rem)]">
            What happens <span className="hot">next</span>
          </Heading>
          <ol data-in="list" className="mt-6 grid gap-4 text-cloud">
            <li>1. We read your idea and ask a few questions.</li>
            <li>2. You get the steps, the date and the full price.</li>
            <li>3. Work starts only after you say yes.</li>
          </ol>
          <ul className="mt-8 border-t border-white/15 pt-5">
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="inline-block py-2 font-medium hover:text-orange">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <Image
            src="/images/robot-peace.webp"
            alt=""
            width={1303}
            height={1498}
            sizes="300px"
            className="mx-auto -mb-24 mt-6 w-[16.875rem]"
          />
        </aside>
      </div>
      <Data value={trail(["Contact", "/contact"])} />
    </>
  );
}
