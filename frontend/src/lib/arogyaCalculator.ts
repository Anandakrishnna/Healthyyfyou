export interface ArogyaCapBreakdown {
  sumInsured: number;
  roomRentCapPerDay: number;
  icuCapPerDay: number;
  cataractCap: number;
  mandatoryCopayPercent: number;
  medicalCheckRequiredBySumInsured: boolean;
}

const MIN_SUM_INSURED = 50_000;
const MAX_SUM_INSURED = 1_000_000;

/** Compute verified Arogya Sanjeevani policy sub-limits (UIN NIAHLIP25044V022425). */
export function calculateArogyaCaps(sumInsured: number): ArogyaCapBreakdown {
  const numeric = Number.isFinite(sumInsured) ? sumInsured : MIN_SUM_INSURED;
  const clamped = Math.min(Math.max(numeric, MIN_SUM_INSURED), MAX_SUM_INSURED);

  return {
    sumInsured: clamped,
    roomRentCapPerDay: Math.min(Math.round(clamped * 0.02), 5_000),
    icuCapPerDay: Math.min(Math.round(clamped * 0.05), 10_000),
    cataractCap: Math.min(Math.round(clamped * 0.25), 40_000),
    mandatoryCopayPercent: 5,
    medicalCheckRequiredBySumInsured: clamped >= 550_000,
  };
}

/** Format rupee figures in standard Indian numbering (e.g. ₹2,00,000). */
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
