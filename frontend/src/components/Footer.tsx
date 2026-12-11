"use client";

import { ExternalLink, PhoneCall } from "lucide-react";
import { AlohaLogo } from "@/components/AlohaLogo";

interface FooterProps {
  onOpenAdvisor: () => void;
}

export function Footer({ onOpenAdvisor }: FooterProps) {
  return (
    <footer id="contacts" className="w-full scroll-mt-24 bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-[var(--line)] pb-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <AlohaLogo />
            <p className="max-w-sm pt-1 text-sm leading-relaxed opacity-80">
              Clear policy comparisons for New India Assurance Mediclaim plans, backed by
              published product terms and UIN references.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
              Contacts &amp; Resources
            </p>
            <div className="flex flex-col items-start gap-2.5 text-sm">
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex items-center gap-2 font-semibold text-[var(--teal)] hover:underline"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Speak with a Licensed Advisor</span>
              </button>
              <a
                href="https://www.newindia.co.in/health/all-products"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 opacity-80 hover:text-[var(--teal)] hover:opacity-100"
              >
                <span>New India Assurance Official Catalog</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3 text-xs leading-relaxed opacity-80 md:col-span-5">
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
          <p>© {new Date().getFullYear()} Healthyyfyou</p>
          <p>Source basis: New India Assurance public product disclosures</p>
        </div>
      </div>
    </footer>
  );
}
