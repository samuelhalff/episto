// @vitest-environment jsdom
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { queryKeys, type Session } from "@episto/shared";

import { seedCurrentSession, useSession } from "../src/hooks/use-session";
import { isReturningVisitor, RETURNING_VISITOR_KEY } from "../src/lib/returning-visitor";

/**
 * The resume prompt on marketing pages only loads for a "returning visitor"
 * (lib/returning-visitor.ts). Every path that gives this browser a valid
 * session must set that hint, including sessions seeded straight into the
 * React Query cache, where the query function never runs.
 */

const srcRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

const SESSION = {
  id: "session-1",
  locale: "de-CH",
  expiresAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
} as unknown as Session;

function wrapperFor(client: QueryClient) {
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
}

beforeEach(() => {
  window.localStorage.removeItem(RETURNING_VISITOR_KEY);
  // No network: a cached session must be enough.
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("no network in this test")));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("returning-visitor hint", () => {
  it("is set by useSession when the session comes from the cache", async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    // Seeded without the helper, as any cache write could be.
    client.setQueryData(queryKeys.session("current"), SESSION);
    const { result } = renderHook(() => useSession(), { wrapper: wrapperFor(client) });
    expect(result.current.session).toEqual(SESSION);
    await waitFor(() => expect(isReturningVisitor()).toBe(true));
  });

  it("is set when the draft bootstrap seeds the session", () => {
    const client = new QueryClient();
    seedCurrentSession(client, SESSION);
    expect(isReturningVisitor()).toBe(true);
    expect(client.getQueryData(queryKeys.session("current"))).toEqual(SESSION);
  });

  it("is never bypassed: the session cache is only written through seedCurrentSession", () => {
    const files = (dir: string): string[] =>
      readdirSync(dir).flatMap((name) => {
        const entry = path.join(dir, name);
        return statSync(entry).isDirectory() ? files(entry) : [entry];
      });
    const offenders = files(srcRoot)
      .filter((file) => /\.(ts|tsx)$/.test(file))
      .filter((file) => !file.endsWith(path.join("hooks", "use-session.ts")))
      .filter((file) =>
        /setQueryData\(\s*queryKeys\.session\(/.test(readFileSync(file, "utf8")),
      )
      .map((file) => path.relative(srcRoot, file));
    expect(offenders).toEqual([]);
  });
});
