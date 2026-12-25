// @vitest-environment jsdom

import { queryKeys } from "@episto/shared";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import NewDraftPage from "../src/app/[locale]/draft/new/page";
import { getDraftingHref } from "../src/lib/drafting-url";
import { apiFetch } from "../src/lib/api";

const replace = vi.fn();
vi.mock("next-intl", () => ({
  useLocale: () => "en-CH",
  useTranslations: () => (key: string) => key,
}));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: "a",
  useRouter: () => ({ replace }),
}));
vi.mock("@/components/layout/CustomerSiteMenu", () => ({ CustomerSiteMenu: () => null }));
vi.mock("@/components/layout/HeaderLanguageMenu", () => ({
  HeaderLanguageMenu: () => null,
}));
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/api", () => ({ apiFetch: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

it.each([
  {
    entry: "an English template after switching language",
    href: `/en-CH${getDraftingHref("abo-kuendigen")}`,
    sessionLocale: "fr-CH",
    expectedPatch: {
      locale: "en-CH",
      workspacePatch: {
        templateContext: { slug: "abo-kuendigen" },
        intakeInput: "I want to cancel a subscription.",
      },
    },
  },
  {
    entry: "a blank English draft in a French session",
    href: "/en-CH/draft/new",
    sessionLocale: "fr-CH",
    expectedPatch: { locale: "en-CH" },
  },
  {
    entry: "a self-send guide cannot seed a dispatch via a hand-written query",
    href: "/en-CH/draft/new?template=wohnung-kuendigen",
    sessionLocale: "en-CH",
    expectedPatch: null,
  },
  {
    entry: "a blank English draft in an English session",
    href: "/en-CH/draft/new",
    sessionLocale: "en-CH",
    expectedPatch: null,
  },
])(
  "uses the page language for $entry",
  async ({ href, sessionLocale, expectedPatch }) => {
    window.history.replaceState({}, "", href);
    const client = new QueryClient();
    const draft = { id: "new-letter", locale: sessionLocale };
    const patches: unknown[] = [];
    vi.mocked(apiFetch).mockImplementation(async (path, options) => {
      const request = `${options?.method ?? "GET"} ${path}`;
      switch (request) {
        case "GET /v1/sessions/current":
          return { session: { locale: sessionLocale } };
        case "GET /v1/drafts":
          return { drafts: [] };
        case "POST /v1/drafts":
          return { draft };
        case "PATCH /v1/drafts/new-letter": {
          const patch = JSON.parse(String(options?.body));
          patches.push(patch);
          return { draft: { ...draft, locale: patch.locale ?? draft.locale } };
        }
        default:
          throw new Error(`Unexpected request: ${request}`);
      }
    });

    render(
      <QueryClientProvider client={client}>
        <NewDraftPage />
      </QueryClientProvider>,
    );

    await waitFor(() => expect(replace).toHaveBeenCalledWith("/draft/new-letter"));
    expect(patches).toEqual(expectedPatch ? [expectedPatch] : []);
    expect(client.getQueryData(queryKeys.draft(draft.id))).toMatchObject({
      locale: "en-CH",
    });
  },
);
