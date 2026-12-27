import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ApplicationProviders } from "../ui/ApplicationProviders";

/**
 * Server wrapper for the application routes. Use the validated URL segment
 * rather than request-locale inference, which can differ on prefetched routes.
 * Re-provide the complete dictionary, not just the parent marketing subset.
 */
export async function ApplicationShell({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ApplicationProviders>{children}</ApplicationProviders>
    </NextIntlClientProvider>
  );
}
