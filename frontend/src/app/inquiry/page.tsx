"use client";

import { useState } from "react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { DobInputRow } from "@/components/DobInputRow";
import { SiteChrome, useSiteActions } from "@/components/SiteChrome";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import { submitLead } from "@/lib/api";
import { calculateAgeFromDob } from "@/lib/dobMatcher";
import type { LeadCaptureResponse } from "@/types/aloha";

const SERVICE_CARDS = [
  {
    index: "01.",
    slug: "yuva-bharat-health-policy",
    title: "Yuva Bharat Health Insurance",
    image: "/images/family-shield.jpg",
    imageAlt: "Young couple and child reading plan options",
    summary:
      "Health insurance coverage designed for individuals and families aged 18 to 45 through New India Assurance's Yuva Bharat Health Policy, with ₹5 lakh to ₹1 crore tiers.",
  },
  {
    index: "02.",
    slug: "new-india-mediclaim-policy",
    title: "New India Mediclaim",
    image: "/images/expertise-desk.jpg",
    imageAlt: "Advisor explaining New India Mediclaim coverage",
    summary:
      "Broad hospitalisation protection for adults aged 45 to 60 under New India Mediclaim and Floater Mediclaim, featuring Basic (₹2L–₹15L) and UPLIFT options with lifelong renewal.",
  },
  {
    index: "03.",
    slug: "arogya-sanjeevani",
    title: "Arogya Sanjeevani Plan",
    image: "/images/senior-care.jpg",
    imageAlt: "Senior couple consulting on health cover",
    summary:
      "Standardised hospitalisation protection covering ages 60+ (alongside New India Sixty Plus Mediclaim guidance for fresh 65+ applicants), with upfront room/ICU and co-pay disclosure.",
  },
] as const;

function InquiryContent() {
  const { openPolicyDetails } = useSiteActions();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [serviceSlug, setServiceSlug] = useState("yuva-bharat-health-policy");
  const [dob, setDob] = useState("");
  const [message, setMessage] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<LeadCaptureResponse | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (firstName.trim().length < 2) {
      setErrorMessage("Please enter your first name.");
      return;
    }
    if (!lastName.trim()) {
      setErrorMessage("Please enter your last name.");
      return;
    }
    if (!phone.trim()) {
      setErrorMessage("Please enter your phone number.");
      return;
    }
    if (!city.trim() || city.trim().length < 2) {
      setErrorMessage("Please enter your city.");
      return;
    }

    const parsedDob = dob ? calculateAgeFromDob(dob) : { age: null, error: null };
    if (dob && parsedDob.error) {
      setErrorMessage(parsedDob.error);
      return;
    }

    if (!dpdpConsent) {
      setErrorMessage(
        "Please confirm consent so an IRDAI-licensed advisor can contact you."
      );
      return;
    }

    const derivedAge = parsedDob.age ?? 35;

    setSubmitting(true);
    try {
      const response = await submitLead({
        name: fullName,
        phone: phone.trim(),
        age: Math.min(110, Math.max(18, derivedAge)),
        ...(dob ? { dob } : {}),
        city: city.trim(),
        product_interest: serviceSlug,
        family_details: [
          dob ? `DOB ${dob} (${derivedAge} yrs)` : null,
          message.trim() ? `Notes: ${message.trim()}` : null,
        ]
          .filter(Boolean)
          .join(" | ")
          .slice(0, 600),
        dpdp_consent: dpdpConsent,
      });
      setConfirmation(response);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to send your request right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[var(--paper)]">
      {/* Top 3 Numbered Service Cards */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 xl:px-10">
        <p className="text-xs font-medium tracking-[0.1em] uppercase text-[var(--muted)] sm:text-sm">
          Explore our services and get in touch
        </p>
        <h1 className="mt-2 text-3xl leading-[1.06] font-semibold text-[var(--ink)] sm:text-5xl">
          Our Services
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {SERVICE_CARDS.map((card) => {
            const policy =
              NEW_INDIA_POLICIES.find((p) => p.slug === card.slug) ??
              NEW_INDIA_POLICIES[0];
            const isExpanded = expandedSlug === card.slug;

            return (
              <article key={card.slug} className="min-w-0 space-y-4">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <p className="font-editorial text-lg font-medium text-[var(--ink)]">
                  {card.index}
                </p>
                <h2 className="text-2xl leading-snug font-semibold text-[var(--ink)]">
                  {card.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink)]/85 sm:text-base">
                  {card.summary}
                </p>

                {isExpanded && (
                  <div className="space-y-3 border-t border-[var(--line)] pt-3 text-sm">
                    <ul className="space-y-1 text-[var(--ink)]">
                      {policy.keyHighlights.slice(0, 3).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                    <p className="text-[var(--rose)]">
                      <strong>Trade-off: </strong>
                      {policy.keyLimitation}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openPolicyDetails(policy)}
                        className="font-medium text-[var(--teal)] underline underline-offset-4"
                      >
                        Full Key Terms
                      </button>
                      <a
                        href={policy.pdfUrl ?? policy.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--ink)] underline underline-offset-4"
                      >
                        <span>Official PDF</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setExpandedSlug((prev) =>
                      prev === card.slug ? null : card.slug
                    )
                  }
                  aria-expanded={isExpanded}
                  className="text-sm font-medium text-[var(--ink)] underline underline-offset-4 hover:text-[var(--teal)]"
                >
                  {isExpanded ? "Show less" : "Show more"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Wix Service Inquiry Form */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
          Service Inquiry
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink)]/80">
          Fill in the form below to let us know which service you&rsquo;re interested
          in and how we can help — an IRDAI-licensed partner advisor will reach out.
        </p>

        {confirmation ? (
          <div className="mt-8 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-8 text-center">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-[var(--teal)]"
              aria-hidden="true"
            />
            <p className="mt-3 text-xl font-semibold text-[var(--ink)]">
              {confirmation.confirmation}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Request ID #{confirmation.lead_id} · Status: {confirmation.status}
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setFirstName("");
                setLastName("");
                setPhone("");
                setCity("");
                setMessage("");
                setDpdpConsent(false);
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--teal)] px-7 py-2 text-sm font-medium text-white hover:bg-[#2b2b2b]"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-first-name"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  First name *
                </label>
                <input
                  id="inquiry-first-name"
                  name="first_name"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-[var(--ink)]/45 bg-white px-3.5 py-2 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-last-name"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Last name *
                </label>
                <input
                  id="inquiry-last-name"
                  name="last_name"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-[var(--ink)]/45 bg-white px-3.5 py-2 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-phone"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Phone number *
                </label>
                <input
                  id="inquiry-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-[var(--ink)]/45 bg-white px-3.5 py-2 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-city"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  City *
                </label>
                <input
                  id="inquiry-city"
                  name="city"
                  type="text"
                  required
                  placeholder="e.g. Kochi, Mumbai, Bengaluru"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-[var(--ink)]/45 bg-white px-3.5 py-2 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-service"
                className="block text-sm font-medium text-[var(--ink)]"
              >
                Which service are you interested in?
              </label>
              <select
                id="inquiry-service"
                name="service"
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="mt-2 min-h-[46px] w-full border border-[var(--ink)]/45 bg-white px-3.5 py-2 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
              >
                <option value="yuva-bharat-health-policy">
                  Yuva Bharat Health Insurance (Ages 18–45)
                </option>
                <option value="new-india-mediclaim-policy">
                  New India Mediclaim / Floater (Ages 45–60)
                </option>
                <option value="arogya-sanjeevani">
                  Arogya Sanjeevani / Senior Cover (Ages 60 &amp; 65+)
                </option>
                <option value="sixty-plus-mediclaim">
                  New India Sixty Plus Mediclaim (Fresh Entry 60–65+)
                </option>
              </select>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)]/65 p-4">
              <DobInputRow
                idPrefix="inquiry-dob"
                label="Proposer Date of Birth (Optional — helps match 18–45 / 45–60 / 60+ plan rules)"
                value={dob}
                onChange={setDob}
                compact
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-sm font-medium text-[var(--ink)]"
              >
                Add a message or tell us more about what you need
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Individual or Family members' DOBs, preferred sum insured, or questions..."
                className="mt-2 w-full border border-[var(--ink)]/45 bg-white px-3.5 py-2.5 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-3 text-sm text-[var(--ink)]">
              <input
                type="checkbox"
                checked={dpdpConsent}
                onChange={(e) => setDpdpConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[var(--teal)]"
              />
              <span>
                I consent (under the DPDP Act) to Healthyyfyou sharing these details
                with its IRDAI-licensed partner solely for this policy consultation.
              </span>
            </label>

            {errorMessage && (
              <p
                role="alert"
                className="border border-[var(--rose)]/40 bg-[#fff8f6] px-4 py-2.5 text-sm font-medium text-[var(--rose)]"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] w-full bg-[var(--teal)] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#2b2b2b] disabled:opacity-60"
            >
              {submitting ? "Sending Request..." : "Send Request"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export default function InquiryPage() {
  return (
    <SiteChrome>
      <InquiryContent />
    </SiteChrome>
  );
}
