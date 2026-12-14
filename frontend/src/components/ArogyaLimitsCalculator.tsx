"use client";

import { useState } from "react";
import { Calculator, Info } from "lucide-react";
import { calculateArogyaCaps, formatInr } from "@/lib/arogyaCalculator";

const QUICK_SUM_INSURED_PRESETS = [
  { label: "₹1L", value: 100_000 },
  { label: "₹2L", value: 200_000 },
  { label: "₹5L", value: 500_000 },
  { label: "₹10L", value: 1_000_000 },
];

export function ArogyaLimitsCalculator() {
  const [sumInsured, setSumInsured] = useState(200_000);
  const caps = calculateArogyaCaps(sumInsured);

  return (
    <div className="mt-10 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-xs sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[var(--teal)]">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Sub-Limit Check</span>
          </p>
          <h3 className="text-xl font-semibold sm:text-2xl">
            How much room rent &amp; ICU cover do you get?
          </h3>
          <p className="max-w-2xl text-sm opacity-80">
            Slide your Arogya Sanjeevani sum insured to see exact daily hospital room,
            ICU, and cataract ceilings before you decide.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Sum insured presets">
          {QUICK_SUM_INSURED_PRESETS.map((preset) => {
            const active = sumInsured === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                aria-pressed={active}
                onClick={() => setSumInsured(preset.value)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                    : "border-[var(--line)] bg-white hover:border-[var(--teal)]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label htmlFor="arogya-si-slider" className="text-sm font-semibold">
            Selected Sum Insured
          </label>
          <span className="font-editorial text-2xl font-bold text-[var(--teal)]">
            {formatInr(caps.sumInsured)}
          </span>
        </div>

        <input
          id="arogya-si-slider"
          name="sum_insured"
          type="range"
          min={50_000}
          max={1_000_000}
          step={50_000}
          value={sumInsured}
          onChange={(event) => setSumInsured(Number(event.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-[var(--teal)]"
        />
        <div className="mt-1.5 flex justify-between text-xs opacity-65">
          <span>₹50,000</span>
          <span>₹5,00,000</span>
          <span>₹10,00,000</span>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-6 grid gap-4 sm:grid-cols-3"
      >
        <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-65">
            Daily Room Rent Cap
          </p>
          <p className="font-editorial mt-1.5 text-2xl font-bold text-[var(--ink)]">
            {formatInr(caps.roomRentCapPerDay)}
            <span className="font-sans text-xs font-medium opacity-70"> / day</span>
          </p>
          <p className="mt-1 text-xs opacity-75">2% of sum insured, max ₹5,000/day</p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-65">
            Daily ICU / ICCU Cap
          </p>
          <p className="font-editorial mt-1.5 text-2xl font-bold text-[var(--ink)]">
            {formatInr(caps.icuCapPerDay)}
            <span className="font-sans text-xs font-medium opacity-70"> / day</span>
          </p>
          <p className="mt-1 text-xs opacity-75">5% of sum insured, max ₹10,000/day</p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-65">
            Cataract Surgery Cap
          </p>
          <p className="font-editorial mt-1.5 text-2xl font-bold text-[var(--ink)]">
            {formatInr(caps.cataractCap)}
          </p>
          <p className="mt-1 text-xs opacity-75">25% of sum insured, max ₹40,000/eye</p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--rose)]/35 bg-white p-4 text-xs leading-relaxed">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]" aria-hidden="true" />
        <p>
          <strong className="text-[var(--rose)]">What stays out-of-pocket: </strong>
          A mandatory <strong>{caps.mandatoryCopayPercent}% co-pay</strong> applies to
          every admissible claim.
          {caps.medicalCheckRequiredBySumInsured
            ? " At ₹5.5 lakh cover or above, a pre-acceptance medical check-up is also required."
            : " Pre-acceptance medical check-up is required above age 50 or for sum insured ₹5.5 lakh+."}
        </p>
      </div>
    </div>
  );
}
