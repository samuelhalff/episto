import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import deCH from "../src/messages/de-CH.json";
import enCH from "../src/messages/en-CH.json";
import frCH from "../src/messages/fr-CH.json";
import itCH from "../src/messages/it-CH.json";
import { srcRoot } from "../test/helpers/marketing-graph";

/**
 * Unused message keys (removed 25.12.2026, 141 per locale) drift out of date
 * and get read as live copy by reviewers and crawlers of the bundle. A key is
 * in use when its last segment appears as a word in the frontend sources:
 * literal keys (`t("hero.title")`), scoped ones (`t("title")`) and dynamic
 * families (`t(\`steps.${id}.body\`)`, whose leaf "body" is literal) all
 * pass. Cheap and conservative: it can miss a dead key whose leaf name is
 * common, never flag a live one whose leaf is written in the source.
 */
type Tree = Record<string, unknown>;

function leafKeys(source: unknown, prefix = ""): string[] {
  if (!source || typeof source !== "object") return [prefix];
  return Object.entries(source as Tree).flatMap(([key, value]) =>
    leafKeys(value, prefix ? `${prefix}.${key}` : key),
  );
}

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) return entry === "messages" ? [] : sources(full);
    return /\.(ts|tsx)$/.test(entry) ? [full] : [];
  });
}

const code = sources(srcRoot)
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");
const words = new Set(code.match(/[A-Za-z_][A-Za-z0-9_]*/g) ?? []);
// Keys assembled in template literals: `${step.key}Detail`, `switchTo${mode}`.
const dynamicSuffixes = [...code.matchAll(/\$\{[^}]+\}([A-Za-z]+)/g)].map((m) => m[1] ?? "");
const dynamicPrefixes = [...code.matchAll(/([A-Za-z]+)\$\{/g)].map((m) => m[1] ?? "");
const used = (leaf: string) =>
  words.has(leaf) ||
  dynamicSuffixes.some((suffix) => leaf.endsWith(suffix)) ||
  dynamicPrefixes.some((prefix) => leaf.startsWith(prefix));

describe("message keys", () => {
  it.each(Object.entries({ "de-CH": deCH, "en-CH": enCH, "fr-CH": frCH, "it-CH": itCH }))(
    "%s has no key whose name appears nowhere in the code",
    (_locale, messages) => {
      const unused = leafKeys(messages).filter((key) => !used(key.split(".").at(-1) ?? ""));
      expect(unused).toEqual([]);
    },
  );
});
