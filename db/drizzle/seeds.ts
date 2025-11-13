import { JsonPostRepository } from "@/repositories/posts/json.post.respository";
import db from "@/db/drizzle/index";
import { postsTable } from "@/db/drizzle/schemas";

(async () => {
  const jsonPostRepository = await new JsonPostRepository();

  const posts = await jsonPostRepository.findAll();

  try {
    await db.delete(postsTable);
    await db.insert(postsTable).values(posts);
  } catch (error) {
    console.error("Error inserting posts:", error);
  }
})();
