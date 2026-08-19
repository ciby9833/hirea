type LogoProps = {
  className?: string;
  /** Inverted palette for use on dark backgrounds. */
  variant?: "default" | "light";
};

export function Logo({ className, variant = "default" }: LogoProps) {
  const light = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        className="h-9 w-9 shrink-0 overflow-visible"
      >
        <defs>
          <linearGradient id="hgb-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2b84f5" />
            <stop offset="100%" stopColor="#0a4fbe" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="11"
          fill={light ? "#ffffff" : "url(#hgb-mark)"}
        />
        <path
          d="M13.5 12.5v15M26.5 12.5v15M13.5 20h13"
          stroke={light ? "#0a4fbe" : "#ffffff"}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M6 33.5c6.5 6 20.5 5 27.5-6.5"
          fill="none"
          stroke="#f4801f"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="35.2" cy="26.6" r="2.6" fill="#f4801f" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.35rem] font-extrabold tracking-tight ${
            light ? "text-white" : "text-ink-900"
          }`}
        >
          HIREA
        </span>
        <span
          className={`mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] ${
            light ? "text-brand-200" : "text-brand-600"
          }`}
        >
          Group Bhuana
        </span>
      </span>
    </span>
  );
}
