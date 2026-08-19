type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className,
}: Props) {
  const dark = tone === "dark";

  return (
    <div
      data-reveal=""
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className ?? ""}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
            dark ? "bg-white/10 text-brand-200" : "bg-brand-50 text-brand-700"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-brand-300" : "bg-brand-600"}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-balance-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-ink-300" : "text-ink-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
