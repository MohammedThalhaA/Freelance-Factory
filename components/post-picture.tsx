import { getImageProps } from "next/image";
import type { Post } from "@/lib/posts";

/** The wide picture on computers and the square one on phones. Only one of them is loaded. */
export function PostPicture({ post }: { post: Post }) {
  const load = { alt: post.imageAlt, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const wide = post.wide && getImageProps({ ...load, src: post.wide, width: 2580, height: 1080 }).props;
  const { alt, ...square } = getImageProps({ ...load, src: post.image, width: 1054, height: 1020 }).props;
  return (
    <picture>
      {wide && <source media="(min-width: 75rem)" srcSet={wide.srcSet} sizes={wide.sizes} width={2580} height={1080} />}
      <img alt={alt} {...square} />
    </picture>
  );
}
