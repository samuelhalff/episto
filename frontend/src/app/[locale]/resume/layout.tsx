import type { ReactNode } from "react";
import { NO_INDEX_METADATA } from "@/lib/marketing-seo";
import { ApplicationShell } from "@/components/layout/ApplicationShell";

export const metadata = NO_INDEX_METADATA;

export default function ResumeLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return <ApplicationShell params={params}>{children}</ApplicationShell>;
}
