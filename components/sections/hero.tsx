import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath } from "@/lib/site";
import { ArrowIcon } from "../icons";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden">
      {/* Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-page-tint to-page" />
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="animate-float absolute -left-24 top-[-6rem] h-[26rem] w-[26rem] rounded-full bg-brand-400/25 blur-3xl" />
        <div
          className="animate-float absolute -right-16 top-24 h-[22rem] w-[22rem] rounded-full bg-accent-400/20 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="container-page pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <span
            data-reveal=""
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
            </span>
            {dict.hero.eyebrow}
          </span>

          <h1
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "80ms" }}
            className="mt-7 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink-900 text-balance-tight sm:text-6xl lg:text-[4.25rem]"
          >
            {dict.hero.titleLead}
            {/* The Chinese lead ends in a full-width comma, which already carries its own space. */}
            {locale === "zh" ? "" : " "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-accent-500 bg-clip-text text-transparent">
                {dict.hero.titleHighlight}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 320 16"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 hidden h-3 w-full text-accent-400/80 lg:block"
              >
                <path
                  d="M3 11c60-6 130-9 314-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "160ms" }}
            className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
          >
            {dict.hero.subtitle}
          </p>

          <div
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "240ms" }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href={localePath(locale, "contact")}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-600/30 sm:w-auto"
            >
              {dict.hero.primaryCta}
              <ArrowIcon className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={localePath(locale, "services")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink-200 bg-white/80 px-7 py-4 text-base font-semibold text-ink-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 sm:w-auto"
            >
              {dict.hero.secondaryCta}
            </Link>
          </div>

          <p
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "320ms" }}
            className="mt-7 text-sm text-ink-400"
          >
            {dict.hero.trustLine}
          </p>
        </div>

        {/* Stats */}
        <dl
          data-reveal=""
          style={{ ["--reveal-delay" as string]: "380ms" }}
          className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-100 bg-ink-100 shadow-xl shadow-brand-950/5 lg:grid-cols-4"
        >
          {dict.hero.stats.map((stat) => (
            <div key={stat.label} className="bg-white/90 px-6 py-7 text-center backdrop-blur">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-extrabold tracking-tight text-brand-700 sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-2 block text-sm text-ink-500">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
