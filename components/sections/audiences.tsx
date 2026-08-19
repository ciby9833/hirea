import type { Dictionary } from "@/i18n/dictionaries";
import { CheckIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function Audiences({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-page-tint py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow={dict.audiences.eyebrow}
          title={dict.audiences.title}
          subtitle={dict.audiences.subtitle}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {dict.audiences.items.map((item, index) => {
            const primary = index === 0;
            return (
              <article
                key={item.title}
                data-reveal=""
                style={{ ["--reveal-delay" as string]: `${index * 110}ms` }}
                className={`group relative overflow-hidden rounded-[1.75rem] p-8 transition duration-300 hover:-translate-y-1 sm:p-10 ${
                  primary
                    ? "bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white shadow-2xl shadow-brand-600/25"
                    : "border border-ink-100 bg-white shadow-sm hover:shadow-xl hover:shadow-brand-950/5"
                }`}
              >
                {primary && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  />
                )}

                <span
                  className={`relative inline-flex rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] ${
                    primary ? "bg-white/15 text-white" : "bg-brand-50 text-brand-700"
                  }`}
                >
                  {item.tag}
                </span>

                <h3
                  className={`relative mt-5 font-display text-2xl font-bold leading-snug ${
                    primary ? "text-white" : "text-ink-900"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`relative mt-3 text-sm leading-relaxed ${
                    primary ? "text-brand-100" : "text-ink-500"
                  }`}
                >
                  {item.body}
                </p>

                <ul className="relative mt-7 space-y-4">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          primary ? "bg-white/20 text-white" : "bg-brand-600 text-white"
                        }`}
                      >
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span
                        className={`text-sm leading-relaxed ${
                          primary ? "text-brand-50" : "text-ink-600"
                        }`}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
