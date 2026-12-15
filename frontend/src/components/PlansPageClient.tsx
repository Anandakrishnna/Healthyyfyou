"use client";

import { useState } from "react";
import { Download, ExternalLink, FileText, Search, X } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LeadCaptureModal } from "@/components/LeadCaptureModal";
import { MitramRobotWidget } from "@/components/MitramRobotWidget";
import { Navbar } from "@/components/Navbar";
import { PlanDetailsModal } from "@/components/PlanDetailsModal";
import { type CategoryFilter, PolicyGrid } from "@/components/PolicyGrid";
import { ScrollButtons } from "@/components/ScrollButtons";
import { INSURANCE_CATEGORIES, NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import { trackFunnelEvent } from "@/lib/api";
import type { InsuranceCategory, LocalPdfDoc, PolicySummary } from "@/types/aloha";

interface PlansPageClientProps {
  initialCategory: CategoryFilter;
  localPdfs: LocalPdfDoc[];
}

export function PlansPageClient({
  initialCategory,
  localPdfs,
}: PlansPageClientProps) {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicySummary | null>(null);
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>(initialCategory);
  const [pdfCategoryFilter, setPdfCategoryFilter] =
    useState<InsuranceCategory | "all">("all");
  const [pdfSearch, setPdfSearch] = useState("");
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadPolicy, setLeadPolicy] = useState<PolicySummary | null>(null);
  const [chatSessionId, setChatSessionId] = useState<string | null>(null);

  const normalizedSearch = pdfSearch.trim().toLowerCase();
  const filteredPlanDocs = NEW_INDIA_POLICIES.filter((policy) => {
    if (
      pdfCategoryFilter !== "all" &&
      policy.insuranceCategory !== pdfCategoryFilter
    ) {
      return false;
    }
    if (!normalizedSearch) return true;
    return [policy.name, policy.bestFor, policy.tagline, policy.uin ?? ""]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch);
  });

  const openPolicyDetails = (policy: PolicySummary) => {
    setSelectedPolicy(policy);
    void trackFunnelEvent("tradeoff_viewed", chatSessionId, {
      product_slug: policy.slug,
    });
  };

  const openLeadCapture = (policy: PolicySummary | null = null) => {
    setLeadPolicy(policy);
    setLeadModalOpen(true);
    void trackFunnelEvent("take_plan_clicked", chatSessionId, {
      product_slug: policy?.slug ?? "advisor_general",
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip">
      <Navbar
        onSelectPolicy={openPolicyDetails}
        onSelectCategory={setActiveCategory}
        onOpenAdvisor={() => openLeadCapture(null)}
      />

      <main className="min-w-0 flex-1">
        {/* Clean, Senior-Friendly Official PDF Directory */}
        <section className="w-full border-b border-[var(--line)] bg-gradient-to-b from-[#edf4fc] via-[#f9fbff] to-white">
          <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
                  Official Documents · 38 Plans &amp; Riders
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
                  Browse All Plan PDFs
                </h1>
                <p className="text-lg leading-relaxed text-[var(--muted)]">
                  Open official New India Assurance brochures, check simple summaries,
                  or request a callback on any plan.
                </p>
              </div>

              <div className="w-full lg:w-96">
                <label htmlFor="plans-pdf-search" className="sr-only">
                  Search all official plan PDFs
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[var(--muted)]"
                    aria-hidden="true"
                  />
                  <input
                    id="plans-pdf-search"
                    name="pdf_search"
                    type="search"
                    value={pdfSearch}
                    onChange={(event) => setPdfSearch(event.target.value)}
                    placeholder="Search plan name, senior, maternity..."
                    className="min-h-[50px] w-full rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] py-2.5 pr-10 pl-12 text-base font-medium text-[var(--ink)] focus:border-[var(--teal)] focus:bg-white focus:outline-none"
                  />
                  {pdfSearch && (
                    <button
                      type="button"
                      onClick={() => setPdfSearch("")}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Clean Category Tabs */}
            <div
              className="mt-7 flex flex-wrap items-center gap-2.5"
              role="group"
              aria-label="Filter official plan PDFs by category"
            >
              <button
                type="button"
                aria-pressed={pdfCategoryFilter === "all"}
                onClick={() => setPdfCategoryFilter("all")}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  pdfCategoryFilter === "all"
                    ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--teal)]"
                }`}
              >
                All PDFs ({NEW_INDIA_POLICIES.length + localPdfs.length})
              </button>
              {INSURANCE_CATEGORIES.map((cat) => {
                const active = pdfCategoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPdfCategoryFilter(cat.id)}
                    className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--teal)]"
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            {/* Uploaded local PDFs (when present) */}
            {localPdfs.length > 0 && pdfCategoryFilter === "all" && !normalizedSearch && (
              <div className="mt-8 space-y-3">
                <h2 className="text-base font-semibold text-[var(--teal)]">
                  Uploaded Local PDFs ({localPdfs.length})
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {localPdfs.map((pdf) => (
                    <article
                      key={pdf.filename}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--teal)]">
                          PDF · {pdf.sizeLabel}
                        </span>
                        <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[var(--ink)]">
                          {pdf.title}
                        </h3>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <a
                          href={pdf.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                        >
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          <span>Open PDF</span>
                        </a>
                        <a
                          href={pdf.url}
                          download={pdf.filename}
                          aria-label={`Download ${pdf.filename}`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--line)] bg-white hover:border-[var(--teal)]"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Official Plan PDFs Grid */}
            {filteredPlanDocs.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center">
                <p className="text-lg font-semibold text-[var(--ink)]">
                  No plans matched &ldquo;{pdfSearch}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPdfSearch("");
                    setPdfCategoryFilter("all");
                  }}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[var(--teal)] px-5 py-2 text-sm font-semibold text-white"
                >
                  Show All PDFs
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPlanDocs.map((policy) => (
                  <article
                    key={policy.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xs"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--teal)] border border-[var(--line)]">
                          {policy.pdfUrl ? "Direct Official PDF" : "Official Brochure"}
                        </span>
                        {policy.uin && (
                          <span className="font-mono text-xs text-[var(--muted)]">
                            {policy.uin}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl font-semibold leading-snug text-[var(--ink)]">
                        {policy.name}
                      </h2>

                      <p className="text-base leading-relaxed text-[var(--muted)]">
                        {policy.bestFor}
                      </p>
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-[var(--line)] pt-4">
                      <a
                        href={policy.pdfUrl ?? policy.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {policy.pdfUrl ? "Open Direct PDF" : "Open Official PDF"}
                        </span>
                      </a>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => openPolicyDetails(policy)}
                          className="min-h-[44px] rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)] transition-colors"
                        >
                          Key Terms
                        </button>
                        <button
                          type="button"
                          onClick={() => openLeadCapture(policy)}
                          className="min-h-[44px] rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                        >
                          Callback
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <PolicyGrid
          mode="full"
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectPolicy={openPolicyDetails}
          onTakePlan={(policy) => openLeadCapture(policy)}
        />
      </main>

      <Footer onOpenAdvisor={() => openLeadCapture(null)} />
      <PlanDetailsModal
        policy={selectedPolicy}
        onClose={() => setSelectedPolicy(null)}
        onTakePlan={(policy) => openLeadCapture(policy)}
      />
      <LeadCaptureModal
        open={leadModalOpen}
        initialPolicy={leadPolicy}
        sessionId={chatSessionId}
        onClose={() => setLeadModalOpen(false)}
      />
      <ScrollButtons />
      <MitramRobotWidget
        sessionId={chatSessionId}
        onSessionIdChange={setChatSessionId}
        onSelectPolicy={openPolicyDetails}
        onTakePlan={(policy) => openLeadCapture(policy)}
      />
    </div>
  );
}
