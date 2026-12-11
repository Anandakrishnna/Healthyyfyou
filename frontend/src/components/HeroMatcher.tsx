"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  ShieldAlert,
  User,
  Users,
  UserCheck,
} from "lucide-react";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import type { PolicySummary } from "@/types/aloha";

type CoverTarget = "self" | "family" | "parents" | "topup";

interface TargetRecommendation {
  label: string;
  sublabel: string;
  policySlug: string;
  why: string;
}

const TARGET_MAP: Record<CoverTarget, TargetRecommendation> = {
  self: {
    label: "Self",
    sublabel: "Individual base cover",
    policySlug: "arogya-sanjeevani",
    why: "Standardised ₹50,000–₹10 lakh cover with 100% inpatient AYUSH and transparent sub-limits.",
  },
  family: {
    label: "Family",
    sublabel: "Spouse, kids & parents",
    policySlug: "premier-mediclaim",
    why: "Higher sum insured (₹15 lakh to ₹1 crore) across up to six family members on a shared floater.",
  },
  parents: {
    label: "Parents (60+)",
    sublabel: "Senior citizen cover",
    policySlug: "sixty-plus-mediclaim",
    why: "Built for senior citizens entering at age 60+, with lifelong renewal continuity once enrolled.",
  },
  topup: {
    label: "Top-Up Cover",
    sublabel: "Boost above ₹5L / ₹8L",
    policySlug: "top-up-mediclaim",
    why: "Threshold cover starting at ₹5 lakh or ₹8 lakh deductible—works with an existing policy or self-funding.",
  },
};

const TARGET_ICONS: Record<CoverTarget, typeof User> = {
  self: User,
  family: Users,
  parents: UserCheck,
  topup: HeartHandshake,
};

interface HeroMatcherProps {
  onSelectPolicy: (policy: PolicySummary) => void;
}

export function HeroMatcher({ onSelectPolicy }: HeroMatcherProps) {
  const [selected, setSelected] = useState<CoverTarget>("self");
  const current = TARGET_MAP[selected];
  const matchedPolicy =
    NEW_INDIA_POLICIES.find((p) => p.slug === current.policySlug) ??
    NEW_INDIA_POLICIES[0];

  return (
    <section
      id="matcher"
      className="w-full border-b border-[var(--line)] bg-[var(--paper)]"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10 lg:py-24">
        {/* Left column: Clear editorial headline + verified value points */}
        <div className="hero-reveal space-y-7 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--teal)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--teal)]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>NEW INDIA ASSURANCE · HEALTH POLICY GUIDE</span>
          </div>

          <h1 className="text-3xl leading-[1.15] font-semibold tracking-tight sm:text-5xl">
            Compare New India health plans with clear terms and zero guesswork.
          </h1>

          <p className="max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
            Review coverage limits, waiting periods, co-pays, and real tradeoffs across
            New India Assurance&rsquo;s Mediclaim lineup before choosing a policy.
          </p>

          <div className="grid gap-4 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--teal)]">
                Published terms
              </p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-80">
                Figures cross-checked against official NIA policy summaries &amp; UINs.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--rose)]">
                Upfront limits
              </p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-80">
                Co-pays, room caps, and eligibility rules shown clearly on every card.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--accent)]">
                Guided advisor
              </p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-80">
                Quotes &amp; issuance are handled only by an IRDAI-licensed advisor.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Spacious Policybazaar-style quick plan finder */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
            <div className="border-b border-[var(--line)] pb-5">
              <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
                Quick Policy Finder
              </p>
              <h2 className="mt-1 text-2xl font-semibold">
                Who are you looking to cover?
              </h2>
            </div>

            <div
              className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Who needs health cover"
            >
              {(Object.keys(TARGET_MAP) as CoverTarget[]).map((key) => {
                const item = TARGET_MAP[key];
                const Icon = TARGET_ICONS[key];
                const active = selected === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelected(key)}
                    className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? "border-[var(--teal)] bg-[var(--paper)] ring-1 ring-[var(--teal)]"
                        : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--teal)]/60"
                    }`}
                  >
                    <Icon
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        active ? "text-[var(--teal)]" : "opacity-65"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span className="mt-0.5 block text-xs opacity-75">
                        {item.sublabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Grounded plan preview */}
            <div className="mt-6 space-y-4 rounded-xl border-l-4 border-[var(--teal)] bg-[var(--paper)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                  Matching New India Plan
                </span>
                {matchedPolicy.uin && (
                  <span className="font-mono text-xs opacity-75">
                    UIN {matchedPolicy.uin}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold">{matchedPolicy.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed opacity-85">
                  {current.why}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {matchedPolicy.keyHighlights.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onSelectPolicy(matchedPolicy)}
                    className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium hover:border-[var(--teal)] transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-start gap-2.5 rounded-lg border border-[var(--rose)]/60 bg-[var(--surface)] p-3.5 text-xs leading-relaxed">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]"
                  aria-hidden="true"
                />
                <p>
                  <strong className="text-[var(--rose)]">Key limitation: </strong>
                  {matchedPolicy.keyLimitation}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectPolicy(matchedPolicy)}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
              >
                <span>Open Full Key Terms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#plans"
                className="text-sm font-medium text-[var(--teal)] hover:underline"
              >
                Browse all 5 plans →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
