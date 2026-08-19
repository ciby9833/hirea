import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, serviceSlugs, site } from "@/lib/site";
import { MailIcon, PhoneIcon } from "./icons";
import { Logo } from "./logo";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteFooter({ locale, dict }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-900 text-ink-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl"
      />

      <div className="container-page relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
              {dict.footer.about}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {dict.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link
                    href={localePath(locale, `services/${slug}`)}
                    className="text-sm text-ink-400 transition hover:text-white"
                  >
                    {dict.services.items[slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {dict.footer.companyTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href={localePath(locale)}
                  className="text-sm text-ink-400 transition hover:text-white"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "about")}
                  className="text-sm text-ink-400 transition hover:text-white"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "services")}
                  className="text-sm text-ink-400 transition hover:text-white"
                >
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "contact")}
                  className="text-sm text-ink-400 transition hover:text-white"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-2.5 text-sm text-ink-400 transition hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-brand-400" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="group flex items-center gap-2.5 text-sm text-ink-400 transition hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-400" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="pl-6.5 text-xs text-ink-500">{dict.contact.phoneNote}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. {dict.footer.rights}
          </p>
          <p className="text-ink-500">{dict.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
