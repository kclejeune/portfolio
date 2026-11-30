import { error } from "@sveltejs/kit";
import { getPost, postList } from "#lib/server/blog.ts";
import type { EntryGenerator, PageServerLoad } from "./$types";

// Prerender published entries, including when there are no posts yet.
export const prerender = "auto";
export const entries: EntryGenerator = () => postList.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
  const post = getPost(params.slug);
  if (!post) error(404, "Post not found");
  return { post };
};
