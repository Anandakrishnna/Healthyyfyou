import { ArogyaLimitsCalculator } from "@/components/ArogyaLimitsCalculator";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";

const POLICY_GUIDELINES = [
  {
    step: "01",
    title: "Match UIN, CIS & wording",
    description:
      "Always match the policy UIN and effective date to the current Customer Information Sheet (CIS), prospectus, and policy wording.",
  },
  {
    step: "02",
    title: "Confirm plan eligibility",
    description:
      "Group, bank-affinity, CGHS (such as Paripoorna Ayush Bima), and government schemes may not be open to individual retail buyers.",
  },
  {
    step: "03",
    title: "Check sub-limits, not just SI",
    description:
      "Compare daily room-rent and ICU caps, cataract/modern procedure ceilings, and top-up per-claim vs. aggregate thresholds.",
  },
  {
    step: "04",
    title: "Verify waits, co-pays & network",
    description:
      "Distinguish co-pay, deductibles, and zone co-pay; confirm initial, specified-illness, and PED waits plus cashless hospital status.",
  },
];

export function ArogyaSnapshot() {
  const arogya = NEW_INDIA_POLICIES[0];

  return (
    <>
      <section
        id="arogya-facts"
        className="w-full scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper)]"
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
            <aside className="rounded-xl border border-[var(--rose)]/45 bg-[var(--surface)] p-5 text-sm leading-relaxed">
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

          <div className="lg:col-span-12">
            <ArogyaLimitsCalculator />
          </div>
        </div>
      </section>

      <section
        id="policy-guidelines"
        className="relative w-full scroll-mt-24 overflow-hidden border-b border-[var(--line)] bg-[var(--surface)]"
      >
        {/* Subtle decorative background circles behind Policy Guidelines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-[var(--accent)]/[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[var(--teal)]/[0.08]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
              Policy Guidelines
            </p>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              Essential guidelines before you pick a policy.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {POLICY_GUIDELINES.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--line)] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <span className="font-editorial inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/15 text-xl font-bold text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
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
