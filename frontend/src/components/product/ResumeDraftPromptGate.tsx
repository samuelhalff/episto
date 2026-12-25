"use client";

import { useEffect, useState, type ComponentType } from "react";
import { isReturningVisitor } from "../../lib/returning-visitor";

/**
 * Marketing-side entry for the resume-draft prompt. First-time visitors (no
 * returning-visitor hint) load nothing and make no session request; returning
 * visitors load the prompt and its React Query/session/draft hooks after
 * hydration, as a separate chunk.
 */
export function ResumeDraftPromptGate() {
  const [Prompt, setPrompt] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!isReturningVisitor()) return;
    let cancelled = false;
    import("./ResumeDraftPromptIsland")
      .then((module) => {
        if (!cancelled) setPrompt(() => module.ResumeDraftPromptIsland);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  return Prompt ? <Prompt /> : null;
}
