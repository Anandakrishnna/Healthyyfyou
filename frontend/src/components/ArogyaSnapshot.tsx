const POLICY_GUIDELINES = [
  {
    step: "01",
    title: "Check your age bracket",
    description:
      "Confirm whether each member fits 18–45, 45–60, or 60+ entry rules before selecting.",
  },
  {
    step: "02",
    title: "Read room & ICU limits",
    description:
      "Check daily room rent caps, ICU limits, and co-pay shares—not just the cover amount.",
  },
  {
    step: "03",
    title: "Confirm waiting periods",
    description:
      "Check 30-day initial, 12–36 month specific, and pre-existing illness waiting terms.",
  },
  {
    step: "04",
    title: "Open the official PDF",
    description:
      "Review the current Customer Information Sheet (CIS) and network hospital list before buying.",
  },
];

export function ArogyaSnapshot() {
  return (
    <section
      id="policy-guidelines"
      className="relative w-full scroll-mt-24 overflow-hidden border-b border-[var(--line)] bg-white"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
            Simple Buying Guidelines
          </p>
          <h2 className="text-2xl font-semibold sm:text-4xl">
            Four quick checks before you choose.
          </h2>
          <p className="text-base text-[var(--muted)]">
            Short, clear steps you can scan in under a minute.
          </p>
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POLICY_GUIDELINES.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xs"
            >
              <span className="font-editorial inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/15 text-xl font-bold text-[var(--accent)]">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
