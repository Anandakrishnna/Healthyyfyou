"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, PhoneCall, Users, X } from "lucide-react";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import { submitLead } from "@/lib/api";
import type { LeadCaptureResponse, PolicySummary } from "@/types/aloha";

const FAMILY_MEMBER_OPTIONS = [
  "Self",
  "Spouse",
  "Children",
  "Parents",
  "Parents-in-law",
] as const;

interface LeadCaptureModalProps {
  open: boolean;
  initialPolicy: PolicySummary | null;
  initialAge?: number | null;
  initialDob?: string;
  initialMemberCategories?: string[];
  initialFamilyNotes?: string;
  sessionId?: string | null;
  onClose: () => void;
}

export function LeadCaptureModal({
  open,
  initialPolicy,
  initialAge = null,
  initialDob = "",
  initialMemberCategories,
  initialFamilyNotes = "",
  sessionId = null,
  onClose,
}: LeadCaptureModalProps) {
  const [selectedPlan, setSelectedPlan] = useState(
    initialPolicy?.slug ?? "arogya-sanjeevani"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>(["Self"]);
  const [familyNotes, setFamilyNotes] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<LeadCaptureResponse | null>(
    null
  );

  useEffect(() => {
    if (open) {
      setSelectedPlan(initialPolicy?.slug ?? "arogya-sanjeevani");
      if (typeof initialAge === "number" && initialAge >= 18 && initialAge <= 110) {
        setAge(String(initialAge));
      }
      if (initialMemberCategories && initialMemberCategories.length > 0) {
        setSelectedMembers(initialMemberCategories);
      }
      if (initialFamilyNotes) {
        setFamilyNotes(initialFamilyNotes);
      }
      setErrorMessage(null);
    }
  }, [open, initialPolicy, initialAge, initialMemberCategories, initialFamilyNotes]);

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

  const toggleMember = (member: string) => {
    setSelectedMembers((prev) =>
      prev.includes(member)
        ? prev.filter((item) => item !== member)
        : [...prev, member]
    );
  };

  const buildFamilyDetailsString = (): string => {
    const parts: string[] = [];
    if (selectedMembers.length > 0) {
      parts.push(`Covering: ${selectedMembers.join(", ")}`);
    }
    if (familyNotes.trim()) {
      parts.push(`Notes: ${familyNotes.trim()}`);
    }
    return parts.join(" | ").slice(0, 600);
  };

  const selectedPlanObj = NEW_INDIA_POLICIES.find((p) => p.slug === selectedPlan);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const parsedAge = Number.parseInt(age, 10);
    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!phone.trim()) {
      setErrorMessage("Please enter your 10-digit mobile number.");
      return;
    }
    if (!Number.isFinite(parsedAge) || parsedAge < 18 || parsedAge > 110) {
      setErrorMessage("Please enter a valid age between 18 and 110.");
      return;
    }
    if (!city.trim() || city.trim().length < 2) {
      setErrorMessage("Please enter your city.");
      return;
    }
    if (!dpdpConsent) {
      setErrorMessage(
        "Please tick the consent box so an IRDAI-licensed advisor can contact you."
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        age: parsedAge,
        ...(initialDob ? { dob: initialDob } : {}),
        city: city.trim(),
        product_interest: selectedPlan,
        family_details: buildFamilyDetailsString(),
        session_id: sessionId,
        dpdp_consent: dpdpConsent,
      });
      setConfirmation(result);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong submitting your request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setConfirmation(null);
    setErrorMessage(null);
    setName("");
    setPhone("");
    setAge("");
    setCity("");
    setSelectedMembers(["Self"]);
    setFamilyNotes("");
    setDpdpConsent(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={confirmation ? handleResetAndClose : onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="lead-modal-title" className="text-xl font-semibold">
                {confirmation ? "Request Confirmed" : "Confirm Plan & Request Callback"}
              </h2>
              <p className="text-xs opacity-75">
                {confirmation
                  ? "Your details have been shared with our licensed partner"
                  : "Enter your contact & family details for an IRDAI-licensed advisor"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={confirmation ? handleResetAndClose : onClose}
            aria-label="Close modal"
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 hover:border-[var(--teal)] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {confirmation ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-[var(--teal)]/35 bg-[var(--surface)] p-5 text-center">
              <CheckCircle2
                className="mx-auto h-10 w-10 text-[var(--teal)]"
                aria-hidden="true"
              />
              <p className="mt-3 text-lg font-semibold text-[var(--teal)]">
                {confirmation.confirmation}
              </p>
              <p className="mt-1 text-xs opacity-75">
                They will walk you through exact premiums, eligibility, and policy
                issuance.
              </p>
            </div>

            <dl className="grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase opacity-60">Plan</dt>
                <dd className="font-medium">
                  {selectedPlanObj?.name ?? selectedPlan}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase opacity-60">Name</dt>
                <dd className="font-medium">{name}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase opacity-60">Phone</dt>
                <dd className="font-medium">{phone}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase opacity-60">
                  Age &amp; City
                </dt>
                <dd className="font-medium">
                  {age} yrs · {city}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase opacity-60">
                  Family Details
                </dt>
                <dd className="font-medium">
                  {buildFamilyDetailsString() || "Self only"}
                </dd>
              </div>
            </dl>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-xl bg-[var(--teal)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="lead-plan"
                className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
              >
                Plan of Interest
              </label>
              <select
                id="lead-plan"
                name="product_interest"
                value={selectedPlan}
                onChange={(event) => setSelectedPlan(event.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-base font-medium text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
              >
                <optgroup label="Retail Policies">
                  {NEW_INDIA_POLICIES.filter((p) => p.category === "retail").map(
                    (policy) => (
                      <option key={policy.slug} value={policy.slug}>
                        {policy.name}
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Group, Bank & Scheme Policies">
                  {NEW_INDIA_POLICIES.filter((p) => p.category === "group").map(
                    (policy) => (
                      <option key={policy.slug} value={policy.slug}>
                        {policy.name}
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Optional Riders & Add-ons">
                  {NEW_INDIA_POLICIES.filter((p) => p.category === "rider").map(
                    (policy) => (
                      <option key={policy.slug} value={policy.slug}>
                        {policy.name}
                      </option>
                    )
                  )}
                </optgroup>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                >
                  Full Name *
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Anitha Nair"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                >
                  Mobile Number *
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="10-digit number (e.g. 9876543210)"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-age"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                >
                  Your Age *
                </label>
                <input
                  id="lead-age"
                  name="age"
                  type="number"
                  min={18}
                  max={110}
                  required
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                  placeholder="e.g. 38"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-city"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                >
                  City *
                </label>
                <input
                  id="lead-city"
                  name="city"
                  type="text"
                  required
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="e.g. Kochi"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
            </div>

            {/* Family details */}
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--teal)]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Family Members to Cover</span>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {FAMILY_MEMBER_OPTIONS.map((member) => {
                  const active = selectedMembers.includes(member);
                  return (
                    <button
                      key={member}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleMember(member)}
                      className={`min-h-[38px] rounded-full border px-3.5 py-1 text-sm font-semibold transition-colors ${
                        active
                          ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                          : "border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--teal)]"
                      }`}
                    >
                      {member}
                    </button>
                  );
                })}
              </div>

              <label
                htmlFor="lead-family-notes"
                className="mt-3 block text-sm font-medium text-[var(--muted)]"
              >
                Family names / DOBs / ages (optional)
              </label>
              <input
                id="lead-family-notes"
                name="family_details"
                type="text"
                maxLength={500}
                value={familyNotes}
                onChange={(event) => setFamilyNotes(event.target.value)}
                placeholder="e.g. Self (36), Father (64), Mother (60)"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
              />
            </div>

            {/* Explicit DPDP consent */}
            <label
              htmlFor="lead-dpdp-consent"
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--ink)]"
            >
              <input
                id="lead-dpdp-consent"
                name="dpdp_consent"
                type="checkbox"
                checked={dpdpConsent}
                onChange={(event) => setDpdpConsent(event.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-[var(--teal)]"
              />
              <span>
                I consent to share my contact and family details with an IRDAI-licensed
                advisor so they can contact me with official quotes and policy
                issuance steps.
              </span>
            </label>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-lg border border-[var(--rose)]/40 bg-[var(--rose)]/10 px-3.5 py-2.5 text-sm font-medium text-[var(--rose)]"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-[var(--line)] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[46px] rounded-xl bg-[var(--accent)] px-5 py-2.5 text-base font-semibold text-white shadow-xs hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Confirm & Request Callback"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
