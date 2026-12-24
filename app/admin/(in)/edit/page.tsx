import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/cards";
import { Icon } from "@/components/icons";
import { mustBeLoggedIn } from "@/lib/admin/auth";
import { readList } from "@/lib/database";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { PostForm, ReviewForm, WorkForm } from "./forms";

export default async function EditPage({ searchParams }: PageProps<"/admin/edit">) {
  await mustBeLoggedIn();
  const { kind, slug } = await searchParams;
  if (kind !== "work" && kind !== "posts" && kind !== "reviews") notFound();
  const names = services.map((s) => s.name);
  const find = <T extends { slug: string }>(list: T[]) => {
    const item = list.find((x) => x.slug === slug);
    if (slug && !item) notFound();
    return item;
  };
  const project = kind === "work" ? find(await readList("work")) : undefined;
  const post = kind === "posts" ? find(await readList("posts")) : undefined;
  const review = kind === "reviews" ? find(await readList("reviews")) : undefined;

  return (
    <div key={`${kind} ${slug}`}>
      <Link href={`/admin?show=${kind}`} className="edit-back">
        <Icon name="left" />
        {{ work: "All projects", posts: "All posts", reviews: "All testimonials" }[kind]}
      </Link>
      {kind === "work" && (
        <>
          <PageHead lead="The card beside the form shows your changes as you type.">
            {project ? "Change" : "Add a"} <span className="hot">{project?.name ?? "project"}</span>
          </PageHead>
          <WorkForm item={project} services={names} />
        </>
      )}
      {kind === "posts" && (
        <>
          <PageHead lead="The card beside the form shows the title and its colour as you type.">
            {post ? "Change your" : "Write a"} <span className="hot">post</span>
          </PageHead>
          <PostForm
            item={post}
            services={names}
            author={site.name}
            today={new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })}
          />
        </>
      )}
      {kind === "reviews" && (
        <>
          <PageHead lead="Use the client’s own words, and ask them before you put it on the site.">
            {review ? "Change the" : "Add a"} <span className="hot">testimonial</span>
          </PageHead>
          <ReviewForm item={review} services={names} />
        </>
      )}
    </div>
  );
}
