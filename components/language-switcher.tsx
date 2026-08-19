"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import { rememberLocale } from "@/lib/locale-cookie";
import { ChevronIcon, GlobeIcon } from "./icons";

type Props = {
  locale: Locale;
  label: string;
  className?: string;
};

/** Swaps the locale segment while keeping the rest of the path intact. */
function pathForLocale(pathname: string, next: Locale) {
  const segments = pathname.split("/");
  segments[1] = next;
  return segments.join("/") || `/${next}`;
}

export function LanguageSwitcher({ locale, label, className }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const remember = (next: Locale) => {
    rememberLocale(next);
    setOpen(false);
  };

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        className="flex items-center gap-1.5 rounded-full border border-ink-200 bg-white/70 px-3 py-2 text-sm font-medium text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
      >
        <GlobeIcon className="h-4 w-4" />
        <span className="hidden sm:inline">{localeMeta[locale].label}</span>
        <span className="sm:hidden">{locale.toUpperCase()}</span>
        <ChevronIcon
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 w-52 origin-top-right animate-fade-in overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-brand-950/10"
        >
          {locales.map((code) => {
            const active = code === locale;
            return (
              <li key={code}>
                <Link
                  href={pathForLocale(pathname, code)}
                  hrefLang={localeMeta[code].hreflang}
                  onClick={() => remember(code)}
                  role="option"
                  aria-selected={active}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                    active
                      ? "bg-brand-50 font-semibold text-brand-700"
                      : "text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  {localeMeta[code].label}
                  <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-ink-400">
                    {code}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
