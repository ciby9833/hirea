import type { Metadata } from "next";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { absoluteUrl, localePath, site, siteUrl } from "./site";

/**
 * Builds canonical + hreflang alternates for a page.
 * `path` is the route below the locale segment, e.g. "services/eor".
 */
export function alternatesFor(path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};

  for (const locale of locales) {
    languages[localeMeta[locale].hreflang] = absoluteUrl(localePath(locale, path));
  }

  // Search engines use x-default for visitors whose language we do not target.
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));

  return { languages };
}

type PageMetaInput = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: readonly string[];
  /**
   * The home page shares a route segment with the root layout, so the layout's
   * title template never wraps it. Pass the full title here instead.
   */
  absoluteTitle?: string;
};

export function buildMetadata({
  locale,
  path = "",
  title,
  description,
  keywords,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(localePath(locale, path));

  return {
    metadataBase: new URL(siteUrl),
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: url,
      ...alternatesFor(path),
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: `${title} | ${site.shortName}`,
      description,
      locale: localeMeta[locale].ogLocale,
      // Images come from the app/[locale]/opengraph-image.tsx file convention.
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.shortName}`,
      description,
    },
  };
}

/** Renders a JSON-LD block. Kept tiny so pages can drop several in. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is generated from our own content, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationSchema(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: absoluteUrl(localePath(locale)),
    description,
    email: site.email,
    telephone: site.phone,
    areaServed: site.areaServed.map((code) => ({ "@type": "Country", name: code })),
    knowsLanguage: locales.map((code) => localeMeta[code].htmlLang),
    address: { "@type": "PostalAddress", addressCountry: "ID" },
    sameAs: site.sameAs,
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: absoluteUrl(localePath(locale)),
    name: site.name,
    inLanguage: localeMeta[locale].htmlLang,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function serviceSchema({
  locale,
  slug,
  name,
  description,
}: {
  locale: Locale;
  slug: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: absoluteUrl(localePath(locale, `services/${slug}`)),
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "Indonesia" },
    inLanguage: localeMeta[locale].htmlLang,
  };
}

export function breadcrumbSchema(
  locale: Locale,
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(localePath(locale, crumb.path)),
    })),
  };
}
