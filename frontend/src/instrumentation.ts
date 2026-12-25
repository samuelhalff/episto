import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Marketing pages: framework JS starts after first paint (lib/defer-boot.ts).
    const { installDeferNextScripts } = await import("./lib/defer-boot-node");
    installDeferNextScripts();
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError = Sentry.captureRequestError;
