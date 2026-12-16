"use client";

import Link from "next/link";
import { Mail, PhoneCall } from "lucide-react";

interface WixHomeSectionsProps {
  onOpenAdvisor: () => void;
  onOpenMitram: () => void;
}

const FAQ_ITEMS = [
  {
    question: "What are the primary age categories for your insurance plans?",
    answer:
      "We route cover clearly across three age brackets: Yuva Bharat Health Policy for ages 18–45, New India Mediclaim / Floater Mediclaim for ages 45–60, and Arogya Sanjeevani (plus Sixty Plus Mediclaim guidance) for seniors aged 60 and 65+.",
  },
  {
    question: "Can I choose between individual and family insurance?",
    answer:
      "Yes. Both Individual and Family Floater policies are available. In Family mode, entering each member's Date of Birth ensures we flag senior 60+ or 65+ rules alongside the matching policy.",
  },
  {
    question: "How does the Mitram AI chatbot assist policyholders?",
    answer:
      "Mitram uses verified New India Assurance product sheets and registered UIN data to answer your questions on room limits, 24–36 month waiting periods, AYUSH coverage, and honest policy limitations—before any callback is requested.",
  },
  {
    question: "What is covered under the Arogya Sanjeevani plan?",
    answer:
      "Arogya Sanjeevani provides standardised cover from ₹50,000 to ₹10 lakh, including inpatient hospitalisation, 100% AYUSH cover, 30/60-day pre- and post-hospitalisation, and 50% modern treatments, with a mandatory 5% co-pay and room/ICU caps clearly shown upfront.",
  },
] as const;

export function WixHomeSections({
  onOpenAdvisor,
  onOpenMitram,
}: WixHomeSectionsProps) {
  return (
    <>
      {/* SECTION 3: Agency Trust / Expertise You Can Trust */}
      <section className="w-full bg-[var(--surface)] py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 xl:px-10">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <h2 className="text-3xl leading-[1.06] font-semibold text-[var(--ink)] sm:text-5xl">
              Expertise You Can Trust
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink)]/85 sm:text-lg">
              Focused exclusively on New India Assurance—India&rsquo;s largest
              public-sector insurer established in 1919—we pair plain-English clarity
              with zero sales pressure. Compare Yuva Bharat, New India Mediclaim,
              and Arogya Sanjeevani terms upfront before connecting with an
              IRDAI-licensed advisor.
            </p>
            <div className="pt-1">
              <Link
                href="/policy-info"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--teal)] bg-[var(--paper)] px-6 py-2 text-sm font-medium text-[var(--teal)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
              >
                Explore Individual &amp; Family Cover
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/expertise-desk.jpg"
                alt="Insurance advisor reviewing New India policy documents"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Dark Perforated Mitram AI Advisor Banner */}
      <section
        aria-label="Mitram AI Policy Advisor"
        className="perforated-banner w-full py-12 sm:py-14"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8 xl:px-10">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Mitram: Your AI Advisor
            </h2>
            <p className="mt-1 text-sm text-white/85 sm:text-base">
              Ask verified policy questions on waiting periods, room limits, or senior cover.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMitram}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full bg-[var(--teal)] px-8 py-2.5 text-base font-medium text-white transition-colors hover:bg-[#1a1a1a]"
          >
            Chat Now
          </button>
        </div>
      </section>

      {/* SECTION 6: Frequently Asked Questions with Cobalt Blue Dividers */}
      <section id="faq" className="w-full scroll-mt-24 bg-[var(--paper)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
          <h2 className="text-3xl leading-[1.06] font-semibold text-[var(--ink)] sm:text-5xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-10">
            {FAQ_ITEMS.map((faq) => (
              <div
                key={faq.question}
                className="border-t border-[var(--teal)] py-7 first:border-t"
              >
                <h3 className="text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                  {faq.question}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--ink)]/85 sm:text-lg">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Get in Touch / Consult Banner */}
      <section className="relative w-full overflow-hidden border-y border-[var(--line)]/60 py-14 sm:py-20">
        <img
          src="/images/office-backdrop.jpg"
          alt="Consultation office interior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#f8f9fa]/72 backdrop-blur-[1px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 xl:px-10">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <h2 className="text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
              Get in Touch
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink)] sm:text-lg">
              Pan-India Digital Health Cover Guidance
              <br />
              Plain-English New India Assurance Support
            </p>
            <div className="flex flex-col items-start gap-2 text-base font-medium">
              <a
                href="mailto:hello@healthyyfyou.com"
                className="inline-flex items-center gap-2 text-[var(--teal)] hover:underline"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>hello@healthyyfyou.com</span>
              </a>
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex items-center gap-2 text-[var(--ink)] hover:text-[var(--teal)]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Request IRDAI-Licensed Callback</span>
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-3xl border border-[var(--card-border)] bg-[var(--surface)]/95 p-7 sm:p-10">
              <h3 className="text-2xl font-semibold text-[var(--ink)] sm:text-4xl">
                Secure Your Future
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink)]/85 sm:text-lg">
                Connect with an IRDAI-licensed partner advisor to confirm premiums,
                waiting periods, and New India Assurance eligibility for every member
                of your household.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenAdvisor}
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[var(--teal)] px-8 py-3 text-base font-medium text-white underline underline-offset-4 transition-colors hover:bg-[#2b2b2b]"
                >
                  Consult with an Agent
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
