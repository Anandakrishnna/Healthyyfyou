"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Info,
  Plus,
  User,
  Users,
  X,
} from "lucide-react";
import { DobInputRow } from "@/components/DobInputRow";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import {
  addDobFamilyMember,
  buildDobLeadPrefill,
  calculateAgeFromDob,
  type CoverMode,
  DOB_FAMILY_RELATIONS,
  type DobFamilyMember,
  isSelfDobRelation,
  matchPlanByDob,
} from "@/lib/dobMatcher";
import type { PolicySummary } from "@/types/aloha";

export interface LeadPrefillContext {
  age?: number | null;
  dob?: string;
  categories?: string[];
  notes?: string;
}

interface HeroMatcherProps {
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary, prefill?: LeadPrefillContext) => void;
}

const FEATURED_STAGE_CARDS: Array<{
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaMode: "quote" | "details";
  slug: string;
}> = [
  {
    eyebrow: "18–45 YEARS",
    title: "Yuva Bharat Health Policy",
    description:
      "Tailored for young professionals and growing families with ₹5 lakh to ₹1 crore cover, Base/Gold/Platinum tiers, and a shorter 24-month PED wait.",
    ctaLabel: "Get a Quote",
    ctaMode: "quote",
    slug: "yuva-bharat-health-policy",
  },
  {
    eyebrow: "45–60 YEARS",
    title: "New India Mediclaim Policy",
    description:
      "Balanced hospitalisation protection across Basic (₹2L–₹15L) and UPLIFT tiers with 30/60-day pre/post care, AYUSH cover, and lifelong renewal.",
    ctaLabel: "View Details",
    ctaMode: "details",
    slug: "new-india-mediclaim-policy",
  },
  {
    eyebrow: "60 & 65+ YEARS",
    title: "Arogya Sanjeevani Policy",
    description:
      "Standardised individual or floater cover up to ₹10 lakh with clear room/ICU caps—plus New India Sixty Plus Mediclaim guidance for fresh 65+ applicants.",
    ctaLabel: "Learn More",
    ctaMode: "details",
    slug: "arogya-sanjeevani",
  },
];

export function HeroMatcher({ onSelectPolicy, onTakePlan }: HeroMatcherProps) {
  const [coverMode, setCoverMode] = useState<CoverMode>("individual");
  const [individualDob, setIndividualDob] = useState<string>("1992-06-15");

  const [familyMembers, setFamilyMembers] = useState<DobFamilyMember[]>([
    {
      id: "family-initial-self",
      relation: "Self",
      dob: "1986-04-10",
      age: calculateAgeFromDob("1986-04-10").age ?? 40,
    },
  ]);
  const [memberRelation, setMemberRelation] = useState<string>("Spouse");
  const [memberDob, setMemberDob] = useState<string>("");
  const [dobResetKey, setDobResetKey] = useState<number>(0);
  const [familyError, setFamilyError] = useState<string | null>(null);

  const hasSelf = familyMembers.some((m) => isSelfDobRelation(m.relation));
  const individualParsed = calculateAgeFromDob(individualDob);
  const matchResult = matchPlanByDob(coverMode, individualDob, familyMembers);
  const matchedPolicy =
    NEW_INDIA_POLICIES.find((p) => p.slug === matchResult.policySlug) ??
    NEW_INDIA_POLICIES[0];

  const handleAddFamilyMember = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFamilyError(null);
    const result = addDobFamilyMember(familyMembers, memberRelation, memberDob);
    if (result.error) {
      setFamilyError(result.error);
      return;
    }
    setFamilyMembers(result.members);
    setMemberDob("");
    setDobResetKey((prev) => prev + 1);
    if (isSelfDobRelation(memberRelation)) {
      setMemberRelation("Spouse");
    }
  };

  const handleRemoveFamilyMember = (id: string) => {
    setFamilyError(null);
    setFamilyMembers((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRequestCallback = () => {
    const prefill = buildDobLeadPrefill(coverMode, individualDob, familyMembers);
    onTakePlan(matchedPolicy, prefill);
  };

  return (
    <div id="home" className="scroll-mt-24">
      {/* SECTION 1: Wix Rounded Studio Hero Banner */}
      <section className="w-full pt-4 pb-6 sm:pt-5 sm:pb-8">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="relative flex min-h-[460px] items-center overflow-hidden rounded-3xl bg-[#e4e1da] sm:min-h-[540px]">
            <img
              src="/images/hero-advisor.jpg"
              alt="New India Assurance specialist advisor"
              className="absolute inset-0 h-full w-full object-cover object-[80%_center] sm:object-right"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#e4e1da]/95 via-[#e4e1da]/80 to-[#e4e1da]/20 md:from-[#e4e1da]/90 md:via-[#e4e1da]/55 md:to-transparent"
            />

            <div className="hero-reveal relative z-10 max-w-2xl px-6 py-12 sm:px-12 sm:py-16 lg:px-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border)]/20 bg-white/85 px-3.5 py-1 text-xs font-semibold tracking-wide text-[var(--ink)] backdrop-blur-xs">
                <Award className="h-3.5 w-3.5 text-[var(--teal)]" aria-hidden="true" />
                <span>New India Assurance &middot; Est. 1919 &middot; IRDAI D-SII</span>
              </div>

              <h1 className="mt-4 text-4xl leading-[1.03] font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.75rem]">
                Secure Your Future with New India Insurance
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink)]/85 sm:text-lg">
                Expert health coverage tailored for every generation&mdash;from young
                professionals to senior citizens, with every policy limit shown upfront.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/inquiry"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--teal)] px-9 py-3 text-base font-medium text-[var(--paper)] transition-colors hover:bg-[#2b2b2b]"
                >
                  Get a Free Quote
                </Link>
                <a
                  href="#age-matcher"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--teal)] bg-[var(--paper)]/90 px-6 py-3 text-sm font-medium text-[var(--teal)] transition-colors hover:bg-[var(--ink)] hover:border-[var(--ink)] hover:text-white"
                >
                  <span>Match by Date of Birth</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Comprehensive Plans for Every Life Stage + Instant DOB Matcher */}
      <section id="plans" className="w-full scroll-mt-24 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-3xl leading-[1.06] font-semibold text-[var(--ink)] sm:text-5xl">
              Comprehensive Plans for Every Life Stage
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink)]/80 sm:text-lg">
              Discover reliable health insurance coverage from New India Assurance,
              tailored specifically to meet the medical requirements of your age group.
            </p>
          </div>

          {/* 3-Column Wix Rounded Bordered Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {FEATURED_STAGE_CARDS.map((card) => {
              const policy =
                NEW_INDIA_POLICIES.find((p) => p.slug === card.slug) ??
                NEW_INDIA_POLICIES[0];

              return (
                <article
                  key={card.slug}
                  className="flex min-w-0 flex-col justify-between rounded-3xl border border-[var(--card-border)] bg-[var(--surface)] p-7 sm:p-8"
                >
                  <div className="space-y-4">
                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-[var(--muted)] sm:text-sm">
                      {card.eyebrow}
                    </p>
                    <h3 className="text-xl leading-snug font-semibold text-[var(--ink)] sm:text-[1.45rem]">
                      {card.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[var(--ink)]/85">
                      {card.description}
                    </p>
                    <p className="rounded-xl border border-[var(--line)] bg-white/75 px-3.5 py-2.5 text-sm leading-snug text-[var(--ink)]">
                      <strong className="text-[var(--rose)]">Watch for: </strong>
                      {policy.keyLimitation}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        card.ctaMode === "quote"
                          ? onTakePlan(policy)
                          : onSelectPolicy(policy)
                      }
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--teal)] bg-[var(--paper)] px-6 py-2 text-sm font-medium text-[var(--teal)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
                    >
                      {card.ctaLabel}
                    </button>

                    <a
                      href={policy.pdfUrl ?? policy.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--teal)] transition-colors"
                    >
                      <span>Official PDF</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Individual | Family + DOB Age Matcher inside the Wix Card System */}
          <div
            id="age-matcher"
            className="mt-10 scroll-mt-24 rounded-3xl border border-[var(--card-border)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left: Individual vs Family + DOB Entry */}
              <div className="min-w-0 space-y-5 lg:col-span-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.1em] uppercase text-[var(--muted)] sm:text-sm">
                    INSTANT DOB MATCHER
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                    Find your plan in two simple steps
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Coverage type"
                  className="grid grid-cols-2 gap-1.5 rounded-full border border-[var(--card-border)]/25 bg-[var(--paper)] p-1.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={coverMode === "individual"}
                    onClick={() => setCoverMode("individual")}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all sm:text-base ${
                      coverMode === "individual"
                        ? "bg-[var(--teal)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <User className="h-4 w-4" aria-hidden="true" />
                    <span>Individual</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={coverMode === "family"}
                    onClick={() => setCoverMode("family")}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all sm:text-base ${
                      coverMode === "family"
                        ? "bg-[var(--teal)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <Users className="h-4 w-4" aria-hidden="true" />
                    <span>Family</span>
                  </button>
                </div>

                {coverMode === "individual" ? (
                  <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                        Your Date of Birth
                      </span>
                      {individualParsed.age !== null && (
                        <span className="rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-0.5 text-sm font-semibold text-[var(--teal)]">
                          Age: {individualParsed.age} yrs
                        </span>
                      )}
                    </div>

                    <DobInputRow
                      idPrefix="individual-dob"
                      label="Day · Month · Year"
                      value={individualDob}
                      onChange={setIndividualDob}
                    />

                    {individualDob && individualParsed.error && (
                      <p
                        role="alert"
                        className="mt-2 text-sm font-medium text-[var(--rose)]"
                      >
                        {individualParsed.error}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-[var(--muted)]">
                        Quick test:
                      </span>
                      {[
                        { label: "30 yrs", dob: "1996-06-15" },
                        { label: "52 yrs", dob: "1974-06-15" },
                        { label: "64 yrs", dob: "1962-06-15" },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setIndividualDob(preset.dob)}
                          className="rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-1 text-xs font-semibold text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5 rounded-2xl border border-[var(--line)] bg-white p-5">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                      Family Members ({familyMembers.length})
                    </span>

                    {familyMembers.length > 0 ? (
                      <ul className="space-y-2" aria-live="polite">
                        {familyMembers.map((member) => (
                          <li
                            key={member.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2.5 text-sm"
                          >
                            <div>
                              <strong className="font-semibold text-[var(--ink)]">
                                {member.relation}
                              </strong>
                              <span className="ml-2 text-[var(--muted)]">
                                DOB {member.dob} ·{" "}
                                <strong className="text-[var(--teal)]">
                                  {member.age} yrs
                                </strong>
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveFamilyMember(member.id)}
                              aria-label={`Remove ${member.relation}`}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-semibold text-[var(--muted)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm text-[var(--muted)]">
                        Add at least one adult member with DOB below.
                      </p>
                    )}

                    <form
                      onSubmit={handleAddFamilyMember}
                      className="space-y-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3.5"
                    >
                      <div className="grid gap-3 sm:grid-cols-12 sm:items-end lg:grid-cols-1 lg:items-stretch xl:grid-cols-12 xl:items-end">
                        <div className="sm:col-span-4 lg:col-span-1 xl:col-span-4">
                          <label
                            htmlFor="family-member-relation"
                            className="block text-sm font-semibold text-[var(--ink)]"
                          >
                            Member
                          </label>
                          <select
                            id="family-member-relation"
                            name="member_relation"
                            value={memberRelation}
                            onChange={(event) => setMemberRelation(event.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm font-medium focus:border-[var(--teal)] focus:outline-none"
                          >
                            {DOB_FAMILY_RELATIONS.map((rel) => (
                              <option
                                key={rel}
                                value={rel}
                                disabled={rel === "Self" && hasSelf}
                              >
                                {rel === "Self" && hasSelf
                                  ? "Self (already added)"
                                  : rel}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-8 lg:col-span-1 xl:col-span-8">
                          <DobInputRow
                            idPrefix="family-member-dob"
                            label="Date of Birth"
                            value={memberDob}
                            onChange={setMemberDob}
                            compact
                            resetKey={dobResetKey}
                          />
                        </div>
                      </div>

                      {familyError && (
                        <p
                          role="alert"
                          className="text-sm font-medium text-[var(--rose)]"
                        >
                          {familyError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-5 py-2 text-sm font-medium text-white hover:bg-[#2b2b2b] transition-colors"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add Family Member</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Right: Matched Policy Output */}
              <div
                aria-live="polite"
                className="min-w-0 space-y-4 rounded-2xl border border-[var(--card-border)]/25 bg-white p-6 lg:col-span-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--sky)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    Recommended · {matchResult.bracketLabel}
                  </span>
                  {matchedPolicy.uin && (
                    <span className="font-mono text-xs text-[var(--muted)]">
                      UIN {matchedPolicy.uin}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-[var(--ink)]">
                    {matchedPolicy.name}
                  </h4>
                  <p className="mt-1.5 text-base leading-relaxed text-[var(--muted)]">
                    {matchResult.summary}
                  </p>
                  {matchResult.seniorAdvisory && (
                    <p className="mt-3 rounded-xl border border-[var(--teal)]/25 bg-[var(--sky)]/50 px-3.5 py-2.5 text-sm text-[var(--ink)]">
                      {matchResult.seniorAdvisory}
                    </p>
                  )}
                </div>

                <ul className="space-y-2 border-t border-[var(--line)]/60 pt-3 text-sm text-[var(--ink)]">
                  {matchedPolicy.keyHighlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[var(--teal)]"
                        aria-hidden="true"
                      />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-2 rounded-xl border border-[var(--rose)]/25 bg-[#fff8f6] px-3.5 py-2.5 text-sm">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]"
                    aria-hidden="true"
                  />
                  <p className="text-[var(--ink)]">
                    <strong className="text-[var(--rose)]">Watch for: </strong>
                    {matchedPolicy.keyLimitation}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleRequestCallback}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-6 py-2.5 text-base font-medium whitespace-nowrap text-white transition-colors hover:bg-[#2b2b2b]"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={matchedPolicy.pdfUrl ?? matchedPolicy.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[var(--teal)] bg-[var(--paper)] px-5 py-2.5 text-sm font-medium text-[var(--teal)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Official PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPolicy(matchedPolicy)}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-[var(--card-border)]/40 bg-white px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                  >
                    Terms
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
