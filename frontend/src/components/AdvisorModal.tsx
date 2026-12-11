"use client";

import { useEffect } from "react";
import { CheckCircle2, PhoneCall, X } from "lucide-react";

interface AdvisorModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdvisorModal({ open, onClose }: AdvisorModalProps) {
  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="advisor-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--teal)]/15 text-[var(--teal)]">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="advisor-modal-title" className="text-xl font-semibold">
                Speak with an IRDAI-Licensed Advisor
              </h2>
              <p className="text-xs opacity-75">
                Final quotes &amp; policy issuance guidance
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close advisor modal"
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 hover:border-[var(--teal)] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed">
          <p className="opacity-85">
            Premium quotes, medical underwriting checks, and policy issuance for New
            India Assurance plans are completed directly with an IRDAI-licensed
            advisor.
          </p>

          <div className="space-y-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
              Helpful details to keep ready
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>Ages of all family members you want covered</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>
                  Existing base policy deductible (if evaluating TOP-UP Mediclaim)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>
                  Pre-existing conditions such as diabetes, hypertension, or prior
                  surgeries
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 border-t border-[var(--line)] pt-4">
          <a
            href="#plans"
            onClick={onClose}
            className="rounded-lg bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
          >
            Review Plans First
          </a>
        </div>
      </div>
    </div>
  );
}
