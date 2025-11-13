import { PostModel } from "@/models/posts/post-model";

export interface PostRepository {
  findAll(): Promise<PostModel[]>;
  findAllPublic(): Promise<PostModel[]>;
  findById(id: string): Promise<PostModel>;
  findBySlug(slug: string): Promise<PostModel>;
  /*
  create(post: PostModel): Promise<PostModel>;
  update(id: string, post: PostModel): Promise<PostModel | null>;
  delete(id: string): Promise<void>;
 */
}
