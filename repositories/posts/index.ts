import DrizzleRepository from "./drizzle.respository";
import { PostRepository } from "./interface.post.repository";
/* import { JsonPostRepository } from "./json.post.respository"; */

export const postRepository: PostRepository = new DrizzleRepository();
