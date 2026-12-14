interface AlohaLogoProps {
  inverted?: boolean;
}

export function AlohaLogo({ inverted = false }: AlohaLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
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

      <span className="leading-none">
        <span
          className={`font-editorial block text-lg font-bold tracking-tight sm:text-xl ${
            inverted ? "text-white" : "text-[var(--ink)]"
          }`}
        >
          Healthyyfyou
        </span>
        <span
          className={`mt-0.5 block text-[11px] font-medium sm:text-xs ${
            inverted ? "text-slate-300" : "text-[var(--muted)]"
          }`}
        >
          New India Health Guide
        </span>
      </span>
    </span>
  );
}
