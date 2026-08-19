import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/sections/page-header";
import { AboutPreview } from "@/components/sections/about-preview";
import { Advantages } from "@/components/sections/advantages";
import { Audiences } from "@/components/sections/audiences";
import { CtaBand } from "@/components/sections/cta-band";
import { Mission } from "@/components/sections/mission";
import { Process } from "@/components/sections/process";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    path: "about",
    title: dict.meta.about.title,
    description: dict.meta.about.description,
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <>
      <PageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        subtitle={dict.about.lead}
        locale={typedLocale}
        crumbs={[
          { name: dict.nav.home, path: "" },
          { name: dict.nav.about, path: "about" },
        ]}
      />
      <AboutPreview locale={typedLocale} dict={dict} withCta={false} showHeading={false} />
      <Mission dict={dict} />
      <Audiences dict={dict} />
      <Advantages dict={dict} />
      <Process dict={dict} />
      <CtaBand locale={typedLocale} dict={dict} />

      <JsonLd
        data={breadcrumbSchema(typedLocale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.about, path: "about" },
        ])}
      />
    </>
  );
}
