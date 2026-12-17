"use server";

import { sql } from "drizzle-orm";
import { db } from "~/db";
import { posts } from "~/db/schema";
import { getAllPosts } from "./get-all-posts";

export const incrementPostViews = async (slug: string) => {
  if (!db) return;
  const postsList = await getAllPosts();
  if (!postsList.some((post) => post.metadata.slug === slug)) return;
  await db
    .insert(posts)
    .values({
      slug,
      views: 1,
    })
    .onConflictDoUpdate({
      target: posts.slug,
      set: {
        views: sql`${posts.views} +1`,
      },
    });
};
