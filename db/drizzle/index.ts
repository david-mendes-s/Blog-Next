import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { postsTable } from "./schemas";

const db = drizzle(process.env.DATABASE_URL!, {
  schema: {
    posts: postsTable,
  },
  logger: true,
});

export default db;
