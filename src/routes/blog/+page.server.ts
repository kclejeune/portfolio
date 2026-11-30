import { postList } from "#lib/server/blog.ts";

export const load = () => {
  const [latest, ...olderPosts] = postList;
  const years = Map.groupBy(olderPosts, (post) => post.date.slice(0, 4));
  return { latest, archive: [...years].map(([year, posts]) => ({ year, posts })) };
};
