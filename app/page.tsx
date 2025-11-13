import { Suspense } from "react";
import SpinLoader from "@/components/SpinLoader";
import ListPosts from "@/components/ListPosts";

import { PostFeatured } from "@/components/PostFeatured";

export default async function HomePage() {
  return (
    <>
      <Suspense fallback={<SpinLoader className="min-h-20 mb-20" />}>
        <PostFeatured />

        <ListPosts />
      </Suspense>
    </>
  );
}
