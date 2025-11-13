import { PostModel } from "@/models/posts/post-model";
import { PostRepository } from "./interface.post.repository";
import { resolve } from "path";
import { readFile } from "fs/promises";

const ROOT_DIR = process.cwd();
const JSON_POSTS_FILE_PATH = resolve(ROOT_DIR, "db", "seeds", "seeds.json");

const TIME_RESPONSE_POSTS = 0;

export class JsonPostRepository implements PostRepository {
  private async readFromDisk(): Promise<PostModel[]> {
    const jsonContent = await readFile(JSON_POSTS_FILE_PATH, "utf-8");
    const parseJson = JSON.parse(jsonContent);

    const { posts } = parseJson;

    return posts;
  }

  async findAllPublic(): Promise<PostModel[]> {
    await new Promise((resolve) => setTimeout(resolve, TIME_RESPONSE_POSTS));

    const posts = await this.readFromDisk();
    return posts.filter((post) => post.published);
  }

  async findAll(): Promise<PostModel[]> {
    await new Promise((resolve) => setTimeout(resolve, TIME_RESPONSE_POSTS));

    const posts = await this.readFromDisk();
    return posts;
  }

  async findById(id: string): Promise<PostModel> {
    const posts = await this.findAllPublic();
    const post = posts.find((post) => post.id === id);

    if (!post) {
      throw new Error("Post not found");
    }

    return post;
  }

  async findBySlug(slug: string): Promise<PostModel> {
    const posts = await this.findAllPublic();
    const post = posts.find((post) => post.slug === slug);

    if (!post) {
      throw new Error("Post not found");
    }

    return post;
  }
}
