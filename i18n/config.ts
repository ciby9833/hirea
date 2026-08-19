export const locales = ["en", "id", "zh", "vi"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Metadata used by the language switcher, <html lang>, hreflang tags and the sitemap. */
export const localeMeta: Record<
  Locale,
  {
    label: string;
    englishLabel: string;
    htmlLang: string;
    hreflang: string;
    /** Open Graph wants language_TERRITORY, which is not the same as the hreflang value. */
    ogLocale: string;
    dir: "ltr";
  }
> = {
  en: {
    label: "English",
    englishLabel: "English",
    htmlLang: "en",
    hreflang: "en",
    ogLocale: "en_US",
    dir: "ltr",
  },
  id: {
    label: "Bahasa Indonesia",
    englishLabel: "Indonesian",
    htmlLang: "id",
    hreflang: "id",
    ogLocale: "id_ID",
    dir: "ltr",
  },
  zh: {
    label: "简体中文",
    englishLabel: "Chinese",
    htmlLang: "zh-Hans",
    hreflang: "zh-Hans",
    ogLocale: "zh_CN",
    dir: "ltr",
  },
  vi: {
    label: "Tiếng Việt",
    englishLabel: "Vietnamese",
    htmlLang: "vi",
    hreflang: "vi",
    ogLocale: "vi_VN",
    dir: "ltr",
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Maps a BCP-47 tag from the visitor's environment onto a supported locale.
 * Anything we do not support falls back to English, per requirement.
 */
export function resolveLocale(tag: string): Locale | null {
  const normalized = tag.trim().toLowerCase();
  if (!normalized) return null;

  // Exact match first (en, id, zh, vi).
  if (isLocale(normalized)) return normalized;

  const [base] = normalized.split("-");

  // Chinese variants: zh-CN / zh-Hans / zh-SG / zh-TW / zh-HK all map to zh.
  if (base === "zh") return "zh";
  // Indonesian is sometimes still announced with the legacy "in" code.
  if (base === "id" || base === "in") return "id";
  if (base === "vi") return "vi";
  if (base === "en") return "en";

  return null;
}

/**
 * Parses an Accept-Language header, honouring q-weights, and returns the best
 * supported locale. Returns the default locale when nothing matches.
 */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale {
  if (!header) return defaultLocale;

  const candidates = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const quality = qParam ? Number.parseFloat(qParam.split("=")[1]) : 1;
      return { tag: tag.trim(), quality: Number.isNaN(quality) ? 0 : quality };
    })
    .filter((c) => c.tag && c.quality > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const candidate of candidates) {
    const match = resolveLocale(candidate.tag);
    if (match) return match;
  }

  return defaultLocale;
}

export const LOCALE_COOKIE = "hgb_locale";
