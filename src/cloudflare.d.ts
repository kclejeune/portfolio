declare module "cloudflare:workers" {
  export const env: { GITHUB_CACHE?: App.KVNamespace };
  export function waitUntil(promise: Promise<unknown>): void;
}
