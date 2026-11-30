import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { micromark } from "micromark";
import { gfm, gfmHtml } from "micromark-extension-gfm";
import type { Plugin } from "vite";
import { parse } from "yaml";
import type { BlogPost } from "./src/lib/blog.ts";

function readPost(path: string, source: string, includeDrafts: boolean): BlogPost | null {
  const slug = basename(path, ".md");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${path}: use lowercase words, numbers, and hyphens in post filenames`);
  }
  const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  if (!header) throw new Error(`${path}: missing YAML frontmatter`);
  const data: unknown = parse(header[1]);
  if (!data || typeof data !== "object") throw new Error(`${path}: expected a YAML mapping`);

  const { title, description, date, draft, tags = [] } = data as Record<string, unknown>;
  if (draft !== undefined && typeof draft !== "boolean") {
    throw new Error(`${path}: draft must be true or false`);
  }
  if (draft && !includeDrafts) return null;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    throw new Error(`${path}: title and description must be non-empty strings`);
  }
  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`${path}: date must be a valid YYYY-MM-DD date`);
  }
  if (
    !Array.isArray(tags) ||
    !tags.every((tag): tag is string => typeof tag === "string" && Boolean(tag.trim()))
  ) {
    throw new Error(`${path}: tags must be a list of non-empty strings`);
  }

  // Micromark escapes raw HTML and rejects unsafe URL protocols by default.
  const html = micromark(source.slice(header[0].length), {
    extensions: [gfm()],
    htmlExtensions: [gfmHtml()],
  });
  const uniqueTags = new Map(tags.map((tag) => [tag.trim().toLowerCase(), tag.trim()]));
  return {
    slug,
    title: title.trim(),
    description: description.trim(),
    date,
    draft: draft === true,
    tags: [...uniqueTags.values()],
    html,
  };
}

const query = "?blog-post";

export function blogPosts(includeDrafts: boolean): Plugin {
  return {
    name: "blog-posts",
    async load(id) {
      if (!id.endsWith(query)) return;
      const path = id.slice(0, -query.length);
      this.addWatchFile(path);
      return `export default ${JSON.stringify(readPost(path, await readFile(path, "utf8"), includeDrafts))};`;
    },
  };
}
