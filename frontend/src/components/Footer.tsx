"use client";

import Link from "next/link";
import { ExternalLink, PhoneCall } from "lucide-react";
import { AlohaLogo } from "@/components/AlohaLogo";

interface FooterProps {
  onOpenAdvisor: () => void;
}

export function Footer({ onOpenAdvisor }: FooterProps) {
  return (
    <footer id="contacts" className="w-full scroll-mt-24 bg-[#0c2340] text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <AlohaLogo inverted />
            <p className="max-w-sm pt-1 text-base leading-relaxed text-slate-300">
              Plain-English New India Assurance health plan guidance built for all ages,
              with verified product limits and official brochures.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
              Quick Links &amp; Support
            </p>
            <div className="flex flex-col items-start gap-2.5 text-base">
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex min-h-[40px] items-center gap-2 font-semibold text-white hover:text-sky-300"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Request Advisor Callback</span>
              </button>
              <Link
                href="/#plans"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Compare Age Plans
              </Link>
              <Link
                href="/#policy-assistant"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Ask Mitram Assistant
              </Link>
              <a
                href="https://www.newindia.co.in/health/all-products"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <span>New India Official Catalog</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-slate-300 md:col-span-5">
            <p className="font-semibold uppercase tracking-wide text-white">
              Regulatory &amp; DPDP Disclosure
            </p>
            <p>
              Healthyyfyou summarizes public New India Assurance product sheets for
              clarity and is not an insurance contract or binding premium quote. Your
              Policy Schedule, Customer Information Sheet (CIS), and policy wording
              control all claims.
            </p>
            <p>
              Quoting and policy issuance are carried out exclusively by an
              IRDAI-licensed partner. Personal details are shared only with your
              explicit DPDP consent.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Healthyyfyou</p>
          <p>Source basis: New India Assurance public product disclosures</p>
        </div>
      </div>
    </footer>
  );
}
