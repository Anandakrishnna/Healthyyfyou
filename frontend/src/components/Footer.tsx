"use client";

import Link from "next/link";
import { ExternalLink, PhoneCall } from "lucide-react";

interface FooterProps {
  onOpenAdvisor: () => void;
}

export function Footer({ onOpenAdvisor }: FooterProps) {
  return (
    <footer
      id="contacts"
      className="w-full scroll-mt-24 bg-[var(--paper)] text-[var(--ink)]"
    >
      <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <p className="max-w-sm text-base leading-relaxed text-[var(--ink)]">
              Securing your family&rsquo;s future with clear New India Assurance
              health coverage tailored for every stage of life.
            </p>
            <div className="flex flex-col items-start gap-1.5 text-sm text-[var(--muted)]">
              <p>
                Plain-English summaries; your Policy Schedule, CIS &amp; policy wording
                govern claims.
              </p>
              <p>
                Quoting and issuance are performed only by an IRDAI-licensed partner with
                your explicit DPDP consent.
              </p>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="font-editorial text-lg font-semibold text-[var(--ink)]">
              Quick Links
            </h2>
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-2.5 text-base"
            >
              <Link
                href="/#plans"
                className="text-[var(--ink)]/85 hover:text-[var(--teal)] transition-colors"
              >
                Insurance Plans
              </Link>
              <Link
                href="/policy-info"
                className="text-[var(--ink)]/85 hover:text-[var(--teal)] transition-colors"
              >
                Individual &amp; Family Info
              </Link>
              <Link
                href="/#faq"
                className="text-[var(--ink)]/85 hover:text-[var(--teal)] transition-colors"
              >
                Client Support &amp; FAQ
              </Link>
              <Link
                href="/inquiry"
                className="text-[var(--ink)]/85 hover:text-[var(--teal)] transition-colors"
              >
                Service Inquiry
              </Link>
            </nav>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h2 className="font-editorial text-lg font-semibold text-[var(--ink)]">
              Get in Touch
            </h2>
            <div className="flex flex-col items-start gap-2.5 text-base">
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex min-h-[38px] items-center gap-2 font-medium text-[var(--teal)] hover:underline"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Request Advisor Callback</span>
              </button>
              <a
                href="mailto:hello@healthyyfyou.com"
                className="text-[var(--ink)]/85 hover:text-[var(--teal)] transition-colors"
              >
                hello@healthyyfyou.com
              </a>
              <a
                href="https://www.newindia.co.in/health/all-products"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ink)]/85 hover:text-[var(--teal)] transition-colors"
              >
                <span>New India Official Catalog</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--teal)] pt-6 text-sm text-[var(--ink)]/80">
          <p>
            © {new Date().getFullYear()} Healthyyfyou. Plain-English Guide for New
            India Assurance Policies.
          </p>
          <p>Pan-India Digital Health Cover Guidance</p>
        </div>
      </div>
    </footer>
  );
}
