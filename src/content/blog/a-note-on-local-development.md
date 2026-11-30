---
title: A note on local development
description: A sample post about making the edit, preview, and feedback loop easy to repeat.
date: 2026-11-30
tags: [Tooling, Web development]
draft: true
---

A good local development loop makes the next edit obvious. For this blog, that
means opening a Markdown file, changing a sentence, and seeing the result in the
browser before deciding whether it’s ready to publish.

## From draft to preview

Start the development server from the repository root:

```sh
pnpm dev
```

Open [the blog index](/blog), then make a small edit to this post. Try a
**bold phrase**, an _aside_, or a short list. The source should remain easy to
read in an editor.

> A draft is a place to see how an idea reads before committing to it.

## Two checks before publishing

- Read the preview from top to bottom, including the title and summary.
- Follow the links and check that code examples are easy to read.

| Setting       | Local preview | Production |
| ------------- | ------------- | ---------- |
| `draft: true` | Visible       | Omitted    |
| No draft flag | Visible       | Published  |

When the post is ready, remove `draft: true` from its header. The next build
will include it in the blog index.
