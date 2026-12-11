import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  ...(process.env.CLOUDFLARE_ACCOUNT_ID
    ? { accountId: process.env.CLOUDFLARE_ACCOUNT_ID }
    : {}),
  worker: defineWorker({
    name: "healthyyfyou",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-11",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
