import type { Dictionary } from "@/i18n/dictionaries";
import { ChevronIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-page-tint py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow={dict.faq.eyebrow}
          title={dict.faq.title}
          subtitle={dict.faq.subtitle}
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {dict.faq.items.map((item, index) => (
            <details
              key={item.q}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${index * 60}ms` }}
              className="group overflow-hidden rounded-2xl border border-ink-100 bg-white transition-colors duration-200 open:border-brand-200 hover:border-brand-200"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 group-open:rotate-180 group-open:bg-brand-600 group-open:text-white">
                  <ChevronIcon className="h-4 w-4" />
                </span>
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-ink-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
