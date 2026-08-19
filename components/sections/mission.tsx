import type { Dictionary } from "@/i18n/dictionaries";
import { CheckIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function Mission({ dict }: { dict: Dictionary }) {
  const columns = [
    { title: dict.mission.missionTitle, points: dict.mission.missionPoints },
    { title: dict.mission.visionTitle, points: dict.mission.visionPoints },
  ];

  return (
    <section className="bg-page py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={dict.mission.eyebrow} title={dict.mission.sectionTitle} />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {columns.map((column, index) => (
            <div
              key={column.title}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${index * 100}ms` }}
              className="rounded-3xl border border-ink-100 bg-page-tint p-8"
            >
              <h3 className="font-display text-xl font-bold text-ink-900">{column.title}</h3>
              <ul className="mt-5 space-y-3.5">
                {column.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span className="text-sm leading-relaxed text-ink-600">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3
          data-reveal=""
          className="mt-16 text-center font-display text-xl font-extrabold tracking-tight text-ink-900"
        >
          {dict.mission.valuesTitle}
        </h3>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.mission.values.map((value, index) => (
            <div
              key={value.title}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
              className="group rounded-3xl border border-ink-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-950/5"
            >
              <span className="inline-block h-1.5 w-10 rounded-full bg-gradient-to-r from-brand-600 to-accent-500 transition-all duration-300 group-hover:w-16" />
              <h4 className="mt-5 font-display text-base font-bold text-ink-900">{value.title}</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{value.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
