"use client";

import { useState } from "react";
import { ArrowDown, Download, ExternalLink, FileText, FolderOpen } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LeadCaptureModal } from "@/components/LeadCaptureModal";
import { MitramRobotWidget } from "@/components/MitramRobotWidget";
import { Navbar } from "@/components/Navbar";
import { PlanDetailsModal } from "@/components/PlanDetailsModal";
import { type CategoryFilter, PolicyGrid } from "@/components/PolicyGrid";
import { ScrollButtons } from "@/components/ScrollButtons";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import { trackFunnelEvent } from "@/lib/api";
import type { LocalPdfDoc, PolicySummary } from "@/types/aloha";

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
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadPolicy, setLeadPolicy] = useState<PolicySummary | null>(null);
  const [chatSessionId, setChatSessionId] = useState<string | null>(null);

  const officialLinkedPdfs = NEW_INDIA_POLICIES.filter((p) => p.pdfUrl);

  const openPolicyDetails = (policy: PolicySummary) => {
    setSelectedPolicy(policy);
    void trackFunnelEvent("tradeoff_viewed", null, { product_slug: policy.slug });
  };

  const openLeadCapture = (policy: PolicySummary | null = null) => {
    setLeadPolicy(policy);
    setLeadModalOpen(true);
    void trackFunnelEvent("take_plan_clicked", null, {
      product_slug: policy?.slug ?? "advisor_general",
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar
        onSelectPolicy={openPolicyDetails}
        onSelectCategory={setActiveCategory}
        onOpenAdvisor={() => openLeadCapture(null)}
      />

      <main className="flex-1">
        {/* PDF & Brochure Library Header Band */}
        <section className="w-full border-b border-[var(--line)] bg-white">
          <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
            <div className="flex flex-wrap items-center justify-end gap-4">
              <a
                href="https://www.newindia.co.in/health/all-products"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--teal)] hover:underline"
              >
                <span>New India Assurance Official Catalog</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 max-w-3xl space-y-3">
              <p className="text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
                Plans &amp; Policy Documents
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
                New India Health Categories, Plans &amp; PDFs
              </h1>
              <p className="text-base leading-relaxed opacity-80">
                Choose an insurance category below to view the policies under it, or
                open available official brochures and uploaded PDF documents.
              </p>
              <div className="pt-2">
                <a
                  href="#plans"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95 transition-opacity"
                >
                  <span>Jump to Insurance Categories</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* PDF Library Box */}
            <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold">Policy PDF Library</h2>
                    <p className="text-xs opacity-75">
                      Uploaded files from <code className="font-mono">assets/</code> and
                      linked NIA brochures
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-semibold">
                  {localPdfs.length + officialLinkedPdfs.length} PDFs available
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {localPdfs.map((pdf) => (
                  <div
                    key={pdf.filename}
                    className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-white p-4 shadow-2xs"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[var(--teal)]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--teal)]">
                        Uploaded PDF · {pdf.sizeLabel}
                      </span>
                      <h3 className="mt-2 text-sm font-semibold leading-snug">
                        {pdf.title}
                      </h3>
                      <p className="mt-1 truncate font-mono text-[11px] opacity-60">
                        {pdf.filename}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2 pt-2">
                      <a
                        href={pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--teal)] px-3 py-2 text-xs font-semibold text-white hover:opacity-95"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View PDF</span>
                      </a>
                      <a
                        href={pdf.url}
                        download={pdf.filename}
                        aria-label={`Download ${pdf.filename}`}
                        className="inline-flex items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 hover:border-[var(--teal)]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}

                {officialLinkedPdfs.map((policy) => (
                  <div
                    key={policy.slug}
                    className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-white p-4 shadow-2xs"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                        Official NIA PDF
                      </span>
                      <h3 className="mt-2 text-sm font-semibold leading-snug">
                        {policy.name}
                      </h3>
                      <p className="mt-1 text-xs opacity-70">
                        {policy.pdfLabel ?? "Official Policy PDF"}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2 pt-2">
                      <a
                        href={policy.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--teal)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Official PDF</span>
                      </a>
                    </div>
                  </div>
                ))}

                <div className="flex flex-col justify-between rounded-xl border border-dashed border-[var(--line)] bg-white/70 p-4">
                  <div className="flex items-start gap-3">
                    <FolderOpen
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">Add more policy PDFs</p>
                      <p className="text-xs leading-relaxed opacity-75">
                        Place any New India Assurance CIS, prospectus, or wording{" "}
                        <code className="font-mono">.pdf</code> files into the project{" "}
                        <code className="font-mono">assets/</code> folder and refresh—they
                        will appear here automatically.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
