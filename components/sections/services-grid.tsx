import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, serviceSlugs } from "@/lib/site";
import { ArrowIcon, ServiceIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function ServicesGrid({
  locale,
  dict,
  showHeading = true,
}: {
  locale: Locale;
  dict: Dictionary;
  showHeading?: boolean;
}) {
  return (
    <section className="bg-page py-20 sm:py-28">
      <div className="container-page">
        {showHeading && (
          <SectionHeading
            eyebrow={dict.services.eyebrow}
            title={dict.services.title}
            subtitle={dict.services.subtitle}
          />
        )}

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceSlugs.map((slug, index) => {
            const service = dict.services.items[slug];
            const Icon = ServiceIcon[slug];

            return (
              <Link
                key={slug}
                href={localePath(locale, `services/${slug}`)}
                data-reveal=""
                style={{ ["--reveal-delay" as string]: `${(index % 3) * 90}ms` }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-950/8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-brand-100/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>

                <h3 className="relative mt-6 font-display text-lg font-bold leading-snug text-ink-900">
                  {service.title}
                </h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-ink-500">
                  {service.short}
                </p>

                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  {dict.common.learnMore}
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Link>
            );
          })}

          {/* Trailing CTA tile keeps the 7-item grid visually balanced. */}
          <div
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "180ms" }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink-900 p-7 text-white sm:col-span-2 lg:col-span-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-600/40 blur-3xl"
            />
            <div className="relative">
              <h3 className="font-display text-xl font-bold">{dict.services.ctaTitle}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-300">
                {dict.services.ctaBody}
              </p>
            </div>
            <Link
              href={localePath(locale, "contact")}
              className="group relative mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-900 transition hover:bg-brand-50"
            >
              {dict.common.talkToExpert}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
