/**
 * Public (NEXT_PUBLIC_*) frontend configuration, validated at module load.
 *
 * This module is imported by client code (API client, Sentry bootstrap), so it
 * is deliberately written without a schema library: every byte here ships to
 * every page. The checks mirror the former zod schema; `env-config.test.ts`
 * covers them, and the root layout imports `env` on the server, so a bad value
 * still fails the build and the boot.
 */

const APP_ENVS = ["development", "test", "staging", "production"] as const;
export type AppEnv = (typeof APP_ENVS)[number];

export interface FrontendEnv {
  NEXT_PUBLIC_SITE_URL: string;
  NEXT_PUBLIC_API_URL: string;
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: string;
  NEXT_PUBLIC_SENTRY_DSN?: string | undefined;
  NEXT_PUBLIC_APP_ENV: AppEnv;
}

function isAbsoluteUrl(value: string): boolean {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

function isAppEnv(value: string): value is AppEnv {
  return (APP_ENVS as readonly string[]).includes(value);
}

export function parseFrontendEnv(
  source: Record<string, string | undefined>,
): FrontendEnv {
  const issues: string[] = [];

  const siteUrl = source.NEXT_PUBLIC_SITE_URL ?? "";
  if (!isAbsoluteUrl(siteUrl)) {
    issues.push("NEXT_PUBLIC_SITE_URL must be an absolute URL");
  }

  const apiUrl = source.NEXT_PUBLIC_API_URL ?? "";
  if (apiUrl.length === 0 || !(apiUrl.startsWith("/") || isAbsoluteUrl(apiUrl))) {
    issues.push("NEXT_PUBLIC_API_URL must be an absolute URL or a root-relative path");
  }

  const stripeKey = source.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";
  if (!/^pk_(test|live)_/.test(stripeKey)) {
    issues.push("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY must be a Stripe publishable key");
  } else if (/replace_me|placeholder/i.test(stripeKey)) {
    issues.push("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY must not use a placeholder value");
  }

  const sentryDsn = source.NEXT_PUBLIC_SENTRY_DSN || undefined;
  if (sentryDsn !== undefined && !isAbsoluteUrl(sentryDsn)) {
    issues.push("NEXT_PUBLIC_SENTRY_DSN must be a URL when set");
  }

  const appEnv = source.NEXT_PUBLIC_APP_ENV ?? "development";
  if (!isAppEnv(appEnv)) {
    issues.push(`NEXT_PUBLIC_APP_ENV must be one of ${APP_ENVS.join(", ")}`);
  }

  if (issues.length > 0 || !isAppEnv(appEnv)) {
    throw new Error(`Invalid frontend environment: ${issues.join("; ")}`);
  }

  return {
    NEXT_PUBLIC_SITE_URL: siteUrl.replace(/\/+$/, ""),
    NEXT_PUBLIC_API_URL: apiUrl,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: stripeKey,
    NEXT_PUBLIC_SENTRY_DSN: sentryDsn,
    NEXT_PUBLIC_APP_ENV: appEnv,
  };
}

const rawFrontendEnv = {
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
};

export const env = parseFrontendEnv(rawFrontendEnv);
