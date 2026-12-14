"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  HeartHandshake,
  Info,
  Smile,
  Sun,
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
    label: "Just Me",
    sublabel: "Simple solo cover",
    policySlug: "arogya-sanjeevani",
    why: "A great everyday starter from ₹50,000 to ₹10 lakh—covering hospital stays and 100% inpatient AYUSH with clear, predictable rules.",
  },
  family: {
    label: "My Family",
    sublabel: "Partner, kids & parents",
    policySlug: "premier-mediclaim",
    why: "Bigger breathing room (₹15 lakh to ₹1 crore) for up to six loved ones under one shared family cover.",
  },
  parents: {
    label: "Mom & Dad (60+)",
    sublabel: "Senior citizen peace of mind",
    policySlug: "sixty-plus-mediclaim",
    why: "Tailored for seniors starting at age 60+, with lifelong renewal once enrolled so cover stays with them.",
  },
  topup: {
    label: "Boost Existing Cover",
    sublabel: "Extra cover above ₹5L / ₹8L",
    policySlug: "top-up-mediclaim",
    why: "Already have a base plan or savings buffer? Add affordable protection above a ₹5L or ₹8L threshold.",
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
  onTakePlan: (policy: PolicySummary) => void;
}

export function HeroMatcher({ onSelectPolicy, onTakePlan }: HeroMatcherProps) {
  const [selected, setSelected] = useState<CoverTarget>("self");
  const current = TARGET_MAP[selected];
  const matchedPolicy =
    NEW_INDIA_POLICIES.find((p) => p.slug === current.policySlug) ??
    NEW_INDIA_POLICIES[0];

  return (
    <section
      id="home"
      className="relative w-full scroll-mt-24 overflow-hidden border-b border-[var(--line)] bg-white"
    >
      {/* Airy pastel circular accents on crisp white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[28rem] w-[28rem] rounded-full bg-[var(--teal)]/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-16 h-72 w-72 rounded-full border border-[var(--accent)]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[var(--accent)]/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-16 h-44 w-44 rounded-full border border-[var(--teal)]/15"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-10 lg:py-12">
        {/* Left column: Light-hearted, welcoming introduction */}
        <div className="hero-reveal space-y-7 lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--teal)]/25 bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--teal)]">
            <Sun className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>WELCOME TO HEALTHYYFYOU · NEW INDIA ASSURANCE</span>
          </div>

          <h1 className="text-3xl leading-[1.12] font-semibold tracking-tight sm:text-5xl">
            Health cover that feels easy to understand—and even easier to choose.
          </h1>

          <p className="max-w-xl text-base leading-relaxed opacity-80 sm:text-lg">
            No intimidating fine print, no rush. Explore New India Assurance&rsquo;s
            health plans in plain everyday language, with every limit and trade-off shown
            cheerfully upfront.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/plans"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Browse All 38 Plans &amp; PDFs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#arogya-facts"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold hover:border-[var(--teal)] transition-colors"
            >
              <span>See Arogya Sanjeevani Terms</span>
            </a>
          </div>

          {/* 3 warm, light-hearted pillar cards */}
          <div className="grid gap-4 pt-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--teal)]/12 text-[var(--teal)]">
                <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold">Clear &amp; Verified</p>
              <p className="mt-1 text-xs leading-relaxed opacity-75">
                Straight from official NIA product sheets and registered UINs.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--rose)]/12 text-[var(--rose)]">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold">Zero Surprises</p>
              <p className="mt-1 text-xs leading-relaxed opacity-75">
                Co-pays, room caps, and waiting periods right where you can see them.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                <Smile className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold">Friendly Help</p>
              <p className="mt-1 text-xs leading-relaxed opacity-75">
                Licensed advisors step in only when you feel ready for a quote.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Crisp white Quick Policy Finder card */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-lg shadow-black/[0.04]">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[var(--teal)] via-[var(--accent)] to-[var(--teal)]"
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
                    Quick Match
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold">
                    Who are we protecting today?
                  </h2>
                </div>
                <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-medium opacity-80">
                  38 Plans &amp; Riders
                </span>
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
                      className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150 ${
                        active
                          ? "border-[var(--teal)] bg-[var(--surface)] ring-1 ring-[var(--teal)] shadow-xs"
                          : "border-[var(--line)] bg-white hover:-translate-y-0.5 hover:border-[var(--teal)]/50"
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                          active
                            ? "bg-[var(--teal)] text-white"
                            : "bg-[var(--surface)] text-[var(--ink)]/75"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span className="mt-0.5 block text-xs opacity-70">
                          {item.sublabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-4 rounded-2xl border border-[var(--line)] border-l-4 border-l-[var(--teal)] bg-[var(--surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    Great place to start
                  </span>
                  {matchedPolicy.uin && (
                    <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-xs opacity-75">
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

                <div className="grid gap-3 sm:grid-cols-2">
                  <section className="rounded-xl border border-[var(--line)] bg-white p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--teal)]">
                      What you get
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs">
                      {matchedPolicy.keyHighlights.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => onSelectPolicy(matchedPolicy)}
                            className="inline-flex items-center gap-1.5 text-left font-medium hover:text-[var(--teal)] hover:underline"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="flex items-start gap-2 rounded-xl border border-[var(--rose)]/35 bg-[var(--rose)]/[0.04] p-3.5 text-xs leading-relaxed">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--rose)]">
                        What to watch for
                      </p>
                      <p className="mt-1 opacity-90">{matchedPolicy.keyLimitation}</p>
                    </div>
                  </section>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onTakePlan(matchedPolicy)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:opacity-95 transition-opacity"
                  >
                    <span>Take This Plan</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPolicy(matchedPolicy)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--teal)] bg-white px-4 py-3 text-sm font-semibold text-[var(--teal)] hover:bg-[var(--surface)] transition-colors"
                  >
                    <span>Open Full Key Terms</span>
                  </button>
                </div>
                <Link
                  href="/plans"
                  className="text-sm font-semibold text-[var(--teal)] hover:underline"
                >
                  Open Plans &amp; PDFs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
