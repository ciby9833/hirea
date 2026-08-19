import type { Dictionary } from "@/i18n/dictionaries";

export function Industries({ dict }: { dict: Dictionary }) {
  const items = [...dict.industries.items, ...dict.industries.items];

  return (
    <section className="border-y border-ink-100 bg-white py-10">
      <div className="container-page">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
          {dict.industries.title}
        </p>
      </div>
      <div className="mask-fade-x mt-7 overflow-hidden">
        <ul className="animate-marquee flex w-max items-center gap-4">
          {items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-center gap-3 whitespace-nowrap rounded-full border border-ink-100 bg-page-tint px-6 py-2.5 text-sm font-semibold text-ink-600"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
