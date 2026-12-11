import { AlohaLogo } from "@/components/AlohaLogo";

export function Footer() {
  return (
    <footer id="disclosures" className="w-full bg-[var(--paper)]">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-[var(--line)] pb-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <AlohaLogo />
            <p className="max-w-sm pt-2 text-sm leading-relaxed opacity-80">
              Clear policy comparisons for New India Assurance Mediclaim plans, backed by
              published product terms and UIN references.
            </p>
          </div>

          <div className="space-y-3 text-xs leading-relaxed opacity-80 md:col-span-7">
            <p className="font-semibold uppercase tracking-wide opacity-100">
              Important Policy &amp; Regulatory Notice
            </p>
            <p>
              This platform summarizes public New India Assurance product pages and is not
              an insurance contract or binding premium quote. The current Policy Schedule,
              Customer Information Sheet (CIS), policy wording, endorsements, and accepted
              proposal control all claims and eligibility.
            </p>
            <p>
              Policy solicitation, final premium quoting, and issuance are performed
              exclusively by an IRDAI-licensed partner. User contact details are never
              shared without explicit consent under India&rsquo;s DPDP Act.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs opacity-70">
          <p>© {new Date().getFullYear()} ALOHA</p>
          <p>Source basis: New India Assurance public product disclosures</p>
        </div>
      </div>
    </footer>
  );
}
