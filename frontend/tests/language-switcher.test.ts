// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { replaceSpy } = vi.hoisted(() => ({
  replaceSpy: vi.fn(),
}));

vi.mock("next-intl", () => ({
  useLocale: () => "de-CH",
  useTranslations: () => (key: string) => (key === "language" ? "Language" : key),
}));

vi.mock("../src/i18n/navigation", () => ({
  Link: ({
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { children: React.ReactNode }) =>
    React.createElement("a", props, children),
  usePathname: () => "/pricing",
  useRouter: () => ({ replace: replaceSpy }),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("section=faq"),
}));

vi.mock("../src/i18n/routing", () => ({
  routing: { locales: ["de-CH", "fr-CH", "it-CH", "en-CH"], defaultLocale: "de-CH" },
}));

import { LanguageSwitcher } from "../src/components/marketing/LanguageSwitcher";
import { LanguageMenuButton } from "../src/components/marketing/LanguageMenuButton";
import { languageOptionLabel, languageSwitchHref } from "../src/components/marketing/LanguageMenuTrigger";
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";

describe("language switcher", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/pricing?section=faq#footer");
  });

  afterEach(() => {
    cleanup();
    replaceSpy.mockReset();
  });

  it("preserves route state when switching locale through the shared language toggle", async () => {
    const user = userEvent.setup();

    render(React.createElement(LanguageSwitcher));

    expect(screen.getByRole("radio", { name: "DE" }).getAttribute("aria-checked")).toBe(
      "true",
    );

    await user.click(screen.getByRole("radio", { name: "FR" }));

    expect(replaceSpy).toHaveBeenCalledWith("/pricing?section=faq#footer", {
      locale: "fr-CH",
    });
  });

  it("preserves route state when switching locale through the compact menu variant", async () => {
    const user = userEvent.setup();

    render(React.createElement(LanguageSwitcher, { variant: "menu" }));

    await user.click(screen.getByRole("button", { name: "Language, Deutsch" }));

    expect(await screen.findByRole("menu")).toBeTruthy();

    await user.click(screen.getByRole("menuitemradio", { name: /Français/i }));

    expect(replaceSpy).toHaveBeenCalledWith("/pricing?section=faq#footer", {
      locale: "fr-CH",
    });
  });

  it("marketing button: renders only the trigger, loads the menu on click and opens it", async () => {
    const user = userEvent.setup();

    render(React.createElement(LanguageMenuButton, { className: "w-full" }));

    expect(screen.queryByRole("menu")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Language, Deutsch" }));

    expect(await screen.findByRole("menu")).toBeTruthy();
    await user.click(screen.getByRole("menuitemradio", { name: /Italiano/i }));

    expect(replaceSpy).toHaveBeenCalledWith("/pricing?section=faq#footer", {
      locale: "it-CH",
    });
  });

  it("server HTML: a native <details> with plain links to the same page in each language", () => {
    const html = renderToString(
      React.createElement(LanguageMenuButton, { compact: true }),
    );
    expect(html).toContain("<details");
    expect(html).not.toContain("<button");
    for (const href of [
      "/de-CH/pricing",
      "/fr-CH/pricing",
      "/it-CH/pricing",
      "/en-CH/pricing",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(languageOptionLabel("/vorlagen/abo-kuendigen", "en-CH")).toContain("start draft");
    expect(languageOptionLabel("/pricing", "en-CH")).toBe("English");
    expect(languageSwitchHref("/vorlagen", "en-CH")).toBe("/en-CH");
    expect(languageSwitchHref("/vorlagen/abo-kuendigen", "en-CH")).toBe("/en-CH/draft/new?template=abo-kuendigen");
    expect(languageSwitchHref("/vorlagen/einschreiben-online", "en-CH")).toBe("/en-CH/draft/new?delivery=registered");
    expect(languageSwitchHref("/vorlagen/wohnung-kuendigen", "en-CH")).toBe("/en-CH/signature-requirements");
    expect(languageSwitchHref("/vorlagen/abo-kuendigen", "fr-CH")).toBe(
      "/fr-CH/vorlagen/abo-kuendigen",
    );
    expect(languageSwitchHref("/", "it-CH")).toBe("/it-CH");
  });

  it("after hydration switches to the React menu, but not while the native list is open", async () => {
    const html = renderToString(
      React.createElement(LanguageMenuButton, { compact: true }),
    );
    for (const open of [false, true]) {
      const container = document.createElement("div");
      container.innerHTML = html;
      document.body.appendChild(container);
      const details = container.querySelector("details");
      if (open && details) details.open = true;
      let root: ReturnType<typeof hydrateRoot> | undefined;
      await act(async () => {
        root = hydrateRoot(
          container,
          React.createElement(LanguageMenuButton, { compact: true }),
        );
      });
      if (!open) {
        expect(container.querySelector("details")).toBeNull();
        expect(container.querySelector("button")).not.toBeNull();
      } else {
        expect(container.querySelector("details")).not.toBeNull();
        await act(async () => {
          const el = container.querySelector("details");
          if (el) {
            el.open = false;
            el.dispatchEvent(new Event("toggle"));
          }
        });
        expect(container.querySelector("details")).toBeNull();
        expect(container.querySelector("button")).not.toBeNull();
      }
      act(() => root?.unmount());
      container.remove();
    }
  });
});
