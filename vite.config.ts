import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";

import { blogPosts } from "./vite.blog.ts";

export default defineConfig(({ command, isPreview }) => ({
  plugins: [
    blogPosts(command === "serve" && !isPreview),
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      preprocess: vitePreprocess(),
      prerender: {
        // Cloudflare's /cdn-cgi paths (image resizing) exist only at the edge.
        handleHttpError: ({ path, message }) => {
          if (path.startsWith("/cdn-cgi/")) return;
          throw new Error(message);
        },
      },
    }),
  ],
  environments: {
    ssr: {
      optimizeDeps: {
        // cubing resolves its Node worker entry relative to the installed package.
        exclude: ["cubing"],
      },
    },
  },
  build: {
    rolldownOptions: {
      // Prerendering (including scramble generation) dominates build time by design.
      checks: { bundlerTimings: false },
    },
  },
  test: {
    include: ["src/**/*.{test,spec}.{js,ts}"],
  },
}));
