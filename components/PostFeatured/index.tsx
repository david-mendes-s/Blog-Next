import PostCoverImage from "../PostCoverImage";
import { PostSummary } from "../PostSummary";
import { findAllPublicPostCached } from "@/libs/queries/posts";

export async function PostFeatured() {
  const posts = await findAllPublicPostCached();
  const post = posts[0];

  return (
    <section className="grid grid-cols-1 gap-8 mb-6 sm:grid-cols-2 group">
      <PostCoverImage
        linkProps={{ href: `/post/${post.slug}` }}
        imagesProps={{
          src: post.coverImageUrl,
          width: 1200,
          height: 720,
          alt: post.title,
          priority: true,
        }}
      />
      <div className="flex flex-col justify-center">
        <PostSummary
          headingLevel="h1"
          createdAt={post.createdAt}
          linkPost={`/post/${post.slug}`}
          title={post.title}
          excerpt={post.excerpt}
        />
      </div>
    </section>
  );
}
