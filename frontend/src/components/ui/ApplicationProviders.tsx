"use client";

import type { ReactNode } from "react";
import { QueryProvider } from "../../lib/query-client";
import { AppToaster } from "./AppToaster";

/**
 * Client providers for the application routes (draft, resume, admin): server
 * state via React Query and the toast surface. Marketing pages never mount it.
 */
export function ApplicationProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <AppToaster />
      {children}
    </QueryProvider>
  );
}
