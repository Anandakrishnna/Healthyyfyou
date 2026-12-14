const POLICY_GUIDELINES = [
  {
    step: "01",
    title: "Match your age group",
    description:
      "Check whether every applicant fits 18–45, 45–60, or 60+ entry rules before applying.",
  },
  {
    step: "02",
    title: "Review room & ICU limits",
    description:
      "Verify daily room rent caps, ICU limits, and mandatory co-pays alongside cover amount.",
  },
  {
    step: "03",
    title: "Confirm waiting periods",
    description:
      "Check 30-day initial waits, 12–36 month procedure waits, and pre-existing disease terms.",
  },
  {
    step: "04",
    title: "Read the official PDF",
    description:
      "Open the Customer Information Sheet (CIS) and verify your local cashless hospital network.",
  },
];

export function ArogyaSnapshot() {
  return (
    <section
      id="policy-guidelines"
      className="w-full scroll-mt-24 border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
            Buying Checklist
          </p>
          <h2 className="text-2xl font-bold text-[var(--ink)] sm:text-4xl">
            Four clear checks before you decide.
          </h2>
          <p className="text-base text-[var(--muted)]">
            Simple checkpoints to keep claims predictable.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POLICY_GUIDELINES.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[var(--line)] bg-white p-6 shadow-2xs"
            >
              <span className="font-editorial inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--teal)]/10 text-base font-bold text-[var(--teal)]">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">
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
