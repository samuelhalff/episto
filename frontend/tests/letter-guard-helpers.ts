import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import deCH from "../src/messages/de-CH.json";
import enCH from "../src/messages/en-CH.json";
import frCH from "../src/messages/fr-CH.json";
import itCH from "../src/messages/it-CH.json";

const testDir = path.dirname(fileURLToPath(import.meta.url));
export const frontendRoot = path.resolve(testDir, "..");
export const read = (relative: string) =>
  readFileSync(path.join(frontendRoot, relative), "utf8");

export const MESSAGES = { "de-CH": deCH, "en-CH": enCH, "fr-CH": frCH, "it-CH": itCH } as const;

export type Tree = Record<string, unknown>;

export function get(source: unknown, key: string): unknown {
  return key.split(".").reduce<unknown>((value, segment) => {
    if (!value || typeof value !== "object") return undefined;
    return (value as Tree)[segment];
  }, source);
}

export function must<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("expected a value");
  return value;
}

export function rootTranslator(messages: unknown) {
  return (key: string) => {
    const value = get(messages, key);
    if (typeof value !== "string") throw new Error(`Missing translation: ${key}`);
    return value;
  };
}

export function strings(source: unknown, prefix = ""): { key: string; text: string }[] {
  if (typeof source === "string") return [{ key: prefix, text: source }];
  if (!source || typeof source !== "object") return [];
  return Object.entries(source as Tree).flatMap(([key, value]) =>
    strings(value, prefix ? `${prefix}.${key}` : key),
  );
}
