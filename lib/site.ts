import type { Locale } from "@/i18n/config";

/** Set NEXT_PUBLIC_SITE_URL in production so canonical/hreflang/sitemap URLs are absolute. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hireagroupbhuana.com"
).replace(/\/$/, "");

export const site = {
  name: "Hirea Group Bhuana",
  shortName: "HGB",
  legalName: "Hirea Group Bhuana",
  email: "hireagroupbhuana@gmail.com",
  phone: "+8617317654221",
  phoneDisplay: "173 1765 4221",
  wechat: "17317654221",
  contactPerson: "Moonly",
  foundingCountry: "ID",
  areaServed: ["ID", "CN", "SG", "VN"],
  sameAs: [] as string[],
} as const;

/** Order matters: it drives the services menu, the sitemap and the "related" rail. */
export const serviceSlugs = [
  "eor",
  "hro",
  "recruitment",
  "company-setup",
  "visa",
  "tax",
  "hr-consulting",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function localePath(locale: Locale, path = "") {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export function absoluteUrl(path = "") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
