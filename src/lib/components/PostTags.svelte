<script lang="ts">
  let { tags }: { tags: string[] } = $props();
</script>

{#if tags.length}
  <ul aria-label="Topics" class="flex flex-wrap gap-1.5">
    {#each tags as tag (tag)}
      <li class="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{tag}</li>
    {/each}
  </ul>
{/if}
