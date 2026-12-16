interface AlohaLogoProps {
  inverted?: boolean;
}

export function AlohaLogo({ inverted = false }: AlohaLogoProps) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-7 w-7 shrink-0"
      >
        <path
          d="M16 3.5L26 7.5V15.8C26 22.1 21.7 27.3 16 29C10.3 27.3 6 22.1 6 15.8V7.5L16 3.5Z"
          fill={inverted ? "rgba(255,255,255,0.12)" : "#E7F1FF"}
          stroke={inverted ? "#FFFFFF" : "#0056D2"}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>

      <span
        className={`font-editorial truncate text-lg font-semibold tracking-tight sm:text-xl ${
          inverted ? "text-white" : "text-[var(--ink)]"
        }`}
      >
        Healthyyfyou
      </span>
    </span>
  );
}
