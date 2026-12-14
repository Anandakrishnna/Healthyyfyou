"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Info,
  Plus,
  Smile,
  Sun,
  Users,
  X,
} from "lucide-react";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import {
  addQuickMatchMember,
  isSelfRelation,
  matchPolicyForMembers,
  QUICK_MEMBER_RELATIONS,
  type QuickMatchMember,
} from "@/lib/quickMatch";
import type { PolicySummary } from "@/types/aloha";

const QUICK_ADD_PRESETS: Array<{ label: string; relation: string; defaultAge?: number }> = [
  { label: "+ Self", relation: "Self" },
  { label: "+ Spouse", relation: "Spouse" },
  { label: "+ Child", relation: "Child" },
  { label: "+ Mother (60+)", relation: "Mother", defaultAge: 62 },
  { label: "+ Father (60+)", relation: "Father", defaultAge: 65 },
];

interface HeroMatcherProps {
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary, members?: QuickMatchMember[]) => void;
}

export function HeroMatcher({ onSelectPolicy, onTakePlan }: HeroMatcherProps) {
  const [members, setMembers] = useState<QuickMatchMember[]>([
    { id: "member-initial-self", relation: "Self", age: null },
  ]);
  const [customRelation, setCustomRelation] = useState<string>("Spouse");
  const [customAge, setCustomAge] = useState<string>("");
  const [showCustomForm, setShowCustomForm] = useState<boolean>(true);
  const [wantsTopUp, setWantsTopUp] = useState<boolean>(false);
  const [formHint, setFormHint] = useState<string | null>(null);

  const hasSelf = members.some((m) => isSelfRelation(m.relation));
  const matchResult = matchPolicyForMembers(members, wantsTopUp);
  const matchedPolicy =
    NEW_INDIA_POLICIES.find((p) => p.slug === matchResult.policySlug) ??
    NEW_INDIA_POLICIES[0];

  const addMember = (relation: string, age: number | null = null) => {
    const result = addQuickMatchMember(members, relation, age);
    setFormHint(result.error);
    if (!result.error) {
      setMembers(result.members);
      if (isSelfRelation(relation) && isSelfRelation(customRelation)) {
        setCustomRelation("Spouse");
      }
    }
  };

  const handleManualAdd = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormHint(null);

    let parsedAge: number | null = null;
    if (customAge.trim() !== "") {
      const numeric = Number.parseInt(customAge, 10);
      if (!Number.isFinite(numeric) || numeric < 0 || numeric > 110) {
        setFormHint("Please enter a valid age (0–110) or leave age blank.");
        return;
      }
      parsedAge = numeric;
    }

    addMember(customRelation, parsedAge);
    setCustomAge("");
  };

  const removeMember = (id: string) => {
    setFormHint(null);
    setMembers((prev) => prev.filter((item) => item.id !== id));
  };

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

        {/* Right column: Interactive Optional Member Builder & Quick Policy Matcher */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-lg shadow-black/[0.04]">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[var(--teal)] via-[var(--accent)] to-[var(--teal)]"
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
                    Quick Match · Optional Member Builder
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold">
                    Build your cover list
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold">
                  <Users className="h-3.5 w-3.5 text-[var(--teal)]" aria-hidden="true" />
                  <span>
                    {members.length} {members.length === 1 ? "Member" : "Members"}
                  </span>
                </span>
              </div>

              {/* Current selected members */}
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium opacity-75">
                    Optionally tap to add or remove members below:
                  </p>
                  {members.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setMembers([])}
                      className="text-xs font-semibold text-[var(--rose)] hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {members.length > 0 ? (
                  <div className="mt-2.5 flex flex-wrap gap-2" aria-live="polite">
                    {members.map((member) => (
                      <span
                        key={member.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--teal)]/40 bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--ink)]"
                      >
                        <span>
                          {member.relation}
                          {typeof member.age === "number" ? ` (${member.age} yrs)` : ""}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeMember(member.id)}
                          aria-label={`Remove ${member.relation}`}
                          className="rounded-full p-0.5 text-[var(--ink)]/65 hover:bg-white hover:text-[var(--rose)]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs opacity-75">
                    No members listed yet—optional! Add members below or pick a starter
                    plan right away.
                  </p>
                )}

                {/* Quick preset adders */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {QUICK_ADD_PRESETS.map((preset) => {
                    const disabled = isSelfRelation(preset.relation) && hasSelf;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        disabled={disabled}
                        title={disabled ? "Self is already added" : undefined}
                        onClick={() =>
                          addMember(preset.relation, preset.defaultAge ?? null)
                        }
                        className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                          disabled
                            ? "cursor-not-allowed border-[var(--line)] bg-[var(--surface)] opacity-45"
                            : "border-[var(--line)] bg-white hover:border-[var(--teal)] hover:text-[var(--teal)]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    aria-expanded={showCustomForm}
                    onClick={() => setShowCustomForm((prev) => !prev)}
                    className="rounded-full border border-[var(--teal)]/35 bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--teal)] hover:border-[var(--teal)]"
                  >
                    {showCustomForm ? "Hide custom add" : "+ Custom age"}
                  </button>
                </div>

                {/* Manual custom member input form */}
                {showCustomForm && (
                  <form
                    onSubmit={handleManualAdd}
                    className="mt-3 grid grid-cols-1 gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5">
                      <label htmlFor="qm-member-relation" className="sr-only">
                        Member relation
                      </label>
                      <select
                        id="qm-member-relation"
                        name="member_relation"
                        value={customRelation}
                        onChange={(event) => setCustomRelation(event.target.value)}
                        className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-xs font-medium focus:border-[var(--teal)] focus:outline-none"
                      >
                        {QUICK_MEMBER_RELATIONS.map((rel) => (
                          <option
                            key={rel}
                            value={rel}
                            disabled={rel === "Self" && hasSelf}
                          >
                            {rel === "Self" && hasSelf ? "Self (already added)" : rel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label htmlFor="qm-member-age" className="sr-only">
                        Member age (optional)
                      </label>
                      <input
                        id="qm-member-age"
                        name="member_age"
                        type="number"
                        min={0}
                        max={110}
                        value={customAge}
                        onChange={(event) => setCustomAge(event.target.value)}
                        placeholder="Age (optional)"
                        className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-xs focus:border-[var(--teal)] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-[var(--teal)] px-3 py-2 text-xs font-semibold text-white hover:opacity-95"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </form>
                )}

                {formHint && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[var(--rose)]">
                    {formHint}
                  </p>
                )}

                {/* Optional Top-Up toggle */}
                <label
                  htmlFor="qm-topup-toggle"
                  className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--line)] bg-white px-3.5 py-2 text-xs font-medium hover:border-[var(--teal)]/60"
                >
                  <input
                    id="qm-topup-toggle"
                    name="wants_topup"
                    type="checkbox"
                    checked={wantsTopUp}
                    onChange={(event) => setWantsTopUp(event.target.checked)}
                    className="h-4 w-4 shrink-0 accent-[var(--teal)]"
                  />
                  <span>
                    I already have a base plan—show{" "}
                    <strong className="text-[var(--teal)]">Top-Up</strong> options
                    instead
                  </span>
                </label>
              </div>

              {/* Matched Recommendation */}
              <div className="mt-5 space-y-4 rounded-2xl border border-[var(--line)] border-l-4 border-l-[var(--teal)] bg-[var(--surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    Suggested starting match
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
                    {matchResult.why}
                  </p>
                  {matchResult.seniorSplitTip && (
                    <p className="mt-2 rounded-lg border border-[var(--accent)]/35 bg-white px-3 py-2 text-xs leading-relaxed">
                      {matchResult.seniorSplitTip}
                    </p>
                  )}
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

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onTakePlan(matchedPolicy, members)}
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
