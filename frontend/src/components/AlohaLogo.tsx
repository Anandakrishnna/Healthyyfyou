export function AlohaLogo() {
  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer soft teal shield-arch */}
        <path
          d="M19 3C11.5 6.2 6 8 6 17.5C6 26.2 12.2 32.1 19 35C25.8 32.1 32 26.2 32 17.5C32 8 26.5 6.2 19 3Z"
          fill="var(--teal)"
        />
        {/* Inner stylized Kerala lotus / leaf arch */}
        <path
          d="M19 10.5C14.7 13.8 12.5 18.2 12.5 22.2C12.5 25.4 15.3 27.8 19 28.8C22.7 27.8 25.5 25.4 25.5 22.2C25.5 18.2 23.3 13.8 19 10.5Z"
          fill="var(--paper)"
        />
        {/* Marigold sun / health core */}
        <circle cx="19" cy="21" r="3.4" fill="var(--accent)" />
      </svg>

      <span className="leading-none">
        <span className="font-editorial block text-xl font-bold tracking-tight">
          ALOHA
        </span>
        <span className="mt-1 block text-xs opacity-75">
          New India Health Plans
        </span>
      </span>
    </span>
  );
}
