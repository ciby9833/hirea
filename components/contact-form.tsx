"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceSlugs } from "@/lib/site";
import { ArrowIcon, CheckIcon } from "./icons";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-2xl border border-ink-200 bg-white px-4 py-3.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/12";

const labelClass = "block text-sm font-semibold text-ink-800";

export function ContactForm({ dict, email }: { dict: Dictionary; email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const t = dict.contact.form;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-brand-200 bg-page-tint p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-6 font-display text-xl font-bold text-ink-900">{t.successTitle}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-500">{t.successBody}</p>
        <a
          href={`mailto:${email}`}
          className="mt-5 text-sm font-semibold text-brand-700 underline underline-offset-4"
        >
          {email}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-ink-100 bg-white p-7 shadow-xl shadow-brand-950/5 sm:p-9"
      noValidate
    >
      {/* Honeypot: real people never see or fill this. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="company-website">Website</label>
        <input id="company-website" name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            {t.name} <span className="text-accent-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder={t.namePlaceholder}
            className={`${fieldClass} mt-2`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="company">
            {t.company}
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder={t.companyPlaceholder}
            className={`${fieldClass} mt-2`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            {t.email} <span className="text-accent-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            className={`${fieldClass} mt-2`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            {t.phone}
          </label>
          <input
            id="phone"
            name="phone"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            className={`${fieldClass} mt-2`}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="interest">
            {t.interest}
          </label>
          <select id="interest" name="interest" defaultValue="" className={`${fieldClass} mt-2`}>
            <option value="" disabled>
              {t.interestPlaceholder}
            </option>
            {serviceSlugs.map((slug) => (
              <option key={slug} value={slug}>
                {dict.services.items[slug].title}
              </option>
            ))}
            <option value="other">{t.interestOther}</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="message">
            {t.message} <span className="text-accent-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder={t.messagePlaceholder}
            className={`${fieldClass} mt-2 resize-y`}
          />
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 rounded-2xl border border-accent-500/30 bg-accent-500/8 px-4 py-3 text-sm text-ink-700"
        >
          <strong className="font-semibold">{t.errorTitle}</strong> {t.errorBody}{" "}
          <a href={`mailto:${email}`} className="font-semibold text-brand-700 underline">
            {email}
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? t.submitting : t.submit}
        {status !== "submitting" && (
          <ArrowIcon className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
        )}
      </button>

      <p className="mt-4 text-center text-xs text-ink-400">{t.privacy}</p>
    </form>
  );
}
