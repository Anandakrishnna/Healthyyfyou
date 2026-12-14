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
            <p className="max-w-sm pt-1 text-base leading-relaxed text-[var(--muted)]">
              Simple New India Assurance health plan comparisons built for every age
              group—clear terms, official PDFs, and zero spam.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
              Advisor &amp; Official Portal
            </p>
            <div className="flex flex-col items-start gap-3 text-base">
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[var(--teal)] hover:underline"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Request Free Callback</span>
              </button>
              <a
                href="https://www.newindia.co.in/health/all-products"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[var(--muted)] hover:text-[var(--teal)]"
              >
                <span>New India Official Catalog</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[var(--muted)] md:col-span-5">
            <p className="font-semibold uppercase tracking-wide text-[var(--ink)]">
              Important Regulatory Notice
            </p>
            <p>
              Healthyyfyou summarizes public New India Assurance product sheets in plain
              language. Your signed Policy Schedule, Customer Information Sheet (CIS),
              and wording control all claims.
            </p>
            <p>
              Exact quotes and issuance are handled solely by an IRDAI-licensed partner.
              Your contact details are shared only after your explicit consent.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--muted)]">
          <p>© {new Date().getFullYear()} Healthyyfyou</p>
          <p>Source basis: New India Assurance public product pages</p>
        </div>
      </div>
    </footer>
  );
}
