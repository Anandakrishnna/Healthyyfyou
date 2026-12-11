import type { PolicySummary } from "@/types/aloha";

export const NEW_INDIA_POLICIES: PolicySummary[] = [
  {
    slug: "arogya-sanjeevani",
    name: "Arogya Sanjeevani Policy",
    uin: "NIAHLIP25044V022425",
    officialUrl: "https://www.newindia.co.in/health-insurance/arogya-sanjeevani-policy",
    tier: "standard",
    tagline:
      "Standardised individual or family floater hospitalisation cover from ₹50,000 to ₹10 lakh.",
    bestFor: "Individuals and families looking for a straightforward base health policy.",
    keyHighlights: [
      "SI: ₹50,000 – ₹10L",
      "5% Co-pay",
      "100% AYUSH Inpatient",
      "5-Yr Moratorium",
    ],
    keyLimitation:
      "5% mandatory co-pay on every claim, room-rent cap of 2% (max ₹5,000/day), ICU cap of 5% (max ₹10,000/day), and a smaller cashless hospital network than leading private insurers.",
    facts: [
      { attribute: "Sum insured", detail: "₹50,000 to ₹10,00,000, in multiples of ₹50,000" },
      { attribute: "Policy basis", detail: "Individual or Floater" },
      {
        attribute: "Family cover",
        detail: "Spouse, dependent children, parents, and parents-in-law",
      },
      {
        attribute: "Pre-acceptance medical check-up",
        detail:
          "Required above age 50, or for sum insured ≥ ₹5.5L (relaxed to age 60 if ≥3 persons covered and at least one member is under 35)",
      },
      { attribute: "Room rent", detail: "Up to 2% of sum insured, max ₹5,000/day" },
      { attribute: "ICU / ICCU charges", detail: "Up to 5% of sum insured, max ₹10,000/day" },
      { attribute: "Cataract surgery", detail: "Up to 25% of sum insured, max ₹40,000 per eye" },
      {
        attribute: "AYUSH treatment",
        detail: "Up to 100% of sum insured (Ayurveda, Yoga & Naturopathy, Unani, Siddha, Homeopathy)",
      },
      {
        attribute: "Advanced treatments",
        detail:
          "Up to 50% of sum insured (robotic surgery, stereotactic radiosurgery, immunotherapy, oral chemotherapy, stem cell therapy, etc.)",
      },
      { attribute: "Dental treatment", detail: "Covered if due to disease or injury" },
      { attribute: "Pre / Post-hospitalisation", detail: "30 days before / 60 days after discharge" },
      { attribute: "Cumulative bonus", detail: "5% per claim-free year, up to 50% max" },
      {
        attribute: "Lifestyle disease loading",
        detail: "5% loading for pre-existing hypertension, diabetes, or BMI > 32",
      },
      { attribute: "Co-pay", detail: "5% on every claim" },
      {
        attribute: "Waiting periods",
        detail: "30 days initial · 24 & 36 months specific illnesses · 36 months pre-existing diseases",
      },
      {
        attribute: "Moratorium period",
        detail: "5 years (no claim rejected for non-disclosure or misrepresentation after 5 years)",
      },
      { attribute: "Installment facility", detail: "Premium installment facility available" },
    ],
  },
  {
    slug: "top-up-mediclaim",
    name: "New India TOP-UP Mediclaim",
    officialUrl: "https://www.newindia.co.in/health-insurance/new-india-top-up-mediclaim-insurance",
    tier: "niche",
    tagline:
      "Threshold hospitalisation cover that steps in above a chosen ₹5 lakh or ₹8 lakh deductible.",
    bestFor:
      "People who already have a base policy or self-funded buffer and want higher cover at lower cost.",
    keyHighlights: [
      "Thresholds: ₹5L or ₹8L",
      "SI up to ₹22L",
      "No Base Policy Mandatory",
      "Up to 6 Members",
    ],
    keyLimitation:
      "Expenses below the selected threshold (₹5 lakh or ₹8 lakh) are not paid by this plan and must be met by another policy or out of pocket. Verify whether the threshold applies per claim or aggregate.",
    facts: [
      {
        attribute: "Threshold & sum insured options",
        detail: "₹5 lakh threshold with SI ₹5/10/15 lakh; ₹8 lakh threshold with SI ₹7/12/17/22 lakh",
      },
      {
        attribute: "Base policy requirement",
        detail: "A separate base policy is not mandatory; threshold can be met via another policy or self-funding",
      },
      { attribute: "Policy basis", detail: "Individual or Floater for up to 6 family members" },
      { attribute: "Entry age", detail: "Proposer: 18–65 years · Other members: 3 months–65 years" },
      {
        attribute: "Waiting periods",
        detail: "36 months pre-existing disease wait · 24 months specified illness wait",
      },
      {
        attribute: "Additional terms",
        detail: "Room/ICU, recovery, hospital cash, cataract, AYUSH, and ambulance limits apply per CIS",
      },
    ],
  },
  {
    slug: "sixty-plus-mediclaim",
    name: "New India Sixty Plus Mediclaim",
    officialUrl: "https://www.newindia.co.in/health-insurance/new-india-sixty-plus-mediclaim-policy",
    tier: "niche",
    tagline:
      "Dedicated senior-citizen hospitalisation plan with entry at age 60+ and attendant benefit.",
    bestFor: "Adults arranging dedicated health cover for senior parents aged 60 and above.",
    keyHighlights: [
      "Entry Age: 60+",
      "SI: ₹2L / ₹3L / ₹5L",
      "Lifelong Renewal",
      "Attendant Benefit",
    ],
    keyLimitation:
      "Entry sum insured options are capped at ₹2L, ₹3L, or ₹5L, and senior-specific underwriting, co-pays, medical screening, and disease/procedure sub-limits apply.",
    facts: [
      { attribute: "Entry age", detail: "60 years onward (no upper age cap for renewal once enrolled)" },
      { attribute: "Sum insured options", detail: "₹2 lakh, ₹3 lakh, or ₹5 lakh" },
      {
        attribute: "Attendant benefit",
        detail: "Actuals up to ₹800/day, capped at ₹5,000 / ₹7,000 / ₹10,000 per admission by SI band",
      },
      {
        attribute: "Underwriting & limits",
        detail: "Age-specific co-pay, screening requirements, and procedure caps apply per current CIS",
      },
    ],
  },
  {
    slug: "premier-mediclaim",
    name: "New India Premier Mediclaim",
    officialUrl: "https://www.newindia.co.in/health-insurance/premier-mediclaim-insurance",
    tier: "standard",
    tagline:
      "High-sum-insured family hospitalisation plan offering ₹15 lakh to ₹1 crore cover.",
    bestFor:
      "Families wanting larger hospitalisation cover (₹15L–₹1Cr) for up to six members.",
    keyHighlights: [
      "Plan A: ₹15L / ₹25L",
      "Plan B: ₹50L / ₹1Cr",
      "Up to 6 Members",
      "Critical Care Benefit",
    ],
    keyLimitation:
      "Shared floater sum insured is the combined maximum across all covered members (one large claim uses the shared pool). Check room limits, cost-sharing, and waits in the CIS.",
    facts: [
      { attribute: "Plan A sum insured", detail: "₹15 lakh or ₹25 lakh" },
      { attribute: "Plan B sum insured", detail: "₹50 lakh or ₹1 crore" },
      {
        attribute: "Family eligibility",
        detail: "Up to 6 members: proposer, spouse, dependent children, and dependent parents",
      },
      {
        attribute: "Critical Care Benefit",
        detail: "Critical Care Benefit payout does not reduce the base sum insured (other admissible claims do)",
      },
      {
        attribute: "Policy schedule & riders",
        detail: "Confirm room limits, critical-care trigger, cost sharing, waiting periods, and riders in CIS",
      },
    ],
  },
  {
    slug: "paripoorna-ayush-bima",
    name: "Paripoorna Mediclaim Ayush Bima",
    officialUrl: "https://www.newindia.co.in/health-insurance/paripoorna-ayush-bima",
    tier: "niche",
    tagline:
      "CGHS-exclusive family floater with ₹10L/₹20L cover, AYUSH inpatient cover, and co-pay options.",
    bestFor:
      "Serving or retired Central Government Health Scheme (CGHS) beneficiaries and eligible family.",
    keyHighlights: [
      "CGHS Beneficiaries Only",
      "SI: ₹10L or ₹20L",
      "Co-pay: 30% or 50%",
      "Bonus up to 100%",
    ],
    keyLimitation:
      "Exclusive to serving or retired CGHS beneficiaries and eligible family members (not open to general non-CGHS retail buyers), and includes 30% or 50% insured co-pay choices.",
    facts: [
      {
        attribute: "Eligibility",
        detail: "Exclusive to serving or retired CGHS beneficiaries and eligible family members",
      },
      { attribute: "Policy basis & SI", detail: "Floater up to 6 members · ₹10 lakh or ₹20 lakh SI" },
      { attribute: "Room & ICU limits", detail: "Room up to 1% SI/day · ICU up to 2% SI/day" },
      { attribute: "AYUSH inpatient", detail: "Covered up to 100% of sum insured" },
      { attribute: "Pre / Post-hospitalisation", detail: "30 days before / 60 days after discharge" },
      {
        attribute: "Cataract & modern treatment",
        detail: "Cataract ₹1L/eye (₹10L SI) or ₹1.5L/eye (₹20L SI); modern treatment 25% SI (optional rider to 100%)",
      },
      { attribute: "Cumulative bonus", detail: "10% per claim-free year, up to 100%" },
      { attribute: "Co-pay options", detail: "Listed choices with 30% or 50% insured share" },
    ],
  },
];
