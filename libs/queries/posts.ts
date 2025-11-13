import { postRepository } from "@/repositories/posts";
import { notFound } from "next/navigation";
import { cache } from "react";

export const findAllPublicPostCached = cache(async () => {
  return await postRepository.findAllPublic();
});

export const findBySlugPublicPostCached = cache(async (slug: string) => {
  const post = await postRepository.findBySlug(slug).catch(() => undefined);

  if (!post) notFound();

  return post;
});
