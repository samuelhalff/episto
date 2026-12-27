import type { ReactNode } from "react";
import { NO_INDEX_METADATA } from "@/lib/marketing-seo";
import { ApplicationShell } from "@/components/layout/ApplicationShell";
import AdminLayoutClient from "./AdminLayoutClient";

export const metadata = NO_INDEX_METADATA;

export default function AdminLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <ApplicationShell params={params}>
      <AdminLayoutClient>{children}</AdminLayoutClient>
    </ApplicationShell>
  );
}
