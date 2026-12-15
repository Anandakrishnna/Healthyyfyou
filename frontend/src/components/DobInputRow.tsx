"use client";

import { useEffect, useState } from "react";

const MONTHS = [
  { value: "01", label: "Jan" },
  { value: "02", label: "Feb" },
  { value: "03", label: "Mar" },
  { value: "04", label: "Apr" },
  { value: "05", label: "May" },
  { value: "06", label: "Jun" },
  { value: "07", label: "Jul" },
  { value: "08", label: "Aug" },
  { value: "09", label: "Sep" },
  { value: "10", label: "Oct" },
  { value: "11", label: "Nov" },
  { value: "12", label: "Dec" },
] as const;

interface DobInputRowProps {
  idPrefix: string;
  label: string;
  value: string; // YYYY-MM-DD or ""
  onChange: (nextDob: string) => void;
  compact?: boolean;
  resetKey?: number;
}

function splitDob(value: string): [string, string, string] {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return ["", "", ""];
  return [String(Number.parseInt(match[3], 10)), match[2], match[1]];
}

/**
 * Senior-friendly (60+) Day / Month / Year DOB input so older adults don't
 * struggle scrolling backward 65+ years inside a tiny calendar widget.
 */
export function DobInputRow({
  idPrefix,
  label,
  value,
  onChange,
  compact = false,
  resetKey = 0,
}: DobInputRowProps) {
  const [initDay, initMonth, initYear] = splitDob(value);
  const [day, setDay] = useState(initDay);
  const [month, setMonth] = useState(initMonth);
  const [year, setYear] = useState(initYear);

  useEffect(() => {
    if (!value) return;
    const [d, m, y] = splitDob(value);
    if (d && m && y) {
      setDay(d);
      setMonth(m);
      setYear(y);
    }
  }, [value]);

  useEffect(() => {
    if (resetKey === 0) return;
    setDay("");
    setMonth("");
    setYear("");
  }, [resetKey]);

  const emitIfReady = (nextDay: string, nextMonth: string, nextYear: string) => {
    const dNum = Number.parseInt(nextDay, 10);
    if (
      nextDay &&
      nextMonth &&
      nextYear.length === 4 &&
      Number.isFinite(dNum) &&
      dNum >= 1 &&
      dNum <= 31
    ) {
      onChange(`${nextYear}-${nextMonth}-${String(dNum).padStart(2, "0")}`);
    } else if (value !== "") {
      onChange("");
    }
  };

  const controlClass = compact
    ? "min-h-[44px] w-full min-w-0 rounded-xl border border-[var(--line)] bg-white px-2 py-2 text-sm font-medium focus:border-[var(--teal)] focus:outline-none sm:px-2.5"
    : "min-h-[48px] w-full min-w-0 rounded-xl border border-[var(--line)] bg-white px-2.5 py-2.5 text-sm font-medium focus:border-[var(--teal)] focus:outline-none sm:px-3.5 sm:text-base";

  const selectClass = compact
    ? "min-h-[44px] w-full min-w-0 rounded-xl border border-[var(--line)] bg-white pl-2 pr-1 py-2 text-sm font-medium focus:border-[var(--teal)] focus:outline-none sm:px-2.5"
    : "min-h-[48px] w-full min-w-0 rounded-xl border border-[var(--line)] bg-white pl-2.5 pr-1 py-2.5 text-sm font-medium focus:border-[var(--teal)] focus:outline-none sm:px-3 sm:text-base";

  return (
    <div>
      <span className="block text-sm font-semibold text-[var(--ink)]">
        {label}
      </span>
      <div className="mt-1.5 grid grid-cols-12 gap-1.5 sm:gap-2">
        <div className="col-span-3 min-w-0">
          <label htmlFor={`${idPrefix}-day`} className="sr-only">
            Birth day
          </label>
          <input
            id={`${idPrefix}-day`}
            name={`${idPrefix}_day`}
            type="text"
            inputMode="numeric"
            maxLength={2}
            placeholder="DD"
            value={day}
            onChange={(event) => {
              const cleaned = event.target.value.replace(/\D/g, "").slice(0, 2);
              setDay(cleaned);
              emitIfReady(cleaned, month, year);
            }}
            className={controlClass}
          />
        </div>

        <div className="col-span-5 min-w-0">
          <label htmlFor={`${idPrefix}-month`} className="sr-only">
            Birth month
          </label>
          <select
            id={`${idPrefix}-month`}
            name={`${idPrefix}_month`}
            value={month}
            onChange={(event) => {
              const nextMonth = event.target.value;
              setMonth(nextMonth);
              emitIfReady(day, nextMonth, year);
            }}
            className={selectClass}
          >
            <option value="">Month</option>
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-4 min-w-0">
          <label htmlFor={`${idPrefix}-year`} className="sr-only">
            Birth year
          </label>
          <input
            id={`${idPrefix}-year`}
            name={`${idPrefix}_year`}
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="YYYY"
            value={year}
            onChange={(event) => {
              const cleaned = event.target.value.replace(/\D/g, "").slice(0, 4);
              setYear(cleaned);
              emitIfReady(day, month, cleaned);
            }}
            className={controlClass}
          />
        </div>
      </div>
    </div>
  );
}
