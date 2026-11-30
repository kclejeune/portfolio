# Portfolio

[![CI](https://github.com/kclejeune/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/kclejeune/portfolio/actions/workflows/ci.yml)

Personal site built with SvelteKit, deployed to Cloudflare Workers. The
Projects page pulls live data from the GitHub GraphQL API
(pinned repos, language footprint, contribution activity) with KV caching.

## Stack

- **Framework:** SvelteKit 3 + Svelte 5 (runes)
- **Build:** Vite 8 (Rolldown bundler)
- **Styling:** Tailwind CSS 4 via `@tailwindcss/vite`
- **Linting:** ESLint 10 (flat config) + `eslint-plugin-svelte`
- **Formatting:** [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)
- **Tests:** Vitest
- **Deploy:** `@sveltejs/adapter-cloudflare`

## Developing

Install dependencies with `pnpm install`, then start a dev server:

```bash
pnpm dev

# or start the server and open the app in a new browser tab
pnpm dev --open
```

The Projects page needs a GitHub token to fetch live data. It's read at
runtime, so provide a `GITHUB_API_KEY` with `read:user`/`public_repo` scope via
the environment (the rest of the GitHub config lives in `.env`):

```bash
GITHUB_API_KEY="<token>" pnpm dev
```

In production it's a Worker secret:

```bash
pnpm wrangler secret put GITHUB_API_KEY
```

## Scripts

| Command             | Description                                |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Start the dev server                       |
| `pnpm build`        | Type-check and build for production        |
| `pnpm preview`      | Preview the production build               |
| `pnpm check`        | Run the upstream Svelte checker            |
| `pnpm check:native` | Run the Rust TypeScript checker in CI      |
| `pnpm check:watch`  | Watch files with the upstream checker      |
| `pnpm lint`         | Check formatting (oxfmt) and lint (ESLint) |
| `pnpm format`       | Format the codebase with oxfmt             |
| `pnpm test`         | Run the Vitest suite                       |
| `pnpm upgrade`      | Update dependencies via npm-check-updates  |

The native check uses `svelte-check-native` with `tsrs` on Linux x64/arm64 and
Apple Silicon. TypeScript 6 remains installed for SvelteKit and ESLint.

## Blog

Add Markdown files to `src/content/blog/`. The filename supplies the slug under
`/blog/`. Each post starts with YAML frontmatter:

```yaml
title: A note on local development
description: A short summary for the index.
date: 2026-11-30
tags: [Tooling, Web development]
draft: true
```

Wrap the YAML header in a pair of `---` lines, then write the body in Markdown.
Tags are optional and appear on the index and posts. Drafts are visible in
`pnpm dev` and excluded from production. Remove the draft flag to publish on
the next build.

## Building

```bash
pnpm build
```

Preview the production build with `pnpm preview`.
