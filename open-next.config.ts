import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time and nothing revalidates, so the Worker serves the
// build's own output (copied into static assets by `populateCache`, which `deploy` and `preview`
// run) instead of rendering each request. This keeps CPU per request well under the Workers limit.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
