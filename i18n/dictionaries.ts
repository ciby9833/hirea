import type { Locale } from "./config";
import { en, type Dictionary } from "./locales/en";
import { id } from "./locales/id";
import { vi } from "./locales/vi";
import { zh } from "./locales/zh";

const dictionaries: Record<Locale, Dictionary> = { en, id, zh, vi };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export type { Dictionary };
