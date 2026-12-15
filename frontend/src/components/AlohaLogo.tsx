interface AlohaLogoProps {
  inverted?: boolean;
}

export function AlohaLogo({ inverted = false }: AlohaLogoProps) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2 sm:gap-3">
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
      >
        <rect
          x="3"
          y="3"
          width="32"
          height="32"
          rx="10"
          fill={inverted ? "#1874D0" : "var(--teal)"}
        />
        <path
          d="M19 11V27M11 19H27"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="27.5" cy="10.5" r="3.2" fill="var(--accent)" />
      </svg>

      <span className="min-w-0 leading-none">
        <span
          className={`font-editorial block truncate text-base font-bold tracking-tight sm:text-xl ${
            inverted ? "text-white" : "text-[var(--ink)]"
          }`}
        >
          Healthyyfyou
        </span>
        <span
          className={`mt-0.5 block truncate text-[10px] font-medium sm:text-xs ${
            inverted ? "text-slate-300" : "text-[var(--muted)]"
          }`}
        >
          New India Health Guide
        </span>
      </span>
    </span>
  );
}
