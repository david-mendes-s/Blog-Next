import { InferSelectModel } from "drizzle-orm";
import { text, pgTable, timestamp, boolean } from "drizzle-orm/pg-core";

export const postsTable = pgTable("posts", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  author: text("author").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url").notNull(),
  published: boolean("published").notNull(),
  createdAt: text("created_at").notNull().notNull(),
  updatedAt: text("updated_at").notNull().notNull(),
});

export type PostTableSelectModel = InferSelectModel<typeof postsTable>;
export type PostTableInsertModel = InferSelectModel<typeof postsTable>;
