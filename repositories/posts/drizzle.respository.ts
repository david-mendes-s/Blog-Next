import { PostModel } from "@/models/posts/post-model";
import { PostRepository } from "./interface.post.repository";
import { postsTable } from "@/db/drizzle/schemas";

import { desc, eq, and } from "drizzle-orm";

import db from "@/db/drizzle/index";

export default class DrizzleRepository implements PostRepository {
  async findAllPublic(): Promise<PostModel[]> {
    const posts = await db.query.posts.findMany({
      where: eq(postsTable.published, true),
      orderBy: desc(postsTable.createdAt),
    });

    if (!posts) {
      throw new Error("Posts not found");
    }

    return posts;
  }

  async findBySlug(slug: string): Promise<PostModel> {
    const post = await db.query.posts.findFirst({
      where: and(eq(postsTable.slug, slug), eq(postsTable.published, true)),
    });

    if (!post) {
      throw new Error("Posts not found with slug: " + slug);
    }

    return post;
  }

  async findById(id: string): Promise<PostModel> {
    const post = await db.query.posts.findFirst({
      where: eq(postsTable.id, id),
    });

    if (!post) {
      throw new Error("Posts not found");
    }

    return post;
  }

  async findAll(): Promise<PostModel[]> {
    const posts = await db.query.posts.findMany({
      orderBy: desc(postsTable.createdAt),
    });

    if (!posts) {
      throw new Error("Posts not found");
    }

    return posts;
  }
}
