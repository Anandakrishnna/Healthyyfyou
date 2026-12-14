"use client";

import { useEffect } from "react";
import { CheckCircle2, ExternalLink, FileText, Info, X } from "lucide-react";
import type { PolicySummary, ProductCategory } from "@/types/aloha";

interface PlanDetailsModalProps {
  policy: PolicySummary | null;
  onClose: () => void;
  onTakePlan: (policy: PolicySummary) => void;
}

const CATEGORY_LABELS: Record<
  ProductCategory,
  { label: string; badgeClass: string }
> = {
  retail: {
    label: "Retail & Individual Policy",
    badgeClass: "bg-[var(--teal)]/15 text-[var(--teal)]",
  },
  group: {
    label: "Group / Bank / Scheme",
    badgeClass: "bg-[var(--ink)]/10 text-[var(--ink)]",
  },
  rider: {
    label: "Optional Rider / Add-on",
    badgeClass: "bg-[var(--accent)]/15 text-[var(--accent)]",
  },
};

export function PlanDetailsModal({
  policy,
  onClose,
  onTakePlan,
}: PlanDetailsModalProps) {
  useEffect(() => {
    if (!policy) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [policy, onClose]);

  if (!policy) return null;

  const badge = CATEGORY_LABELS[policy.category];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="plan-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${badge.badgeClass}`}
              >
                {badge.label}
              </span>
              {policy.uin && (
                <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--muted)]">
                  UIN: {policy.uin}
                </span>
              )}
            </div>
            <h2
              id="plan-modal-title"
              className="text-2xl font-semibold text-[var(--ink)] sm:text-3xl"
            >
              {policy.name}
            </h2>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              {policy.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close plan key terms modal"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 hover:border-[var(--teal)] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Key highlights */}
        <div className="mt-5 flex flex-wrap gap-2">
          {policy.keyHighlights.slice(0, 3).map((keyItem) => (
            <span
              key={keyItem}
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-semibold text-[var(--ink)]"
            >
              {keyItem}
            </span>
          ))}
        </div>

        {/* Good to know callout */}
        <div className="mt-6 rounded-xl border border-[var(--rose)]/45 bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--rose)]">
            <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Good to Know &amp; Key Tradeoffs</span>
          </div>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink)]">
            {policy.keyLimitation}
          </p>
        </div>

        {/* Verified Fact Table — large 60+ readable rows */}
        <div className="mt-6 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
          <table className="w-full border-collapse text-left text-base">
            <thead className="border-b border-[var(--line)] bg-[var(--paper)]">
              <tr>
                <th className="px-5 py-4 font-semibold text-[var(--ink)]">
                  Key Term
                </th>
                <th className="px-5 py-4 font-semibold text-[var(--ink)]">
                  Verified Policy Detail
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {policy.facts.map((row) => (
                <tr key={row.attribute}>
                  <td className="w-2/5 px-5 py-4 align-top font-semibold text-[var(--ink)]">
                    {row.attribute}
                  </td>
                  <td className="px-5 py-4 leading-relaxed text-[var(--muted)]">
                    {row.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center">
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            Source: New India Assurance public product terms. Final claims follow the
            Policy Schedule and CIS.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={policy.pdfUrl ?? policy.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-[var(--teal)] bg-white px-4 py-2 text-sm font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
            >
              {policy.pdfUrl ? (
                <FileText className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{policy.pdfUrl ? "Open Direct PDF" : "Open Official PDF"}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onTakePlan(policy);
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white shadow-xs hover:opacity-95 transition-opacity"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Request Callback</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
