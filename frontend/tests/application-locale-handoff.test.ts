import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { ApplicationShell } from "../src/components/layout/ApplicationShell";

vi.mock("next-intl/server", () => ({
  // Emulate a request whose inferred language differs from the URL.
  getMessages: vi.fn(async ({ locale } = { locale: "de-CH" }) => ({
    draft: { intakeTitle: locale },
  })),
}));
vi.mock("next-intl", () => ({
  NextIntlClientProvider: () => null,
}));
vi.mock("../src/components/ui/ApplicationProviders", () => ({
  ApplicationProviders: () => null,
}));

describe("application locale handoff", () => {
  it.each(["fr-CH", "it-CH", "en-CH", "de-CH"])(
    "passes the URL locale %s and matching full messages to the nested provider",
    async (locale) => {
      const result = await ApplicationShell({
        children: null,
        params: Promise.resolve({ locale }),
      }) as ReactElement<{ locale: string; messages: { draft: { intakeTitle: string } } }>;
      expect(result.props.locale).toBe(locale);
      expect(result.props.messages.draft.intakeTitle).toBe(locale);
    },
  );
});
