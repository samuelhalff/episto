import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";
import { pickMarketingMessages } from "../../i18n/marketing-messages";
import { PrivacyNoticeStrip } from "../../components/product/PrivacyNoticeStrip";
import { AppFeedbackLauncher } from "../../components/feedback/AppFeedbackLauncher";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Only the namespaces client components on marketing pages read; the
  // application layouts re-provide the full dictionary (ApplicationShell).
  const messages = pickMarketingMessages(await getMessages({ locale }));
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-secondary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t("skipToContent")}
      </a>
      {children}
      <PrivacyNoticeStrip />
      <AppFeedbackLauncher />
    </NextIntlClientProvider>
  );
}
