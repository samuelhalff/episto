"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "../../lib/theme";

/**
 * Providers every page needs (marketing included): only the theme.
 *
 * Application state (React Query, toasts, the full message dictionary) is
 * scoped to the application routes by {@link ApplicationProviders}, mounted in
 * the draft, resume and admin layouts, so marketing pages do not download it.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
