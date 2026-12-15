"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Info,
  Plus,
  Quote,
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
    <section
      id="home"
      className="relative w-full scroll-mt-24 border-b border-[var(--line)] bg-gradient-to-b from-[#edf4fc] via-[#f7fafe] to-white"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-7 sm:px-6 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-10 xl:gap-12 xl:px-10 xl:py-11">
        {/* Left column: Niva-Bupa-style verified achievements + psychologist reassurance */}
        <div className="hero-reveal min-w-0 space-y-4 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--teal)]/20 bg-white px-3.5 py-1 text-xs font-semibold tracking-wide uppercase text-[var(--teal)] shadow-2xs">
            <Award className="h-4 w-4 text-[#c97a00]" aria-hidden="true" />
            <span>New India Assurance &middot; Govt. of India Undertaking</span>
          </div>

          <h1 className="space-y-1.5">
            <span className="block text-3xl leading-[1.08] font-extrabold tracking-tight text-[#0086cc] sm:text-[2.6rem]">
              India&rsquo;s Largest Public-Sector Insurer
            </span>
            <span className="block text-xl leading-snug font-bold text-[var(--ink)] sm:text-2xl">
              IRDAI-designated D-SII &middot; protecting families since{" "}
              <span className="text-[#c97a00]">1919</span>
            </span>
          </h1>

          <p className="text-base font-bold text-[var(--ink)] sm:text-lg">
            38 official New India health plans &mdash; every limit &amp; trade-off shown upfront!
          </p>

          <blockquote className="rounded-xl border border-[var(--line)] border-l-4 border-l-[var(--sky)] bg-white px-4 py-3.5 shadow-sm">
            <div className="flex items-start gap-3">
              <Quote
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sky)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-base leading-snug font-semibold text-[var(--ink)]">
                  &ldquo;You don&rsquo;t choose health cover out of fear&mdash;you choose it so everyone you love can breathe easier.&rdquo;
                </p>
                <footer className="mt-1 text-xs font-medium text-[var(--muted)] sm:text-sm">
                  Calm, plain-English guidance for ages 18 to 65+ &middot; Zero sales pressure
                </footer>
              </div>
            </div>
          </blockquote>

          {/* Clean architectural summary strip (no congested boxes) */}
          <div className="grid grid-cols-3 gap-4 border-y border-[var(--line)] py-3.5">
            <div>
              <p className="font-editorial text-xl font-bold text-[var(--teal)] sm:text-2xl">
                18–45
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
                Yuva Bharat
              </p>
            </div>
            <div className="border-l border-[var(--line)] pl-4">
              <p className="font-editorial text-xl font-bold text-[var(--teal)] sm:text-2xl">
                45–60
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
                New India Mediclaim
              </p>
            </div>
            <div className="border-l border-[var(--line)] pl-4">
              <p className="font-editorial text-xl font-bold text-[var(--teal)] sm:text-2xl">
                60 &amp; 65+
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
                Senior Cover
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#plans"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[var(--teal)] bg-white px-5 py-2.5 text-base font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
            >
              <span>Compare the 3 Age Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-sm font-medium text-[var(--muted)]">
              DPDP-consented advisor callback · Zero spam
            </span>
          </div>
        </div>

        {/* Right column: Elevated Niva-Bupa-style Match Widget */}
        <div className="min-w-0 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-xl shadow-[#0f2544]/[0.06]">
            <div className="border-b border-[var(--line)] bg-[#f8fbff] px-5 py-3.5 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                Instant Age-Based Match
              </p>
              <h2 className="mt-0.5 text-lg font-bold text-[var(--ink)] sm:text-xl">
                Find your policy in two simple steps
              </h2>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              {/* Step 1: Individual vs Family Segmented Control */}
              <div
                role="tablist"
                aria-label="Coverage type"
                className="grid grid-cols-2 gap-1.5 rounded-xl bg-[var(--surface)] p-1.5 border border-[var(--line)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={coverMode === "individual"}
                  onClick={() => setCoverMode("individual")}
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-base font-semibold transition-all ${
                    coverMode === "individual"
                      ? "bg-[var(--teal)] text-white shadow-xs"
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
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-base font-semibold transition-all ${
                    coverMode === "family"
                      ? "bg-[var(--teal)] text-white shadow-xs"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Family</span>
                </button>
              </div>

              {/* Step 2: Senior-friendly DOB Inputs */}
              {coverMode === "individual" ? (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                      Your Date of Birth
                    </span>
                    {individualParsed.age !== null && (
                      <span className="rounded-full bg-white px-3 py-0.5 text-sm font-semibold text-[var(--teal)] border border-[var(--line)]">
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
                        className="rounded-lg border border-[var(--line)] bg-white px-3 py-1 text-xs font-semibold text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                      Family Members ({familyMembers.length})
                    </span>
                  </div>

                  {familyMembers.length > 0 ? (
                    <ul className="space-y-2" aria-live="polite">
                      {familyMembers.map((member) => (
                        <li
                          key={member.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm"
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
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--line)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-xl border border-dashed border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--muted)]">
                      Add at least one adult member with DOB below.
                    </p>
                  )}

                  <form
                    onSubmit={handleAddFamilyMember}
                    className="space-y-3 rounded-xl border border-[var(--line)] bg-white p-3.5"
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
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add Family Member</span>
                    </button>
                  </form>
                </div>
              )}

              {/* Step 3: Clean Matched Plan Result */}
              <div
                aria-live="polite"
                className="space-y-3 rounded-xl border border-[var(--teal)]/25 bg-[#f5f9ff] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--teal)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    Recommended · {matchResult.bracketLabel}
                  </span>
                  {matchedPolicy.uin && (
                    <span className="font-mono text-xs text-[var(--muted)]">
                      UIN {matchedPolicy.uin}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {matchedPolicy.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                    {matchResult.summary}
                  </p>
                  {matchResult.seniorAdvisory && (
                    <p className="mt-2.5 rounded-lg border border-[var(--teal)]/20 bg-white px-3.5 py-2.5 text-sm text-[var(--ink)]">
                      {matchResult.seniorAdvisory}
                    </p>
                  )}
                </div>

                <ul className="space-y-1.5 text-sm text-[var(--ink)]">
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

                <div className="flex items-start gap-2 rounded-lg border border-[var(--rose)]/25 bg-white px-3.5 py-2.5 text-sm">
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
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-base font-semibold whitespace-nowrap text-white shadow-xs hover:opacity-95 transition-opacity"
                  >
                    <span>Request Callback</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={matchedPolicy.pdfUrl ?? matchedPolicy.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--teal)] hover:border-[var(--teal)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Official PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPolicy(matchedPolicy)}
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)]"
                  >
                    Terms
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
