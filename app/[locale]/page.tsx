import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPreview } from "@/components/sections/about-preview";
import { Advantages } from "@/components/sections/advantages";
import { Audiences } from "@/components/sections/audiences";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Mission } from "@/components/sections/mission";
import { Process } from "@/components/sections/process";
import { ServicesGrid } from "@/components/sections/services-grid";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { JsonLd, buildMetadata, faqSchema } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title: dict.meta.home.title,
    absoluteTitle: `${site.shortName} ${site.name} — ${dict.meta.home.title}`,
    description: dict.meta.home.description,
    keywords: dict.meta.home.keywords,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <>
      <Hero locale={typedLocale} dict={dict} />
      <Industries dict={dict} />
      <AboutPreview locale={typedLocale} dict={dict} />
      <Audiences dict={dict} />
      <ServicesGrid locale={typedLocale} dict={dict} />
      <Process dict={dict} />
      <Advantages dict={dict} />
      <Mission dict={dict} />
      <Faq dict={dict} />
      <CtaBand locale={typedLocale} dict={dict} />

      <JsonLd data={faqSchema(dict.faq.items)} />
    </>
  );
}
