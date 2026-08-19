import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { PageHeader } from "@/components/sections/page-header";
import { Process } from "@/components/sections/process";
import { ServicesGrid } from "@/components/sections/services-grid";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  JsonLd,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  serviceSchema,
} from "@/lib/seo";
import { serviceSlugs } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    path: "services",
    title: dict.meta.services.title,
    description: dict.meta.services.description,
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <>
      <PageHeader
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        subtitle={dict.services.subtitle}
        locale={typedLocale}
        crumbs={[
          { name: dict.nav.home, path: "" },
          { name: dict.nav.services, path: "services" },
        ]}
      />
      <ServicesGrid locale={typedLocale} dict={dict} showHeading={false} />
      <Process dict={dict} />
      <Faq dict={dict} />
      <CtaBand locale={typedLocale} dict={dict} />

      <JsonLd
        data={[
          breadcrumbSchema(typedLocale, [
            { name: dict.nav.home, path: "" },
            { name: dict.nav.services, path: "services" },
          ]),
          faqSchema(dict.faq.items),
          ...serviceSlugs.map((slug) =>
            serviceSchema({
              locale: typedLocale,
              slug,
              name: dict.services.items[slug].title,
              description: dict.services.items[slug].short,
            }),
          ),
        ]}
      />
    </>
  );
}
