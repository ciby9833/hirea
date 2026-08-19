import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, CheckIcon, ServiceIcon } from "@/components/icons";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { JsonLd, breadcrumbSchema, buildMetadata, serviceSchema } from "@/lib/seo";
import { localePath, serviceSlugs, type ServiceSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isServiceSlug(slug)) return {};

  const dict = getDictionary(locale);
  const service = dict.services.items[slug];

  return buildMetadata({
    locale,
    path: `services/${slug}`,
    title: service.title,
    description: service.short,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isServiceSlug(slug)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const service = dict.services.items[slug];
  const Icon = ServiceIcon[slug];

  const related = serviceSlugs.filter((item) => item !== slug).slice(0, 3);

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.services, path: "services" },
    { name: service.title, path: `services/${slug}` },
  ];

  return (
    <>
      <PageHeader
        eyebrow={dict.services.eyebrow}
        title={service.title}
        subtitle={service.short}
        locale={typedLocale}
        crumbs={crumbs}
      />

      <section className="bg-page py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <div
                data-reveal=""
                className="flex items-start gap-5 rounded-3xl border border-brand-100 bg-page-tint p-7"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="text-base leading-relaxed text-ink-700">{service.intro}</p>
              </div>

              <h2
                data-reveal=""
                className="mt-14 font-display text-2xl font-extrabold tracking-tight text-ink-900"
              >
                {dict.services.featuresTitle}
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {service.features.map((feature, index) => (
                  <article
                    key={feature.title}
                    data-reveal=""
                    style={{ ["--reveal-delay" as string]: `${(index % 2) * 90}ms` }}
                    className="group rounded-3xl border border-ink-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-950/5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{feature.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div
                data-reveal=""
                className="overflow-hidden rounded-3xl bg-ink-900 p-8 text-white"
              >
                <h2 className="font-display text-lg font-bold">{dict.services.outcomesTitle}</h2>
                <ul className="mt-6 space-y-4">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-sm leading-relaxed text-ink-200">{outcome}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={localePath(typedLocale, "contact")}
                  className="group mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 transition hover:bg-brand-50"
                >
                  {dict.common.talkToExpert}
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 bg-page-tint py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-900">
              {dict.services.relatedTitle}
            </h2>
            <Link
              href={localePath(typedLocale, "services")}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
            >
              {dict.common.backToServices}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => {
              const RelatedIcon = ServiceIcon[item];
              return (
                <Link
                  key={item}
                  href={localePath(typedLocale, `services/${item}`)}
                  data-reveal=""
                  style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
                  className="group rounded-3xl border border-ink-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-950/5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <RelatedIcon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-ink-900">
                    {dict.services.items[item].title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-500">
                    {dict.services.items[item].short}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand locale={typedLocale} dict={dict} />

      <JsonLd
        data={[
          serviceSchema({
            locale: typedLocale,
            slug,
            name: service.title,
            description: service.intro,
          }),
          breadcrumbSchema(typedLocale, crumbs),
        ]}
      />
    </>
  );
}
