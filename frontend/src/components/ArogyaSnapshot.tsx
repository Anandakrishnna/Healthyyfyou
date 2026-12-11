import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Select who needs cover",
    description:
      "Match yourself, a family floater, senior parents (60+), or a threshold top-up plan.",
  },
  {
    step: "02",
    title: "Inspect verified terms",
    description:
      "Check room-rent caps, ICU limits, AYUSH cover, co-pays, and waiting periods in plain tables.",
  },
  {
    step: "03",
    title: "Weigh every limitation",
    description:
      "Review real sub-limits, co-pay percentages, and eligibility restrictions before deciding.",
  },
  {
    step: "04",
    title: "Connect when ready",
    description:
      "Final premium quotes and policy issuance happen directly through an IRDAI-licensed advisor.",
  },
];

export function ArogyaSnapshot() {
  const arogya = NEW_INDIA_POLICIES[0];

  return (
    <>
      <section
        id="arogya-facts"
        className="w-full border-b border-[var(--line)] bg-[var(--paper)]"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
              Flagship Reference Data · UIN {arogya.uin}
            </p>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              Arogya Sanjeevani Policy, line by line.
            </h2>
            <p className="text-sm leading-relaxed opacity-85 sm:text-base">
              Every figure below is taken directly from New India Assurance&rsquo;s
              published Arogya Sanjeevani Policy terms—so you can review exact caps and
              waiting periods without reading a 40-page PDF.
            </p>
            <aside className="rounded-xl border border-[var(--rose)] bg-[var(--surface)] p-5 text-sm leading-relaxed">
              <p className="font-semibold text-[var(--rose)]">
                Before choosing Arogya Sanjeevani
              </p>
              <p className="mt-1.5 opacity-90">{arogya.keyLimitation}</p>
            </aside>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-[var(--line)] bg-[var(--paper)]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Attribute</th>
                    <th className="px-5 py-4 font-semibold">Published Policy Term</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {arogya.facts.slice(0, 10).map((row) => (
                    <tr key={row.attribute}>
                      <td className="w-2/5 px-5 py-4 align-top font-medium">
                        {row.attribute}
                      </td>
                      <td className="px-5 py-4 opacity-85">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="w-full border-b border-[var(--line)] bg-[var(--surface)]"
      >
        <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
              How It Works
            </p>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              Four clear steps from comparison to cover.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6"
              >
                <span className="font-editorial text-3xl font-bold text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
