import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "./section-heading";

export function Process({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />
      </div>

      <div className="container-page relative">
        <SectionHeading
          eyebrow={dict.process.eyebrow}
          title={dict.process.title}
          subtitle={dict.process.subtitle}
          tone="dark"
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {dict.process.steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
              className="group relative rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/10"
            >
              <span className="font-display text-4xl font-extrabold text-white/15 transition-colors duration-300 group-hover:text-brand-400/60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">{step.body}</p>

            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
