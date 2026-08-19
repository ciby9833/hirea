import type { Dictionary } from "@/i18n/dictionaries";
import { SparkIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function Advantages({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-page-tint py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow={dict.advantages.eyebrow}
          title={dict.advantages.title}
          subtitle={dict.advantages.subtitle}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {dict.advantages.items.map((item, index) => (
            <article
              key={item.title}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${(index % 2) * 100}ms` }}
              className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-950/8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-50/70 transition-transform duration-500 group-hover:scale-125"
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-600/25">
                <SparkIcon className="h-5.5 w-5.5" />
              </span>
              <h3 className="relative mt-6 font-display text-lg font-bold leading-snug text-ink-900">
                {item.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-ink-500">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
