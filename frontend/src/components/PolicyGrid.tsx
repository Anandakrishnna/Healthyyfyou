"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  FolderKanban,
  HeartPulse,
  History,
  Info,
  Layers,
  PlusCircle,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  INSURANCE_CATEGORIES,
  NEW_INDIA_POLICIES,
} from "@/data/phase1Policies";
import type {
  InsuranceCategory,
  PolicySummary,
  ProductCategory,
} from "@/types/aloha";

const HOME_AGE_BRACKET_PLANS: Array<{ bracket: string; slug: string }> = [
  { bracket: "Ages 18–45", slug: "yuva-bharat-health-policy" },
  { bracket: "Ages 45–60", slug: "new-india-mediclaim-policy" },
  { bracket: "Ages 60 & 65+", slug: "arogya-sanjeevani" },
];

export type CategoryFilter = "all" | InsuranceCategory | null;

interface PolicyGridProps {
  mode?: "featured" | "full";
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary) => void;
}

const CATEGORY_BADGES: Record<
  ProductCategory,
  { label: string; badgeClass: string; borderClass: string }
> = {
  retail: {
    label: "Retail Policy",
    badgeClass: "bg-[var(--teal)]/12 text-[var(--teal)]",
    borderClass: "border-l-[var(--teal)]",
  },
  group: {
    label: "Group / Scheme",
    badgeClass: "bg-[var(--ink)]/10 text-[var(--ink)]",
    borderClass: "border-l-[var(--ink)]/45",
  },
  rider: {
    label: "Optional Rider",
    badgeClass: "bg-[var(--accent)]/15 text-[var(--accent)]",
    borderClass: "border-l-[var(--accent)]",
  },
};

const INSURANCE_CAT_ICONS: Record<InsuranceCategory, typeof ShieldCheck> = {
  broad: ShieldCheck,
  topup: Layers,
  specific: HeartPulse,
  group: Users,
  legacy: History,
  rider: PlusCircle,
};

export function PolicyGrid({
  mode = "full",
  activeCategory,
  onCategoryChange,
  onSelectPolicy,
  onTakePlan,
}: PolicyGridProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const handleSelectCategory = (category: CategoryFilter) => {
    onCategoryChange(category);
    if (category !== null) {
      setTimeout(() => {
        document
          .getElementById("category-policies")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    }
  };

  // Count policies per insurance category
  const countByInsuranceCategory = (id: InsuranceCategory) =>
    NEW_INDIA_POLICIES.filter((p) => p.insuranceCategory === id).length;

  const selectedCategoryMeta =
    activeCategory && activeCategory !== "all"
      ? INSURANCE_CATEGORIES.find((c) => c.id === activeCategory)
      : null;

  const featuredAgePolicies = HOME_AGE_BRACKET_PLANS.map((item) => ({
    bracket: item.bracket,
    policy: NEW_INDIA_POLICIES.find((p) => p.slug === item.slug),
  })).filter(
    (entry): entry is { bracket: string; policy: PolicySummary } =>
      Boolean(entry.policy)
  );

  const showPoliciesList =
    activeCategory !== null || normalizedQuery.length > 0;

  const visiblePolicies = showPoliciesList
    ? NEW_INDIA_POLICIES.filter((policy) => {
        if (
          mode === "full" &&
          activeCategory &&
          activeCategory !== "all"
        ) {
          if (policy.insuranceCategory !== activeCategory) return false;
        }
        if (mode === "full" && normalizedQuery) {
          const haystack = [
            policy.name,
            policy.tagline,
            policy.bestFor,
            policy.uin ?? "",
            ...policy.keyHighlights,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        }
        return true;
      })
    : [];

  return (
    <section
      id="plans"
      className="relative w-full scroll-mt-24 overflow-hidden border-b border-[var(--line)] bg-[var(--surface)]"
    >
      {/* Subtle decorative background circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[var(--teal)]/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-8 h-52 w-52 rounded-full border border-[var(--teal)]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-[var(--accent)]/[0.08]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
              {mode === "featured"
                ? "Three Primary Age Plans"
                : "Step 1 · Choose an Insurance Category"}
            </p>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              {mode === "featured"
                ? "New India plans by age group."
                : "Browse by New India Assurance category."}
            </h2>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              {mode === "featured"
                ? "Compare the three age-based plans below, or open all 38 official PDFs and categories."
                : "Select any category below to reveal the policies under it, or search across all 38 plans and riders."}
            </p>
          </div>

          {mode === "featured" ? (
            <Link
              href="/plans"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[var(--teal)] px-5 py-3 text-base font-semibold text-white shadow-xs hover:opacity-95 transition-opacity"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
              <span>Browse All 38 Plan PDFs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 opacity-50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search AYUSH, senior, cancer, rider..."
                aria-label="Search New India policies and riders"
                className="w-full rounded-xl border border-[var(--line)] bg-white py-2.5 pr-9 pl-10 text-sm focus:border-[var(--teal)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5 opacity-60 hover:opacity-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* FEATURED HOME MODE: 3 Uncluttered Age-Bracket Cards */}
        {mode === "featured" && (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredAgePolicies.map(({ bracket, policy }) => (
              <article
                key={policy.slug}
                className="flex flex-col justify-between rounded-3xl border border-[var(--line)] border-t-4 border-t-[var(--teal)] bg-white p-6 shadow-xs sm:p-7"
              >
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-[var(--teal)]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    {bracket}
                  </span>

                  <div>
                    <h3 className="text-2xl font-semibold leading-snug text-[var(--ink)]">
                      {policy.name}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                      {policy.tagline}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[var(--line)] pt-3 text-sm text-[var(--ink)]">
                    {policy.keyHighlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                          aria-hidden="true"
                        />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl border border-[var(--rose)]/35 bg-[var(--surface)] p-3.5 text-sm leading-relaxed">
                    <p className="font-semibold text-[var(--rose)]">Good to know</p>
                    <p className="mt-1 text-[var(--ink)]">{policy.keyLimitation}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--line)] pt-5">
                  <button
                    type="button"
                    onClick={() => onTakePlan(policy)}
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2.5 text-base font-semibold text-white hover:opacity-95 transition-opacity"
                  >
                    Request Callback
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={policy.pdfUrl ?? policy.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--teal)] bg-white px-3 py-2 text-sm font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>Official PDF</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectPolicy(policy)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)] transition-colors"
                    >
                      Key Terms
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* FULL MODE: Category Cards Displayed First */}
        {mode === "full" && (
          <div className="mt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INSURANCE_CATEGORIES.map((cat) => {
                const Icon = INSURANCE_CAT_ICONS[cat.id];
                const count = countByInsuranceCategory(cat.id);
                const isSelected = activeCategory === cat.id;

                const iconBg =
                  cat.accent === "accent"
                    ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                    : cat.accent === "slate"
                      ? "bg-[var(--ink)]/10 text-[var(--ink)]"
                      : "bg-[var(--teal)]/12 text-[var(--teal)]";

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[var(--teal)] bg-white ring-2 ring-[var(--teal)] shadow-md"
                        : "border-[var(--line)] bg-white shadow-xs hover:-translate-y-0.5 hover:border-[var(--teal)]/60 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
                            isSelected ? "bg-[var(--teal)] text-white" : iconBg
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold">
                          {count} {count === 1 ? "Policy" : cat.id === "rider" ? "Riders" : "Plans"}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-semibold text-[var(--ink)]">
                        {cat.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--teal)]">
                        {cat.subtitle}
                      </p>
                      <p className="mt-2.5 text-base leading-relaxed text-[var(--muted)]">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3.5 text-sm font-semibold text-[var(--teal)]">
                      <span>
                        {isSelected ? "Showing policies below" : `View ${count} ${cat.id === "rider" ? "riders" : "policies"}`}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Secondary bar to view all 38 or return to categories */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              {activeCategory !== null ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    onCategoryChange(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold hover:border-[var(--teal)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Collapse &amp; Show Categories Only</span>
                </button>
              ) : (
                <p className="inline-flex items-center gap-2 text-sm opacity-75">
                  <FolderKanban className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                  <span>Click any category card above to view its policies.</span>
                </p>
              )}

              <button
                type="button"
                onClick={() =>
                  handleSelectCategory(activeCategory === "all" ? null : "all")
                }
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === "all"
                    ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                    : "border-[var(--line)] bg-white hover:border-[var(--teal)]"
                }`}
              >
                {activeCategory === "all"
                  ? "Showing All 38 Entries"
                  : "Show All 38 Policies & Riders Together"}
              </button>
            </div>
          </div>
        )}

        {/* Policies list for full mode (after clicking a category / searching) */}
        {mode === "full" && showPoliciesList && (
          <div id="category-policies" className="mt-12 scroll-mt-24">
            {mode === "full" && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                    Step 2 · Policies in Selected Category
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">
                    {normalizedQuery
                      ? `Search results (${visiblePolicies.length})`
                      : selectedCategoryMeta
                        ? `${selectedCategoryMeta.title} (${visiblePolicies.length})`
                        : `All Policies & Riders (${visiblePolicies.length})`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    onCategoryChange(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white px-3.5 py-2 text-xs font-semibold hover:border-[var(--teal)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Categories</span>
                </button>
              </div>
            )}

            {visiblePolicies.length === 0 ? (
              <div className="rounded-2xl border border-[var(--line)] bg-white p-10 text-center">
                <p className="text-base font-semibold">
                  No policies matched &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    onCategoryChange(null);
                  }}
                  className="mt-3 rounded-lg bg-[var(--teal)] px-4 py-2 text-xs font-semibold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                {visiblePolicies.map((policy) => {
                  const style = CATEGORY_BADGES[policy.category];
                  return (
                    <article
                      key={policy.slug}
                      className={`flex flex-col justify-between rounded-2xl border border-[var(--line)] border-l-4 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-8 ${style.borderClass}`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${style.badgeClass}`}
                          >
                            {style.label}
                          </span>
                          {policy.uin && (
                            <span className="font-mono text-xs text-[var(--muted)]">
                              UIN: {policy.uin}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-2xl font-semibold leading-snug text-[var(--ink)]">
                            {policy.name}
                          </h3>
                          <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                            {policy.bestFor}
                          </p>
                        </div>

                        <ul className="space-y-1.5 border-t border-[var(--line)] pt-3 text-sm text-[var(--ink)]">
                          {policy.keyHighlights.slice(0, 3).map((keyTerm) => (
                            <li key={keyTerm} className="flex items-center gap-2">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                                aria-hidden="true"
                              />
                              <span className="font-medium">{keyTerm}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="rounded-xl border border-[var(--rose)]/35 bg-[var(--surface)] p-4 text-sm leading-relaxed">
                          <div className="flex items-center gap-2 font-semibold text-[var(--rose)]">
                            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Good to know</span>
                          </div>
                          <p className="mt-1.5 text-[var(--ink)]">
                            {policy.keyLimitation}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--line)] pt-5">
                        <a
                          href={policy.pdfUrl ?? policy.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                        >
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {policy.pdfUrl ? "Open Direct PDF" : "Open Official PDF"}
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectPolicy(policy)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)] transition-colors"
                        >
                          <span>Key Terms</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onTakePlan(policy)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                        >
                          <span>Request Callback</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
