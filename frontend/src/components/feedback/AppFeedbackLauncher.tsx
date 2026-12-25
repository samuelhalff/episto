"use client";

import { useEffect, useState, type ComponentType } from "react";

/**
 * A single, app-wide feedback dialog opened via a lightweight window event.
 * Triggers (footer link, in-app menu) just call {@link openFeedback}; this
 * launcher — mounted once near the app root — owns the dialog. That keeps the
 * modal out of any popover/sheet subtree that would unmount it on close.
 *
 * The dialog itself (Radix dialog, form, API client) is loaded on demand, the
 * first time someone asks for it, so pages do not ship it up front.
 */
export const FEEDBACK_EVENT = "episto:open-feedback";

export function openFeedback(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(FEEDBACK_EVENT));
  }
}

type FeedbackDialogComponent = ComponentType<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>;

export function AppFeedbackLauncher() {
  const [open, setOpen] = useState(false);
  const [Dialog, setDialog] = useState<FeedbackDialogComponent | null>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener(FEEDBACK_EVENT, handler);
    return () => window.removeEventListener(FEEDBACK_EVENT, handler);
  }, []);

  useEffect(() => {
    if (!open || Dialog) return;
    let cancelled = false;
    import("./FeedbackDialog")
      .then((module) => {
        if (!cancelled) setDialog(() => module.FeedbackDialog);
      })
      .catch(() => {
        // Chunk failed to load (offline, deploy in progress): let the next
        // request try again instead of leaving the launcher stuck open.
        if (!cancelled) setOpen(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, Dialog]);

  return Dialog ? <Dialog open={open} onOpenChange={setOpen} /> : null;
}
