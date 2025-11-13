import PostCoverImage from "../PostCoverImage";
import { PostSummary } from "../PostSummary";
import { findAllPublicPostCached } from "@/libs/queries/posts";

export default async function ListPosts() {
  const posts = await findAllPublicPostCached();

  return (
    <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 ">
      {posts.slice(1).map((post) => (
        <div className="group" key={post.id}>
          <PostCoverImage
            linkProps={{ href: `/post/${post.slug}` }}
            imagesProps={{
              src: post.coverImageUrl,
              width: 1200,
              height: 720,
              alt: post.title,
              priority: false,
            }}
          />

          <PostSummary
            createdAt={post.createdAt}
            linkPost={`/post/${post.slug}`}
            title={post.title}
            excerpt={post.excerpt}
          />
        </div>
      ))}
    </div>
  );
}
