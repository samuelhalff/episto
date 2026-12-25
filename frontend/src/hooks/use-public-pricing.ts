"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { PublicPricingResponse } from "@episto/shared";
import { apiFetch } from "../lib/api";

/**
 * Public reference pricing for marketing pages, without React Query.
 *
 * Same endpoint, same validation and same 5-minute freshness as `usePricing`
 * (which the application routes keep), but marketing pages do not ship a query
 * cache for one GET. The response schema (and zod with it) is imported on
 * demand, so validation stays strict without entering the first-load bundle.
 *
 * Server render and hydration see the idle state (no data, not loading), as
 * React Query reported before; the fetch starts after hydration.
 */
export interface PublicPricingState {
  data: PublicPricingResponse | undefined;
  isLoading: boolean;
  isError: boolean;
}

const STALE_AFTER_MS = 5 * 60 * 1000;
const IDLE: PublicPricingState = { data: undefined, isLoading: false, isError: false };

let state: PublicPricingState = IDLE;
let fetchedAt = 0;
let inFlight: Promise<void> | null = null;
const listeners = new Set<() => void>();

function setState(next: PublicPricingState) {
  state = next;
  for (const listener of listeners) listener();
}

async function loadPricing(): Promise<void> {
  const [{ PublicPricingResponseSchema }, response] = await Promise.all([
    import("@episto/shared/contracts"),
    apiFetch<unknown>("/v1/pricing"),
  ]);
  return setState({
    data: PublicPricingResponseSchema.parse(response),
    isLoading: false,
    isError: false,
  });
}

function ensureFresh() {
  if (inFlight) return;
  if (state.data && Date.now() - fetchedAt < STALE_AFTER_MS) return;
  setState({ ...state, isLoading: !state.data, isError: false });
  inFlight = loadPricing()
    .then(() => {
      fetchedAt = Date.now();
    })
    .catch(() => {
      setState({ data: state.data, isLoading: false, isError: true });
    })
    .finally(() => {
      inFlight = null;
    });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePublicPricing(
  options: { initialData?: PublicPricingResponse | null | undefined } = {},
): PublicPricingState {
  // Server-rendered pages hand over the snapshot they rendered with, so the
  // first client render matches the HTML instead of showing loaders. It counts
  // as fresh for the usual 5 minutes, like React Query's initialData.
  const initialData = options.initialData ?? undefined;
  const snapshot = useSyncExternalStore(
    subscribe,
    () => state,
    () => IDLE,
  );

  useEffect(() => {
    if (initialData && !state.data) {
      fetchedAt = Date.now();
      setState({ data: initialData, isLoading: false, isError: false });
    }
    ensureFresh();
  }, [initialData]);

  return useMemo(
    () =>
      snapshot.data || !initialData
        ? snapshot
        : { data: initialData, isLoading: false, isError: false },
    [snapshot, initialData],
  );
}
