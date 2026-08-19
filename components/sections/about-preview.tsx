import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath } from "@/lib/site";
import { ArrowIcon, CheckIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function AboutPreview({
  locale,
  dict,
  withCta = true,
  showHeading = true,
}: {
  locale: Locale;
  dict: Dictionary;
  withCta?: boolean;
  /** Off on /about, where the page header already carries the same title. */
  showHeading?: boolean;
}) {
  return (
    <section className="bg-page py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-20">
          <div className={showHeading ? "" : "lg:sticky lg:top-28"}>
            {showHeading && (
              <SectionHeading
                eyebrow={dict.about.eyebrow}
                title={dict.about.title}
                subtitle={dict.about.lead}
                align="left"
              />
            )}

            <div
              data-reveal=""
              style={{ ["--reveal-delay" as string]: "120ms" }}
              className={`rounded-3xl border border-brand-100 bg-page-tint p-7 ${
                showHeading ? "mt-9" : ""
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                {dict.about.focusTitle}
              </p>
              <ul className="mt-4 space-y-3">
                {dict.about.focus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {withCta && (
              <Link
                data-reveal=""
                style={{ ["--reveal-delay" as string]: "180ms" }}
                href={localePath(locale, "about")}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
              >
                {dict.common.learnMore}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>

          <ol className="relative space-y-5 border-l border-dashed border-ink-200 pl-8">
            {dict.about.blocks.map((block, index) => (
              <li
                key={block.title}
                data-reveal=""
                style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                className="group relative rounded-3xl border border-ink-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-950/5"
              >
                <span className="absolute -left-[2.6rem] top-8 flex h-8 w-8 items-center justify-center rounded-full border-4 border-page bg-brand-600 font-display text-xs font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold text-ink-900">{block.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{block.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
