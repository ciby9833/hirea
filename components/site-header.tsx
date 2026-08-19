"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, serviceSlugs } from "@/lib/site";
import { ChevronIcon, ServiceIcon } from "./icons";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteHeader({ locale, dict }: Props) {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [renderedPath, setRenderedPath] = useState(pathname);

  // Navigating away should close both menus. Adjusting during render rather
  // than in an effect avoids a flash of the open panel on the new page.
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const links = [
    { href: localePath(locale), label: dict.nav.home },
    { href: localePath(locale, "services"), label: dict.nav.services },
    { href: localePath(locale, "about"), label: dict.nav.about },
    { href: localePath(locale, "contact"), label: dict.nav.contact },
  ];

  const isActive = (href: string) =>
    href === localePath(locale) ? pathname === href : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-100 bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link href={localePath(locale)} className="shrink-0" aria-label={dict.brand.fullName}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const hasMenu = link.href === localePath(locale, "services");

            if (!hasMenu) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive(link.href)
                      ? "text-brand-700"
                      : "text-ink-600 hover:text-brand-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive(link.href) ? "text-brand-700" : "text-ink-600 hover:text-brand-700"
                  }`}
                >
                  {link.label}
                  <ChevronIcon
                    className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </Link>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3">
                    <div className="animate-fade-in grid grid-cols-2 gap-1 rounded-3xl border border-ink-100 bg-white p-2.5 shadow-2xl shadow-brand-950/10">
                      {serviceSlugs.map((slug) => {
                        const Icon = ServiceIcon[slug];
                        const service = dict.services.items[slug];
                        return (
                          <Link
                            key={slug}
                            href={localePath(locale, `services/${slug}`)}
                            className="group flex gap-3 rounded-2xl p-3 transition hover:bg-brand-50"
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                              <Icon className="h-4.5 w-4.5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-ink-900">
                                {service.title}
                              </span>
                              <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-ink-500">
                                {service.short}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={dict.common.languageLabel} />

          <Link
            href={localePath(locale, "contact")}
            className="hidden rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 hover:shadow-brand-600/35 md:inline-flex"
          >
            {dict.nav.cta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.common.close : dict.common.menu}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition hover:border-brand-300 lg:hidden"
          >
            <span className="relative block h-3.5 w-4.5">
              <span
                className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${
                  mobileOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full rounded bg-current transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${
                  mobileOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="animate-fade-in fixed inset-x-0 top-[var(--header-height)] bottom-0 z-40 overflow-y-auto border-t border-ink-100 bg-white lg:hidden">
          <div className="container-page py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-2xl px-4 py-3 text-base font-semibold transition ${
                    isActive(link.href) ? "bg-brand-50 text-brand-700" : "text-ink-800 hover:bg-ink-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <p className="mt-6 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-400">
              {dict.footer.servicesTitle}
            </p>
            <div className="mt-2 grid gap-1">
              {serviceSlugs.map((slug) => {
                const Icon = ServiceIcon[slug];
                return (
                  <Link
                    key={slug}
                    href={localePath(locale, `services/${slug}`)}
                    className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-ink-700 transition hover:bg-ink-50"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon className="h-4 w-4" />
                    </span>
                    {dict.services.items[slug].title}
                  </Link>
                );
              })}
            </div>

            <Link
              href={localePath(locale, "contact")}
              className="mt-6 flex w-full items-center justify-center rounded-full bg-brand-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25"
            >
              {dict.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
