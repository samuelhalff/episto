import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { NO_INDEX_METADATA } from "@/lib/marketing-seo";
import { ApplicationShell } from "@/components/layout/ApplicationShell";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });
  const title = t("draft.title");
  const description = t("draft.description");

  return {
    ...NO_INDEX_METADATA,
    title,
    description,
    openGraph: { title, description, images: ["/opengraph-image"] },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default function DraftLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return <ApplicationShell params={params}>{children}</ApplicationShell>;
}
