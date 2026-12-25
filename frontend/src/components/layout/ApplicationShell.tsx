import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { ApplicationProviders } from "../ui/ApplicationProviders";

/**
 * Server wrapper for the application route groups. Rendered from a server
 * component without a `messages` prop, NextIntlClientProvider inherits the
 * complete dictionary for the request locale, replacing the marketing subset
 * the locale layout provides.
 */
export function ApplicationShell({ children }: { children: ReactNode }) {
  return (
    <NextIntlClientProvider>
      <ApplicationProviders>{children}</ApplicationProviders>
    </NextIntlClientProvider>
  );
}
