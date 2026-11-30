import type { BlogPost } from "#lib/blog.ts";

const modules = import.meta.glob<BlogPost | null>("../../content/blog/*.md", {
  eager: true,
  query: "?blog-post",
  import: "default",
});

const posts = Object.values(modules)
  .filter((post) => post !== null)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export const postList = posts.map(({ slug, title, description, date, draft, tags }) => ({
  slug,
  title,
  description,
  date,
  draft,
  tags,
}));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
