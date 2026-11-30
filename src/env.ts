import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  GITHUB_API_URL: { static: true },
  GITHUB_USERNAME: { static: true },
  GITHUB_API_KEY: { schema: (value) => value },
});
