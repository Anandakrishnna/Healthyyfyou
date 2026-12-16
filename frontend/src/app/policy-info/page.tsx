"use client";

import Link from "next/link";
import { CheckCircle2, ExternalLink, Info } from "lucide-react";
import { SiteChrome, useSiteActions } from "@/components/SiteChrome";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";

const FEATURE_CARDS = [
  {
    slug: "yuva-bharat-health-policy",
    title: "Yuva Bharat Health Policy",
    bracket: "Ages 18–45",
    image: "/images/family-shield.jpg",
    imageAlt: "Young family relaxing at home",
    reverse: false,
    bullets: [
      "Sum Insured ₹5 lakh to ₹1 crore across Base, Gold, and Platinum tiers",
      "60-day pre- and 90-day post-hospitalisation with 24-month PED wait",
      "Gold & Platinum options add maternity, newborn cover, and Auto Top-Up",
      "Zone-based premiums; adults 18–45 and dependent children 91 days–25 yrs",
    ],
  },
  {
    slug: "new-india-mediclaim-policy",
    title: "New India Mediclaim Policy",
    bracket: "Ages 45–60",
    image: "/images/expertise-desk.jpg",
    imageAlt: "Advisor reviewing New India Mediclaim details",
    reverse: true,
    bullets: [
      "Basic Sum Insured ₹2 lakh to ₹15 lakh plus UPLIFT high-SI tiers",
      "Covers hospitalisation, day-care, 30/60-day pre/post care, and AYUSH",
      "Health check-up, hospital cash, cumulative bonus, and reinstatement",
      "Lifelong renewal continuity; Family Floater option covers 2–6 members",
    ],
  },
  {
    slug: "arogya-sanjeevani",
    title: "Arogya Sanjeevani Policy",
    bracket: "Ages 60 & 65+",
    image: "/images/senior-care.jpg",
    imageAlt: "Senior couple reviewing health cover at home",
    reverse: false,
    bullets: [
      "Standardised Sum Insured from ₹50,000 to ₹10 lakh (Individual or Floater)",
      "Room rent 2% SI up to ₹5,000/day; ICU up to 5% SI max ₹10,000/day",
      "100% AYUSH inpatient cover, 50% modern treatments, cataract ≤ ₹40,000/eye",
      "5% co-pay per claim; fresh 65+ entrants guided to New India Sixty Plus",
    ],
  },
] as const;

function PolicyInfoContent() {
  const { openPolicyDetails, openLeadCapture } = useSiteActions();

  return (
    <div className="bg-[var(--paper)]">
      {/* Intro Heading */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-10 text-center sm:px-6 lg:px-8 xl:px-10">
        <p className="text-xs font-medium tracking-[0.1em] uppercase text-[var(--muted)] sm:text-sm">
          INDIVIDUAL &amp; FAMILY COVERAGE
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl leading-[1.06] font-semibold text-[var(--ink)] sm:text-5xl">
          Tailored Protection for Your World
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink)]/80 sm:text-lg">
          Compare solo and family floater coverage options from New India
          Assurance, with exact entry rules and limits presented clearly.
        </p>
      </section>

      {/* 2-Column Individual vs Family Comparison */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Left: Individual Coverage */}
          <article className="flex flex-col justify-between rounded-3xl border border-[var(--card-border)] bg-[var(--surface)] p-6 sm:p-9">
            <div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/hero-advisor.jpg"
                  alt="Individual health cover consultation"
                  className="aspect-[16/10] w-full object-cover object-[75%_20%]"
                />
              </div>
              <h2 className="mt-7 text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                Individual Coverage
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink)]/85">
                Dedicated sum insured for a single applicant with clear age-based
                matching across Yuva Bharat (18–45), New India Mediclaim (45–60),
                and Arogya Sanjeevani / Sixty Plus (60+). One hospitalisation never
                reduces another family member&rsquo;s cover.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#age-matcher"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--teal)] px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2b2b2b] sm:text-base"
              >
                Explore Individual Plans
              </Link>
              <Link
                href="/inquiry"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--teal)] bg-white px-6 py-2.5 text-sm font-medium text-[var(--teal)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors"
              >
                Request Callback
              </Link>
            </div>
          </article>

          {/* Right: Family Health Shield (Open Wix Column) */}
          <article className="flex flex-col justify-between rounded-3xl p-6 sm:p-9">
            <div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/family-shield.jpg"
                  alt="Multi-generational family health protection"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <h2 className="mt-7 text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                Family Health Shield
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink)]/85">
                Unified floater protection covering spouse, dependent children, and
                parents or parents-in-law under eligible policies.
              </p>
              <p className="mt-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--ink)]">
                <strong>Important Note:</strong> To confirm accurate age-bracket
                routing (especially when parents are 60 or 65+), enter the Date of
                Birth (DOB) for every household member using our{" "}
                <Link
                  href="/#age-matcher"
                  className="font-semibold text-[var(--teal)] underline underline-offset-2"
                >
                  Family DOB Matcher
                </Link>
                .
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#age-matcher"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--teal)] bg-[var(--paper)] px-7 py-2.5 text-sm font-medium text-[var(--teal)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white sm:text-base"
              >
                View Family Plans
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3 Stacked Alternating Feature Cards */}
      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 pb-16 sm:px-6 lg:px-8 xl:px-10">
        {FEATURE_CARDS.map((card) => {
          const policy =
            NEW_INDIA_POLICIES.find((p) => p.slug === card.slug) ??
            NEW_INDIA_POLICIES[0];

          return (
            <article
              key={card.slug}
              className="overflow-hidden rounded-3xl border border-[var(--card-border)] bg-[var(--surface)] p-6 sm:p-9"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 ${
                    card.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`min-w-0 space-y-4 lg:col-span-7 ${
                    card.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="text-xs font-medium tracking-[0.1em] uppercase text-[var(--muted)] sm:text-sm">
                    {card.bracket}
                    {policy.uin ? ` · UIN ${policy.uin}` : ""}
                  </p>
                  <h2 className="text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                    {card.title}
                  </h2>

                  <ul className="space-y-2 text-sm text-[var(--ink)] sm:text-base">
                    {card.bullets.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--teal)]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-start gap-2 rounded-xl border border-[var(--rose)]/25 bg-white/80 px-3.5 py-2.5 text-sm">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]"
                      aria-hidden="true"
                    />
                    <p>
                      <strong className="text-[var(--rose)]">Watch for: </strong>
                      {policy.keyLimitation}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => openLeadCapture(policy)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--teal)] px-6 py-2 text-sm font-medium text-white hover:bg-[#2b2b2b] transition-colors"
                    >
                      Get a Quote
                    </button>
                    <button
                      type="button"
                      onClick={() => openPolicyDetails(policy)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--teal)] bg-[var(--paper)] px-6 py-2 text-sm font-medium text-[var(--teal)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors"
                    >
                      Key Terms
                    </button>
                    <a
                      href={policy.pdfUrl ?? policy.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--teal)]"
                    >
                      <span>Official PDF</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default function PolicyInfoPage() {
  return (
    <SiteChrome>
      <PolicyInfoContent />
    </SiteChrome>
  );
}
