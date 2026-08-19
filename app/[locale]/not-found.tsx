import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/lib/site";

export default function NotFound() {
  // Route-group not-found pages cannot read params, so fall back to English.
  const dict = getDictionary(defaultLocale);

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 to-page" />
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-60" />
      </div>

      <div className="container-page text-center">
        <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
        <h1 className="mt-6 font-display text-3xl font-extrabold text-ink-900">
          {dict.notFound.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-ink-500">{dict.notFound.body}</p>
        <Link
          href={localePath(defaultLocale)}
          className="mt-8 inline-flex rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
        >
          {dict.notFound.cta}
        </Link>
      </div>
    </section>
  );
}
