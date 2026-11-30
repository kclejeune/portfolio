<script lang="ts">
  import { formatPostDate } from "#lib/blog.ts";
  import PageHeader from "#lib/components/PageHeader.svelte";
  import PostTags from "#lib/components/PostTags.svelte";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<PageHeader title="Blog" />

<div class="container-page pb-12">
  <div class="max-w-3xl">
    {#if data.latest}
      {@const post = data.latest}
      <article class="rounded-xl border border-line bg-surface px-5 py-5 sm:px-7">
        <div class="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span class="label text-accent">{post.draft ? "Draft" : "Latest"}</span>
          <time datetime={post.date} class="text-sm text-muted">{formatPostDate(post.date)}</time>
        </div>
        <h2 class="display text-3xl sm:text-4xl">
          <a href="/blog/{post.slug}" class="hover:text-accent">{post.title}</a>
        </h2>
        <p class="mt-2 max-w-[60ch] leading-relaxed text-muted">{post.description}</p>
        {#if post.tags.length}
          <div class="mt-3"><PostTags tags={post.tags} /></div>
        {/if}
      </article>
    {:else}
      <p class="text-muted">No posts yet.</p>
    {/if}

    {#if data.archive.length}
      <section class="mt-9" aria-labelledby="archive">
        <h2 id="archive" class="display text-2xl">Archive</h2>
        {#each data.archive as { year, posts } (year)}
          <h3 class="mt-5 mb-2 font-semibold text-muted">{year}</h3>
          <ul class="divide-y divide-line border-y border-line">
            {#each posts as post (post.slug)}
              <li class="grid gap-1 py-3 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-3">
                <time class="pt-0.5 text-sm text-muted tabular-nums" datetime={post.date}>
                  {formatPostDate(post.date, true)}
                </time>
                <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                  <a href="/blog/{post.slug}" class="font-semibold hover:text-accent"
                    >{post.title}</a
                  >
                  {#if post.draft}<span class="text-xs text-muted">Draft</span>{/if}
                  <PostTags tags={post.tags} />
                </div>
              </li>
            {/each}
          </ul>
        {/each}
      </section>
    {/if}
  </div>
</div>
