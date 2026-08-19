import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/lib/site";

type Crumb = { name: string; path: string };

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  locale: Locale;
  crumbs?: Crumb[];
};

export function PageHeader({ eyebrow, title, subtitle, locale, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 to-page" />
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-60" />
        <div className="animate-float absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-300/25 blur-3xl" />
      </div>

      <div className="container-page py-16 sm:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
              {crumbs.map((crumb, index) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {index === crumbs.length - 1 ? (
                    <span className="font-semibold text-ink-600">{crumb.name}</span>
                  ) : (
                    <Link
                      href={localePath(locale, crumb.path)}
                      className="transition hover:text-brand-700"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <span
              data-reveal=""
              className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              {eyebrow}
            </span>
          )}
          <h1
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "70ms" }}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-ink-900 text-balance-tight sm:text-5xl"
          >
            {title}
          </h1>
          {subtitle && (
            <p
              data-reveal=""
              style={{ ["--reveal-delay" as string]: "140ms" }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
