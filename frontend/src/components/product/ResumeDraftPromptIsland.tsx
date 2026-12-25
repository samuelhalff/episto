"use client";

import { QueryProvider } from "../../lib/query-client";
import { ResumeDraftPrompt } from "./ResumeDraftPrompt";

/** Lazily loaded by {@link ResumeDraftPromptGate}; brings its own query client. */
export function ResumeDraftPromptIsland() {
  return (
    <QueryProvider>
      <ResumeDraftPrompt />
    </QueryProvider>
  );
}
