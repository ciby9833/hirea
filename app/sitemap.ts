import type { MetadataRoute } from "next";
import { defaultLocale, localeMeta, locales } from "@/i18n/config";
import { absoluteUrl, localePath, serviceSlugs } from "@/lib/site";

/** Every route below the locale segment, with its relative crawl priority. */
const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "services", priority: 0.9, changeFrequency: "monthly" },
  { path: "about", priority: 0.7, changeFrequency: "monthly" },
  { path: "contact", priority: 0.7, changeFrequency: "monthly" },
  ...serviceSlugs.map((slug) => ({
    path: `services/${slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: absoluteUrl(localePath(locale, route.path)),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((code) => [
              localeMeta[code].hreflang,
              absoluteUrl(localePath(code, route.path)),
            ]),
          ),
          "x-default": absoluteUrl(localePath(defaultLocale, route.path)),
        },
      },
    })),
  );
}
