"use client";

import { useEffect } from "react";
import { ExternalLink, ShieldAlert, X } from "lucide-react";
import type { PolicySummary } from "@/types/aloha";

interface PlanDetailsModalProps {
  policy: PolicySummary | null;
  onClose: () => void;
}

export function PlanDetailsModal({ policy, onClose }: PlanDetailsModalProps) {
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

  const isNiche = policy.tier === "niche";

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
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isNiche
                    ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                    : "bg-[var(--teal)]/15 text-[var(--teal)]"
                }`}
              >
                {isNiche ? "Niche Plan" : "Standard Plan"}
              </span>
              {policy.uin && (
                <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs opacity-80">
                  UIN: {policy.uin}
                </span>
              )}
            </div>
            <h2 id="plan-modal-title" className="text-2xl font-semibold sm:text-3xl">
              {policy.name}
            </h2>
            <p className="text-sm opacity-85 sm:text-base">{policy.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close plan key terms modal"
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 hover:border-[var(--teal)] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Key highlight tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {policy.keyHighlights.map((keyItem) => (
            <span
              key={keyItem}
              className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold"
            >
              {keyItem}
            </span>
          ))}
        </div>

        {/* Honest Limitation callout */}
        <div className="mt-6 rounded-xl border border-[var(--rose)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--rose)]">
            <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Key Limitations &amp; Tradeoffs</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed opacity-90">
            {policy.keyLimitation}
          </p>
        </div>

        {/* Verified Fact Table */}
        <div className="mt-6 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-[var(--line)] bg-[var(--paper)]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Key Term</th>
                <th className="px-5 py-3.5 font-semibold">Verified Policy Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {policy.facts.map((row) => (
                <tr key={row.attribute}>
                  <td className="w-2/5 px-5 py-3.5 align-top font-medium">
                    {row.attribute}
                  </td>
                  <td className="px-5 py-3.5 opacity-85">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center">
          <p className="text-xs opacity-75">
            Source: New India Assurance public product terms. Final claims are governed by
            the official Policy Schedule, Customer Information Sheet (CIS), and wording.
          </p>
          <a
            href={policy.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
          >
            <span>Official NIA Page</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
