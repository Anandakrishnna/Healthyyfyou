"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  FileText,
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
      className="relative w-full scroll-mt-24 overflow-hidden border-b border-[var(--line)] bg-white"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-10 lg:py-16">
        {/* Left column: Calm, uncluttered 60+ friendly welcome intro */}
        <div className="hero-reveal space-y-6 lg:col-span-5">
          <p className="inline-flex items-center rounded-full border border-[var(--teal)]/25 bg-[var(--surface)] px-4 py-1.5 text-sm font-semibold text-[var(--teal)]">
            Healthyyfyou · New India Assurance Guide
          </p>

          <h1 className="text-3xl leading-[1.15] font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            Simple health cover, matched to your age.
          </h1>

          <p className="text-lg leading-relaxed text-[var(--muted)]">
            Pick <strong>Individual</strong> or <strong>Family</strong>, enter date of
            birth, and see the right New India Assurance plan with clear highlights,
            official PDFs, and zero hidden catches.
          </p>

          <ul className="space-y-3 pt-1 text-base text-[var(--ink)]">
            <li className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--teal)]/12 text-[var(--teal)]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>3 clear age plans: 18–45, 45–60, and 60 &amp; 65+</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--teal)]/12 text-[var(--teal)]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Easy large print and direct official policy PDFs</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--teal)]/12 text-[var(--teal)]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Licensed advisor callback only when you request it</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/plans"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[var(--teal)] px-6 py-3 text-base font-semibold text-white shadow-xs hover:opacity-95 transition-opacity"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
              <span>Browse All Official PDFs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#plans"
              className="inline-flex min-h-[50px] items-center rounded-xl border-2 border-[var(--line)] bg-white px-5 py-3 text-base font-semibold text-[var(--ink)] hover:border-[var(--teal)] transition-colors"
            >
              See the 3 Age Plans
            </a>
          </div>
        </div>

        {/* Right column: Main Individual / Family + DOB Match Card */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-lg shadow-black/[0.04]">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[var(--teal)] via-[var(--accent)] to-[var(--teal)]"
            />

            <div className="space-y-6 p-6 sm:p-8">
              {/* Step 1: Individual vs Family Switch */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                  Step 1 · Who Needs Cover?
                </p>
                <div
                  role="tablist"
                  aria-label="Coverage type"
                  className="mt-3 grid grid-cols-2 gap-3"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={coverMode === "individual"}
                    onClick={() => setCoverMode("individual")}
                    className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-base font-semibold transition-colors ${
                      coverMode === "individual"
                        ? "border-[var(--teal)] bg-[var(--teal)] text-white shadow-xs"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--teal)]"
                    }`}
                  >
                    <User className="h-5 w-5" aria-hidden="true" />
                    <span>Individual</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={coverMode === "family"}
                    onClick={() => setCoverMode("family")}
                    className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-base font-semibold transition-colors ${
                      coverMode === "family"
                        ? "border-[var(--teal)] bg-[var(--teal)] text-white shadow-xs"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--teal)]"
                    }`}
                  >
                    <Users className="h-5 w-5" aria-hidden="true" />
                    <span>Family</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Senior-friendly DOB Inputs */}
              {coverMode === "individual" ? (
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                      Step 2 · Date of Birth
                    </span>
                    {individualParsed.age !== null && (
                      <span className="rounded-full bg-white px-3.5 py-1 text-sm font-semibold text-[var(--teal)] border border-[var(--teal)]/30">
                        Calculated Age: {individualParsed.age} yrs
                      </span>
                    )}
                  </div>

                  <DobInputRow
                    idPrefix="individual-dob"
                    label="Enter Day, Month & Birth Year"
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

                  {/* Quick DOB presets for fast one-tap testing across age brackets */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[var(--muted)]">
                      Quick test ages:
                    </span>
                    {[
                      { label: "Age 30 (18–45)", dob: "1996-06-15" },
                      { label: "Age 52 (45–60)", dob: "1974-06-15" },
                      { label: "Age 64 (60+)", dob: "1962-06-15" },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setIndividualDob(preset.dob)}
                        className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-semibold text-[var(--ink)] hover:border-[var(--teal)]"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                      Step 2 · Add Family Members &amp; DOB
                    </span>
                    <span className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-semibold text-[var(--ink)]">
                      {familyMembers.length}{" "}
                      {familyMembers.length === 1 ? "Member" : "Members"}
                    </span>
                  </div>

                  {familyMembers.length > 0 ? (
                    <ul className="space-y-2" aria-live="polite">
                      {familyMembers.map((member) => (
                        <li
                          key={member.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm sm:text-base"
                        >
                          <div>
                            <strong className="font-semibold text-[var(--ink)]">
                              {member.relation}
                            </strong>
                            <span className="ml-2 text-sm text-[var(--muted)]">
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
                            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--line)] px-2.5 py-1 text-xs font-semibold text-[var(--ink)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-xl border border-dashed border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--muted)]">
                      No family members added yet—add at least one adult below.
                    </p>
                  )}

                  <form
                    onSubmit={handleAddFamilyMember}
                    className="space-y-3 rounded-xl border border-[var(--line)] bg-white p-3.5"
                  >
                    <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                      <div className="sm:col-span-4">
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

                      <div className="sm:col-span-8">
                        <DobInputRow
                          idPrefix="family-member-dob"
                          label="Member Date of Birth"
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
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add Family Member</span>
                    </button>
                  </form>
                </div>
              )}

              {/* Step 3: Clear Uncluttered Match Result */}
              <div
                aria-live="polite"
                className="space-y-4 rounded-2xl border border-[var(--line)] border-l-4 border-l-[var(--teal)] bg-[var(--surface)] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--teal)]/12 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    Matched · {matchResult.bracketLabel}
                  </span>
                  {matchedPolicy.uin && (
                    <span className="rounded-md bg-white px-2.5 py-1 font-mono text-xs text-[var(--muted)]">
                      UIN {matchedPolicy.uin}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-[var(--ink)]">
                    {matchedPolicy.name}
                  </h2>
                  <p className="mt-1.5 text-base leading-relaxed text-[var(--muted)]">
                    {matchResult.summary}
                  </p>
                  {matchResult.seniorAdvisory && (
                    <p className="mt-2.5 rounded-xl border border-[var(--accent)]/40 bg-white px-4 py-2.5 text-sm leading-relaxed text-[var(--ink)]">
                      {matchResult.seniorAdvisory}
                    </p>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <section className="rounded-xl border border-[var(--line)] bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                      Key Highlights
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink)]">
                      {matchedPolicy.keyHighlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                            aria-hidden="true"
                          />
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="flex items-start gap-2.5 rounded-xl border border-[var(--rose)]/35 bg-white p-4 text-sm leading-relaxed">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rose)]">
                        Good to Know
                      </p>
                      <p className="mt-1 text-[var(--ink)]">
                        {matchedPolicy.keyLimitation}
                      </p>
                    </div>
                  </section>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleRequestCallback}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-base font-semibold text-white shadow-xs hover:opacity-95 transition-opacity"
                  >
                    <span>Request Callback</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={matchedPolicy.pdfUrl ?? matchedPolicy.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[var(--teal)] bg-white px-4 py-2.5 text-base font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Official PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPolicy(matchedPolicy)}
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)] transition-colors"
                  >
                    View Key Terms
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
