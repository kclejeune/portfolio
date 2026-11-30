<script lang="ts">
  import "@fontsource-variable/mona-sans/standard.css";
  // Only 500: nothing sets mono text lighter, and body's 440 resolves to it.
  import "@fontsource/monaspace-neon/500.css";
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import FaceGlyph from "#lib/components/FaceGlyph.svelte";
  import NavProgress from "#lib/components/NavProgress.svelte";
  import ThemeToggle from "#lib/components/ThemeToggle.svelte";
  import { contacts, links, siteConfig, visibleSections } from "#lib/config.ts";
  import SEO from "svelte-seo";
  import type { LayoutProps } from "./$types";
  import "../app.css";

  let { children, data }: LayoutProps = $props();

  const sections = $derived(visibleSections(data.hasPublishedBlogPosts));
  const current = $derived(
    sections.findIndex(
      (s) => page.url.pathname === s.path || page.url.pathname.startsWith(`${s.path}/`),
    ),
  );
  const inBlog = $derived(page.route.id === "/blog" || page.route.id === "/blog/[slug]");
  const face = $derived(
    inBlog ? siteConfig.routes.blog.face : (sections[current]?.face ?? siteConfig.routes.home.face),
  );
  const next = $derived(current === -1 ? null : sections[(current + 1) % sections.length]);

  const route = $derived(
    page.error
      ? undefined
      : Object.values(siteConfig.routes).find((r) => r.path === page.url.pathname),
  );

  // Prerendered with the build year; updated after hydration.
  let currentYear = $state(new Date().getFullYear());
  onMount(() => {
    currentYear = new Date().getFullYear();
  });
</script>

{#if page.route.id !== "/blog/[slug]" || page.error}
  <SEO
    title={route?.head.title ?? `${page.status} | ${siteConfig.name}`}
    description={route?.head.description}
    canonical={route?.canonicalUrl}
  />
{/if}

<NavProgress />

<div data-face={face} class="flex min-h-[100dvh] flex-col">
  <!-- Visible links preload code; data still waits for hover. -->
  <header
    data-sveltekit-preload-code="viewport"
    class="container-page flex h-(--header-h) items-center justify-between gap-2 sm:gap-4"
  >
    <a
      href="/"
      data-sveltekit-preload-data
      class="flex items-center gap-2.5 text-[1.0625rem] font-semibold tracking-tight"
      aria-label="Kennan LeJeune, home"
    >
      <FaceGlyph class="h-6 w-6" />
      <span class="hidden sm:inline">Kennan LeJeune</span>
    </a>

    <nav class="flex items-center gap-1 sm:gap-2" aria-label="Main">
      {#each sections as section, i (section.path)}
        {@const active = i === current}
        <a
          href={section.path}
          data-sveltekit-preload-data
          aria-current={active
            ? page.url.pathname === section.path
              ? "page"
              : "location"
            : undefined}
          class="flex items-center gap-2 rounded-md px-1.5 py-1.5 text-sm font-medium transition-colors sm:px-2.5 sm:text-[0.95rem] {active
            ? 'text-ink'
            : 'text-muted hover:text-ink'}"
        >
          <span
            data-face={section.face}
            class="hidden h-2.5 w-2.5 rounded-[2.5px] bg-accent-sticker transition-opacity min-[420px]:block {active
              ? 'opacity-100'
              : 'opacity-40 dark:opacity-60'}"
            aria-hidden="true"
          ></span>
          {section.title}
        </a>
      {/each}
      <span class="mx-1 h-5 w-px bg-line no-js:hidden" aria-hidden="true"></span>
      <div class="no-js:hidden"><ThemeToggle /></div>
    </nav>
  </header>

  <main class="flex-1">
    {@render children()}
  </main>

  {#if next && !inBlog}
    <div class="container-page mt-20 sm:mt-24">
      <a
        href={next.path}
        data-sveltekit-preload-data
        class="group flex items-center justify-between gap-6 border-t border-line py-8"
      >
        <span>
          <span class="label block">Next</span>
          <span class="display mt-1 block text-4xl sm:text-5xl">{next.title}</span>
          <span class="mt-2 block text-muted">{next.blurb}</span>
        </span>
        <span
          data-face={next.face}
          class="h-10 w-10 shrink-0 rounded-[7px] bg-accent-sticker transition-transform duration-300 group-hover:rotate-90"
          aria-hidden="true"
        ></span>
      </a>
    </div>
  {/if}

  <footer class="container-page">
    <div
      class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line py-3 text-sm text-muted"
    >
      <p>
        &copy; {currentYear} Kennan LeJeune
        <span aria-hidden="true">·</span>
        <a href={links.source} class="underline underline-offset-2 hover:text-ink">Source</a>
      </p>
      <div class="flex items-center gap-4">
        {#each contacts.filter((c) => c.href !== links.resume) as contact (contact.label)}
          <a
            href={contact.href}
            class="transition-colors hover:text-ink"
            aria-label={contact.label}
          >
            <contact.icon class="h-5 w-5" />
          </a>
        {/each}
      </div>
    </div>
  </footer>
</div>
