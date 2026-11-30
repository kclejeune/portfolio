import { postList } from "#lib/server/blog.ts";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = () => ({
  hasPublishedBlogPosts: postList.some((post) => !post.draft),
});
