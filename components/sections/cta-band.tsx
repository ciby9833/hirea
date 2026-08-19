import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, site } from "@/lib/site";
import { ArrowIcon, MailIcon } from "../icons";

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="bg-page py-20 sm:py-24">
      <div className="container-page">
        <div
          data-reveal=""
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-8 py-14 text-center shadow-2xl shadow-brand-600/25 sm:px-16 sm:py-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="animate-float absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div
              className="animate-float absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
              style={{ animationDelay: "-7s" }}
            />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white text-balance-tight sm:text-4xl">
              {dict.cta.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-100">{dict.cta.body}</p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={localePath(locale, "contact")}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-50 sm:w-auto"
              >
                {dict.cta.primary}
                <ArrowIcon className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
              >
                <MailIcon className="h-4.5 w-4.5" />
                {dict.cta.secondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
