import DateTime from "@/components/DateTime";
import PostHeading from "@/components/PostHeading";
import SafeMarkDown from "@/components/SafeMarkDown";
import { findBySlugPublicPostCached } from "@/libs/queries/posts";
import { Metadata } from "next";
import Image from "next/image";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;

  const post = await findBySlugPublicPostCached(slug);

  return {
    title: post.title,
    description: post.excerpt,
  };
};

export default async function PostPageSlug({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await findBySlugPublicPostCached(slug);

  return (
    <article>
      <header>
        <Image
          src={post.coverImageUrl}
          alt={post.title}
          width={600}
          height={200}
          className="mx-auto mb-10"
        />
        <PostHeading as="h1" url={`/post/${slug}`}>
          {post.title}
        </PostHeading>

        <p className="text-slate-600 text-lg mt-4 mb-4 block  ">
          {post.author} - <DateTime date={post.createdAt} />
        </p>
      </header>
      <SafeMarkDown markdown={post.content} />
    </article>
  );
}
