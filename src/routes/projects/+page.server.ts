import { env, waitUntil } from "cloudflare:workers";
import { loadGithubProfile } from "#lib/server/github.ts";
import type { PageServerLoad } from "./$types";

// Live GitHub data, edge-cached below.
export const prerender = false;

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
  const { profile, ok } = await loadGithubProfile(fetch, env.GITHUB_CACHE, waitUntil);

  // Fresh for 5 min, then stale-while-revalidate for 30. The empty fallback
  // isn't cached, so the next request retries GitHub.
  setHeaders({
    "cache-control": ok ? "public, max-age=300, stale-while-revalidate=1800" : "no-store",
  });

  return { profile };
};
