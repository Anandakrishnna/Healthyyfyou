"use client";

import { useState } from "react";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import type { PolicySummary, ProductTier } from "@/types/aloha";

type FilterOption = "all" | ProductTier;

interface PolicyGridProps {
  onSelectPolicy: (policy: PolicySummary) => void;
}

export function PolicyGrid({ onSelectPolicy }: PolicyGridProps) {
  const [filter, setFilter] = useState<FilterOption>("all");

  const visiblePolicies = NEW_INDIA_POLICIES.filter((policy) =>
    filter === "all" ? true : policy.tier === filter
  );

  return (
    <section
      id="plans"
      className="w-full border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
              New India Assurance Catalog
            </p>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              Compare core and niche Mediclaim plans side by side.
            </h2>
            <p className="text-sm leading-relaxed opacity-80 sm:text-base">
              Click any key term pill or &ldquo;View Full Key Terms&rdquo; to open the
              complete policy modal with sub-limits, waiting periods, and eligibility.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter New India plans"
            className="inline-flex shrink-0 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-1.5"
          >
            {(
              [
                { id: "all", label: "All Plans (5)" },
                { id: "standard", label: "Standard" },
                { id: "niche", label: "Niche Plans" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--teal)] text-white"
                      : "hover:bg-[var(--surface)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {visiblePolicies.map((policy) => {
            const isNiche = policy.tier === "niche";
            return (
              <article
                key={policy.slug}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--line)] border-l-4 bg-[var(--paper)] p-6 sm:p-8 ${
                  isNiche ? "border-l-[var(--accent)]" : "border-l-[var(--teal)]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isNiche
                          ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                          : "bg-[var(--teal)]/15 text-[var(--teal)]"
                      }`}
                    >
                      {isNiche ? "Niche Plan" : "Standard Plan"}
                    </span>
                    {policy.uin && (
                      <span className="font-mono text-xs opacity-70">
                        UIN: {policy.uin}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold leading-snug">
                      {policy.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-85 sm:text-base">
                      {policy.tagline}
                    </p>
                  </div>

                  <p className="text-sm opacity-80">
                    <strong className="font-semibold">Best suited for:</strong>{" "}
                    {policy.bestFor}
                  </p>

                  {/* Interactive key-term pills that open the full modal */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {policy.keyHighlights.map((keyTerm) => (
                      <button
                        key={keyTerm}
                        type="button"
                        onClick={() => onSelectPolicy(policy)}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--teal)] transition-colors"
                      >
                        {keyTerm}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[var(--rose)]/70 bg-[var(--surface)] p-4 text-sm leading-relaxed">
                    <div className="flex items-center gap-2 font-semibold text-[var(--rose)]">
                      <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Key limitation</span>
                    </div>
                    <p className="mt-1.5 opacity-90">{policy.keyLimitation}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                  <span className="text-xs opacity-75">
                    {policy.facts.length} verified policy terms
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPolicy(policy)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--teal)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
                  >
                    <span>View Full Key Terms</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
