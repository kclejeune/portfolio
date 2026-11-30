<script lang="ts">
  import { formatPostDate } from "#lib/blog.ts";
  import PageHeader from "#lib/components/PageHeader.svelte";
  import PostTags from "#lib/components/PostTags.svelte";
  import { siteConfig } from "#lib/config.ts";
  import SEO from "svelte-seo";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
  const post = $derived(data.post);
</script>

<SEO
  title={`${post.title} | ${siteConfig.name}`}
  description={post.description}
  canonical={`${siteConfig.routes.blog.canonicalUrl}/${post.slug}`}
/>

<article class="container-page pb-12">
  <PageHeader title={post.title} contained={false}>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a class="link text-sm" href="/blog">← All posts</a>
      <time class="text-sm text-muted" datetime={post.date}>{formatPostDate(post.date)}</time>
      {#if post.draft}<span class="text-sm text-muted">Draft</span>{/if}
      <PostTags tags={post.tags} />
    </div>
  </PageHeader>
  <div class="markdown max-w-[68ch] text-lg leading-relaxed wrap-break-word">
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Micromark escapes raw HTML. -->
    {@html post.html}
  </div>
</article>

<style>
  .markdown :global(:where(p, blockquote, pre, ul, ol, table, hr, section) + *) {
    margin-block-start: 1em;
  }
  .markdown :global(:where(h1, h2, h3, h4, h5, h6)) {
    font-weight: 650;
    line-height: 1.2;
    margin-block: 1.5em 0.5em;
  }
  .markdown :global(:where(h1, h2)) {
    font-size: 1.55em;
  }
  .markdown :global(h3) {
    font-size: 1.25em;
  }
  .markdown :global(a) {
    color: var(--color-accent);
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
  .markdown :global(blockquote) {
    border-inline-start: 0.2rem solid var(--color-accent-sticker);
    color: var(--color-muted);
    padding-inline-start: 1em;
  }
  .markdown :global(ul) {
    list-style: disc;
  }
  .markdown :global(ol) {
    list-style: decimal;
  }
  .markdown :global(:where(ul, ol)) {
    padding-inline-start: 1.5em;
  }
  .markdown :global(:where(pre, :not(pre) > code)) {
    background: var(--color-sunken);
    border-radius: 0.375rem;
    font-size: 0.875em;
  }
  .markdown :global(:not(pre) > code) {
    padding: 0.1em 0.25em;
  }
  .markdown :global(pre) {
    overflow-x: auto;
    padding: 1em;
  }
  .markdown :global(table) {
    display: block;
    overflow-x: auto;
  }
  .markdown :global(:where(td, th)) {
    border: 1px solid var(--color-line);
    padding: 0.35em 0.65em;
  }
  .markdown :global(hr) {
    border-color: var(--color-line);
  }
</style>
