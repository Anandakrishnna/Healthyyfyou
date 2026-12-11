import type { CategoryMeta, PolicySummary } from "@/types/aloha";

export const INSURANCE_CATEGORIES: CategoryMeta[] = [
  {
    id: "broad",
    title: "Broad Hospitalisation",
    subtitle: "Individual & Family Floater Cover",
    description:
      "Core medical plans covering hospital stays, day-care, AYUSH, and pre/post-hospitalisation—from Arogya Sanjeevani to Yuva Bharat and Sixty Plus.",
    accent: "teal",
  },
  {
    id: "topup",
    title: "Threshold & Top-Up",
    subtitle: "Extra Protection Above a Deductible",
    description:
      "High-value cover that steps in once medical bills cross your chosen threshold (₹5L–₹50L), with or without a base policy.",
    accent: "accent",
  },
  {
    id: "specific",
    title: "Specific Conditions",
    subtitle: "Cancer & Defined Tertiary Care",
    description:
      "Focused protection built around cancer treatment or nine defined serious medical conditions.",
    accent: "teal",
  },
  {
    id: "group",
    title: "Group, Bank & Schemes",
    subtitle: "Employer, Affinity & Govt Covers",
    description:
      "Policies offered through employers, bank-affinity partnerships (Canara Bank, Axis Bank), or government social schemes.",
    accent: "slate",
  },
  {
    id: "legacy",
    title: "Legacy Policies",
    subtitle: "Closed to Fresh Issuance",
    description:
      "Historical policies such as Bhavishya Arogya where existing contracts remain valid but new sales have stopped.",
    accent: "slate",
  },
  {
    id: "rider",
    title: "Optional Riders & Add-ons",
    subtitle: "Customize Eligible Base Plans",
    description:
      "Add-on covers for maternity, critical illness, modern treatments, consumables, bonus protection, and restoration.",
    accent: "accent",
  },
];

export const NEW_INDIA_POLICIES: PolicySummary[] = [
  // =========================================================================
  // 1–20: RETAIL AND INDIVIDUAL HEALTH POLICIES (from NIHP.md & prd.md)
  // =========================================================================
  {
    id: 1,
    slug: "arogya-sanjeevani",
    name: "Arogya Sanjeevani Policy",
    uin: "NIAHLIP25044V022425",
    officialUrl: "https://www.newindia.co.in/health-insurance/arogya-sanjeevani-policy",
    category: "retail",
    insuranceCategory: "broad",
    isFeatured: true,
    tagline:
      "Standardised individual or floater hospitalisation cover from ₹50,000 to ₹10 lakh.",
    bestFor: "Individuals and families looking for a straightforward base health policy.",
    keyHighlights: ["SI: ₹50K – ₹10L", "5% Co-pay", "100% AYUSH", "5-Yr Moratorium"],
    keyLimitation:
      "Mandatory 5% co-pay on every claim, daily room-rent cap (2% up to ₹5,000/day), ICU cap (5% up to ₹10,000/day), and cataract sub-limit (25% up to ₹40,000).",
    facts: [
      { attribute: "Sum insured", detail: "₹50,000 to ₹10,00,000 in ₹50,000 steps" },
      { attribute: "Policy basis", detail: "Individual or Floater" },
      {
        attribute: "Family cover",
        detail: "Spouse, dependent children, parents, and parents-in-law",
      },
      {
        attribute: "Pre-acceptance check-up",
        detail:
          "Required above age 50 or SI ≥ ₹5.5L (relaxed to age 60 if ≥3 persons covered and at least one member is under 35)",
      },
      { attribute: "Room rent", detail: "Up to 2% of SI, max ₹5,000/day" },
      { attribute: "ICU / ICCU charges", detail: "Up to 5% of SI, max ₹10,000/day" },
      { attribute: "Cataract surgery", detail: "Up to 25% of SI, max ₹40,000 per eye" },
      {
        attribute: "AYUSH inpatient",
        detail: "100% of SI (Ayurveda, Yoga & Naturopathy, Unani, Siddha, Homeopathy)",
      },
      {
        attribute: "Modern / advanced treatments",
        detail:
          "Up to 50% of SI (robotic surgery, stereotactic radiosurgery, immunotherapy, oral chemotherapy, stem cell therapy, etc.)",
      },
      { attribute: "Pre / Post-hospitalisation", detail: "30 days before / 60 days after discharge" },
      { attribute: "Cumulative bonus", detail: "5% per claim-free year, up to 50% max" },
      {
        attribute: "Lifestyle loading",
        detail: "5% loading for pre-existing hypertension, diabetes, or BMI > 32",
      },
      { attribute: "Co-pay", detail: "5% on every claim" },
      {
        attribute: "Waiting periods",
        detail: "30 days initial (accidents excepted) · 24/36 months specific · 36 months PED",
      },
      { attribute: "Moratorium period", detail: "5 years" },
    ],
  },
  {
    id: 2,
    slug: "arogya-pragati-plus",
    name: "Arogya Pragati Plus – Top Up Reinvented",
    officialUrl: "https://www.newindia.co.in/health-insurance/arogya-pragati-plus",
    category: "retail",
    insuranceCategory: "topup",
    tagline:
      "Threshold protection above ₹5–50 lakh with Gold and Platinum tiers; no base policy mandatory.",
    bestFor: "Individuals or families up to 6 members adding high-limit protection above a threshold.",
    keyHighlights: ["Threshold: ₹5L – ₹50L", "SI up to 4x Threshold", "Gold & Platinum", "Up to 6 Members"],
    keyLimitation:
      "Only pays above the selected threshold; modern treatment, cataract, ambulance, and optional benefits have plan-wording limits. Confirm how threshold applies across multiple claims.",
    facts: [
      { attribute: "Threshold & SI", detail: "Thresholds ₹5–50 lakh; SI up to 4x threshold" },
      { attribute: "Base policy", detail: "Not mandatory; threshold met via other insurance or self-funding" },
      { attribute: "Family cover", detail: "Individual or floater for up to 6 family members" },
      {
        attribute: "Platinum highlights",
        detail: "Single AC room, actual ICU, 60/90-day pre/post-hospitalisation, air ambulance",
      },
      {
        attribute: "Gold highlights",
        detail: "Room/ICU caps and 30/60-day pre/post-hospitalisation",
      },
      { attribute: "Other benefits", detail: "Both list AYUSH; critical-care/PA options limited by wording" },
    ],
  },
  {
    id: 3,
    slug: "atmanirbhar-health-policy",
    name: "Atmanirbhar Health Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/atmanirbhar-health-policy",
    category: "retail",
    insuranceCategory: "broad",
    tagline:
      "Dedicated individual cover (₹4L or ₹5L) for persons with disabilities, mental illness, and HIV/AIDS.",
    bestFor: "Persons with specified disabilities, mental illness, or persons living with HIV/AIDS.",
    keyHighlights: ["SI: ₹4L or ₹5L", "Adults 18–65", "20% Co-pay (Waivable)", "AYUSH up to SI"],
    keyLimitation:
      "Individual basis only; room capped at 1% SI/day, ICU at 2%/day, modern treatments at 50% SI, and a 20% co-pay applies unless the paid waiver is chosen.",
    facts: [
      { attribute: "Sum insured & basis", detail: "₹4 lakh or ₹5 lakh · Individual basis only" },
      { attribute: "Entry age", detail: "Adults 18–65 years · Children newborn–17 years" },
      { attribute: "Room & ICU limits", detail: "Room 1% SI/day · ICU/ICCU 2% SI/day" },
      { attribute: "Sub-limits", detail: "Modern treatments 50% SI · AYUSH up to SI · Cataract ₹40,000/eye/year · Ambulance ₹2,000/admission" },
      { attribute: "Pre / Post-hospitalisation", detail: "30 days pre / 60 days post" },
      { attribute: "Waiting periods & co-pay", detail: "30-day initial · 24-mo specific · 36-mo PED (distinct disability/HIV terms); 20% co-pay unless paid waiver selected" },
    ],
  },
  {
    id: 4,
    slug: "bhavishya-arogya-policy",
    name: "Bhavishya Arogya Policy (Legacy)",
    officialUrl:
      "https://www.newindia.co.in/cms/4a1b91f3-49d1-44d7-92d5-4b4b7573b25f/FAQ%20on%20Bhavishya%20Arogya%20Policy%20%282%29.pdf?guest=true",
    pdfUrl:
      "https://www.newindia.co.in/cms/4a1b91f3-49d1-44d7-92d5-4b4b7573b25f/FAQ%20on%20Bhavishya%20Arogya%20Policy%20%282%29.pdf?guest=true",
    pdfLabel: "NIA FAQ PDF",
    category: "retail",
    insuranceCategory: "legacy",
    tagline: "Legacy policy closed to new issuance in 2003; existing contracts remain valid.",
    bestFor: "Existing long-term Bhavishya Arogya policyholders checking legacy terms.",
    keyHighlights: ["Legacy Only", "Stopped in 2003", "Reimbursement Only", "No Cashless"],
    keyLimitation:
      "Closed to new purchases since 2003. Claims are reimbursement through the issuing office with no cashless facility; contract schedules control.",
    facts: [
      { attribute: "Availability", detail: "New issuance stopped in 2003; existing contracts stay valid for their scheduled term" },
      { attribute: "Claim mode", detail: "Reimbursement through issuing office; no cashless facility" },
      { attribute: "Limits", detail: "Lifetime and per-illness SI are contract-specific per original schedule" },
    ],
  },
  {
    id: 5,
    slug: "jan-arogya-bima-policy",
    name: "Jan Arogya Bima Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/jan-arogya-bima-policy",
    category: "retail",
    insuranceCategory: "broad",
    tagline: "Low-sum-insured (₹5,000 per person) basic cover for lower-income households.",
    bestFor: "Lower-income individuals/families needing entry-level ₹5,000 micro-cover.",
    keyHighlights: ["SI: ₹5,000 / Person", "Ages 5–70", "No Bonus", "AYUSH Covered"],
    keyLimitation:
      "Very low ₹5,000 sum insured per insured person, with no cumulative bonus or health check-up benefit.",
    facts: [
      { attribute: "Sum insured", detail: "₹5,000 per insured person" },
      { attribute: "Age limits", detail: "5–70 years (children 3 months–5 years if a parent is insured)" },
      { attribute: "Coverage", detail: "Eligible hospitalisation, 30/60-day pre/post, AYUSH, and certain modern treatments per CIS" },
      { attribute: "Exclusions & waits", detail: "30-day initial illness wait; excludes certain pregnancy-related treatment; no bonus or health check-up" },
    ],
  },
  {
    id: 6,
    slug: "janata-mediclaim-policy",
    name: "Janata Mediclaim Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/janata-mediclaim-policy",
    category: "retail",
    insuranceCategory: "broad",
    tagline: "Budget individual/family cover with low sum insured and fixed rupee sub-limits.",
    bestFor: "Budget-focused households seeking low-cost basic hospitalisation support.",
    keyHighlights: ["Ward Cap: ₹450/day", "Fixed Rupee Caps", "AYUSH up to SI", "Ambulance ≤ ₹1,000"],
    keyLimitation:
      "General room/ward is capped at ₹450/day alongside fixed rupee caps on surgery, ICU, and fees—so payable amounts can be well below actual hospital bills.",
    facts: [
      { attribute: "Room / ward cap", detail: "₹450/day general room/ward cap; fixed caps on surgery, ICU, and fees" },
      { attribute: "Pre / Post-hospitalisation", detail: "30 days pre / 60 days post (capped relative to bill)" },
      { attribute: "Other benefits", detail: "AYUSH up to SI, eligible donor expenses, ambulance up to actuals or ₹1,000 (lower)" },
      { attribute: "Family & renewal", detail: "Children under 5 require an insured parent; renewal beyond 60 for uninterrupted cover" },
    ],
  },
  {
    id: 7,
    slug: "asha-kiran-insurance",
    name: "New India Asha Kiran Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/asha-kiran-insurance",
    category: "retail",
    insuranceCategory: "broad",
    tagline:
      "Tailored for parents with only girl children (up to 2 dependent daughters), with 50% daughter discount.",
    bestFor: "Parents with one or two dependent daughters and no male children.",
    keyHighlights: ["SI: ₹2L – ₹15L", "50% Daughter Discount", "Zone Pricing", "Room 1% / ICU 2%"],
    keyLimitation:
      "Restricted to parents with only girl children (max 2 daughters); higher-zone treatment may reduce payout to 80%, and 36-mo PED / 24-mo specified waits apply.",
    facts: [
      { attribute: "Eligibility", detail: "Parents with only girl children (max 2 dependent daughters); migration offered if a boy is born or daughter becomes independent" },
      { attribute: "Sum insured", detail: "₹2 / 3 / 5 / 8 / 10 / 12 / 15 lakh" },
      { attribute: "Key benefits", detail: "50% premium discount for girl children, 10% SI critical-care, PA cover up to SI, hospital cash, ambulance, AYUSH up to SI" },
      { attribute: "Caps & zone rule", detail: "Room 1% SI/day, ICU 2% SI/day, cataract 10% SI or ₹50,000/eye (lower); higher-zone treatment may pay 80%" },
      { attribute: "Waiting periods", detail: "36 months PED · 24 months specified ailments" },
    ],
  },
  {
    id: 8,
    slug: "new-india-cancer-guard",
    name: "New India Cancer Guard Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/new-india-cancer-guard-policy",
    category: "retail",
    insuranceCategory: "specific",
    tagline:
      "Cancer-specific hospitalisation cover with an extra 50% Stage IV metastatic critical-care benefit.",
    bestFor: "Individuals seeking dedicated financial protection specifically for cancer treatment.",
    keyHighlights: ["SI: ₹5L – ₹50L", "Entry: 3m – 65 yrs", "Stage IV +50% SI", "Age-Banded SI"],
    keyLimitation:
      "Covers cancer only (not general illnesses), is not an unrestricted lump sum on any diagnosis, and max SI shrinks with age at first purchase (capped at ₹5L for age 61–65).",
    facts: [
      { attribute: "Entry age & SI bands", detail: "Age 3 months–65 · ≤50: ₹5–50L · 51–55: up to ₹15L · 56–60: up to ₹10L · 61–65: ₹5L" },
      { attribute: "Core benefit", detail: "Eligible cancer hospitalisation expenses" },
      { attribute: "Critical-care add-on", detail: "Additional 50% of SI if first diagnosed during policy period with advanced metastatic (Stage IV) cancer" },
      { attribute: "Conditions", detail: "Check definitions, waits, sub-limits, and SI reduction rules in policy wording" },
    ],
  },
  {
    id: 9,
    slug: "new-india-mediclaim-policy",
    name: "New India Mediclaim Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/health-insurance-policy",
    category: "retail",
    insuranceCategory: "broad",
    isFeatured: true,
    tagline:
      "Broad individual hospitalisation cover across Basic (₹2L–₹15L) and UPLIFT high-SI tiers.",
    bestFor: "Adults (18–65) wanting comprehensive individual cover with rider flexibility.",
    keyHighlights: ["Basic: ₹2L – ₹15L", "UPLIFT High-SI", "Lifelong Renewal", "30/60 Pre/Post"],
    keyLimitation:
      "Basic tier includes room/ICU and cataract sub-limits; UPLIFT terms and rider eligibility differ and should be confirmed in the live prospectus.",
    facts: [
      { attribute: "Eligibility", detail: "Adults 18–65 · dependent children 3 months–25 years · lifelong renewal if timely" },
      { attribute: "Sum insured", detail: "Basic SI ₹2/3/5/8/10/12/15 lakh; UPLIFT high-SI cover also offered" },
      { attribute: "Core benefits", detail: "Hospitalisation/day-care, 30/60-day pre/post, AYUSH, ambulance, health check-up, hospital cash, cumulative bonus, reinstatement" },
      { attribute: "Tier differences", detail: "Basic carries room/ICU & cataract caps; UPLIFT unlocks additional riders" },
    ],
  },
  {
    id: 10,
    slug: "new-india-floater-mediclaim",
    name: "New India Floater Mediclaim Policy",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/new-india-assurance-floater-mediclaim-policy",
    pdfUrl:
      "https://www.newindia.co.in/assets/docs/know-more/health/floater-mediclaim-policy/Prospectus%20New%20India%20Floater%20Mediclaim%20Updated%20on%2026%20oct%202026.pdf",
    pdfLabel: "Current Prospectus PDF",
    category: "retail",
    insuranceCategory: "broad",
    tagline:
      "Shared family floater for 2–6 members from Basic ₹2–15 lakh up to UPLIFT ₹25 lakh–₹5 crore.",
    bestFor: "Families wanting one shared pool of cover up to ₹5 crore across 2–6 members.",
    keyHighlights: ["Basic: ₹2L – ₹15L", "UPLIFT: ₹25L – ₹5Cr", "2–6 Members", "Shared Floater"],
    keyLimitation:
      "Because all covered members share one sum insured, one major hospitalisation can exhaust the shared pool for everyone else in that policy year.",
    facts: [
      { attribute: "Members covered", detail: "2–6 members (proposer, spouse, dependent children, eligible parents/siblings/ward)" },
      { attribute: "Sum insured", detail: "Basic ₹2–15 lakh · UPLIFT ₹25 lakh–₹5 crore" },
      { attribute: "Benefits", detail: "Hospitalisation, day-care, pre/post-hospitalisation, and AYUSH (limits vary by tier)" },
    ],
  },
  {
    id: 11,
    slug: "new-india-flexi-floater",
    name: "New India Flexi Floater Mediclaim Policy",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/new-india-assurance-flexi-floater-mediclaim-policy",
    category: "retail",
    insuranceCategory: "broad",
    tagline:
      "Distinct floater option covering hospitalisation, dialysis, and chemotherapy with 1%/2% room/ICU caps.",
    bestFor: "Prospective buyers confirming schedule-level group or retail floater terms.",
    keyHighlights: ["Room: 1% SI/day", "ICU: 2% SI/day", "Dialysis & Chemo", "Confirm Schedule"],
    keyLimitation:
      "Public summary has limited detail; confirm retail vs. group eligibility, SI options, co-pay, and waiting periods directly in the policy schedule.",
    facts: [
      { attribute: "Room & ICU limits", detail: "Room/boarding/nursing up to 1% SI/day · ICU/ICCU up to 2% SI/day" },
      { attribute: "Covered expenses", detail: "Hospitalisation, professional fees, medicines, diagnostics, dialysis, and chemotherapy" },
      { attribute: "Verification note", detail: "Confirm eligibility, SI, co-pay, and waits in policy schedule" },
    ],
  },
  {
    id: 12,
    slug: "premier-mediclaim",
    name: "New India Premier Mediclaim Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/premier-mediclaim-insurance",
    category: "retail",
    insuranceCategory: "broad",
    isFeatured: true,
    tagline:
      "Higher-SI family hospitalisation plan (Plan A: ₹15/25L · Plan B: ₹50L/₹1Cr) for up to 6 members.",
    bestFor: "Families wanting ₹15 lakh to ₹1 crore hospitalisation cover across up to six members.",
    keyHighlights: ["Plan A: ₹15L / ₹25L", "Plan B: ₹50L / ₹1Cr", "Up to 6 Members", "Critical Care Benefit"],
    keyLimitation:
      "Shared SI is the maximum across all members; Critical Care Benefit doesn't reduce SI, but all other admissible claims do. Confirm room caps, waits, and cost-sharing in CIS.",
    facts: [
      { attribute: "Sum insured plans", detail: "Plan A: ₹15 lakh / ₹25 lakh · Plan B: ₹50 lakh / ₹1 crore" },
      { attribute: "Family cover", detail: "Up to 6 members: proposer, spouse, dependent children, and dependent parents" },
      { attribute: "Critical Care Benefit", detail: "Does not reduce base SI; other admissible claims reduce the shared pool" },
      { attribute: "CIS checks", detail: "Verify room limits, critical-care trigger, cost sharing, waits, and riders in CIS" },
    ],
  },
  {
    id: 13,
    slug: "sixty-plus-mediclaim",
    name: "New India Sixty Plus Mediclaim Policy",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/new-india-sixty-plus-mediclaim-policy",
    category: "retail",
    insuranceCategory: "broad",
    isFeatured: true,
    tagline:
      "Senior-focused policy for entry age 60+ with ₹2/3/5 lakh SI and attendant benefit up to ₹800/day.",
    bestFor: "Senior citizens aged 60+ seeking dedicated cover with no upper renewal age cap.",
    keyHighlights: ["Entry Age: 60+", "SI: ₹2L / ₹3L / ₹5L", "Attendant ≤ ₹800/day", "Lifelong Renewal"],
    keyLimitation:
      "SI options are ₹2L, ₹3L, or ₹5L; senior-specific underwriting, co-pays, medical screening, and disease/procedure caps apply per current wording.",
    facts: [
      { attribute: "Entry age", detail: "60 years onward (no upper age cap for renewal once enrolled)" },
      { attribute: "Sum insured", detail: "₹2 lakh, ₹3 lakh, or ₹5 lakh" },
      {
        attribute: "Attendant benefit",
        detail: "Actuals up to ₹800/day; per-admission cap ₹5,000 / ₹7,000 / ₹10,000 by SI band",
      },
      { attribute: "Underwriting", detail: "Check age-specific co-pay, screening, and procedure caps in current wording" },
    ],
  },
  {
    id: 14,
    slug: "top-up-mediclaim",
    name: "New India TOP-UP Mediclaim Policy",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/new-india-top-up-mediclaim-insurance",
    category: "retail",
    insuranceCategory: "topup",
    isFeatured: true,
    tagline:
      "Threshold cover above ₹5L or ₹8L deductible (SI ₹5L–₹22L); base policy not mandatory.",
    bestFor: "People with an existing policy or self-funded buffer raising total cover economically.",
    keyHighlights: ["Threshold: ₹5L / ₹8L", "SI: ₹5L – ₹22L", "Up to 6 Members", "36m PED Wait"],
    keyLimitation:
      "Bills below the ₹5L or ₹8L threshold aren't paid by this plan. Confirm whether the threshold applies per claim or in aggregate across multiple claims.",
    facts: [
      { attribute: "Threshold & SI", detail: "₹5L threshold with SI ₹5/10/15L · ₹8L threshold with SI ₹7/12/17/22L" },
      { attribute: "Base policy", detail: "Not required; threshold may be met via another policy or self-funding" },
      { attribute: "Members & age", detail: "Individual/floater up to 6 · Proposer 18–65 · Others 3 months–65" },
      { attribute: "Limits & waits", detail: "Room/ICU, recovery, hospital cash, cataract, AYUSH & ambulance limits apply; 36-mo PED wait, 24-mo specified wait" },
    ],
  },
  {
    id: 15,
    slug: "flexi-group-mediclaim",
    name: "New India Flexi Group Mediclaim Policy",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/new-india-assurance-flexi-group-mediclaim-policy",
    category: "group",
    insuranceCategory: "group",
    tagline:
      "Group-oriented arrangement (1% room / 2% ICU) also associated with bank-affinity schemes.",
    bestFor: "Members checking eligibility under an employer or bank-group certificate.",
    keyHighlights: ["Group Arrangement", "Room: 1% SI/day", "ICU: 2% SI/day", "Master Contract"],
    keyLimitation:
      "Not generally open as an individual retail plan—eligibility and benefits depend on the group contract and member certificate.",
    facts: [
      { attribute: "Distribution", detail: "Group arrangement (not generally open retail); NIA page also shows Canara Bank customized heading" },
      { attribute: "Room & ICU caps", detail: "Room/boarding/nursing up to 1% SI/day · ICU/ICCU up to 2% SI/day" },
      { attribute: "Governance", detail: "Benefits governed by group contract and member certificate" },
    ],
  },
  {
    id: 16,
    slug: "young-india-digi-health",
    name: "Young India Digi Health Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/young-india-digi-health-policy",
    category: "retail",
    insuranceCategory: "broad",
    tagline:
      "For adults 18–45 (SI ₹4/8/12L) with single AC room, no pre-acceptance check-up, and shorter waits.",
    bestFor: "Younger adults (18–45) and young families looking for single AC room & 24-mo PED wait.",
    keyHighlights: ["Ages 18–45", "SI: ₹4L / ₹8L / ₹12L", "Single AC Room", "No Pre-Checkup"],
    keyLimitation:
      "Entry age capped at 45 for adults; Zone II policyholders treated in Zone I face a 10% co-pay (accidents excepted).",
    facts: [
      { attribute: "Age & SI", detail: "Adults 18–45 · children 91 days–25 years · SI ₹4/8/12 lakh (individual or floater)" },
      { attribute: "Key highlights", detail: "No pre-acceptance medical check-up, lifelong renewal, single AC room, newborn cover, shared-accommodation cash, AYUSH up to SI" },
      { attribute: "Waiting periods", detail: "24 months PED wait · 12 months specific illness wait" },
      { attribute: "Zone co-pay", detail: "Zone II treatment in Zone I attracts 10% co-pay (accident exception); Zone I selection has no zone co-pay" },
    ],
  },
  {
    id: 17,
    slug: "yuva-bharat-health-policy",
    name: "Yuva Bharat Health Policy",
    officialUrl: "https://www.newindia.co.in/health-insurance/new-india-yuva-bharat-health-policy",
    category: "retail",
    insuranceCategory: "broad",
    isFeatured: true,
    tagline:
      "Three-tier plan (Base, Gold, Platinum) for adults 18–45 with SI from ₹5 lakh to ₹1 crore.",
    bestFor: "Young adults & couples (18–45) wanting maternity/newborn/Auto Top-Up options.",
    keyHighlights: ["SI: ₹5L – ₹1Cr", "Base / Gold / Platinum", "60/90 Pre/Post", "24m PED Wait"],
    keyLimitation:
      "Adult entry capped at age 45; zone-based premiums apply and high-value benefits (PA/Auto Top-Up/maternity) depend on choosing Gold or Platinum tiers.",
    facts: [
      { attribute: "Age & SI", detail: "Adults 18–45 · children 91 days–25 yrs · SI ₹5/10/15/25/50/75L and ₹1Cr (₹75L/₹1Cr from 1 Apr 2025)" },
      { attribute: "Base tier", detail: "Hospital cash, health check-up, newborn cover, second opinion, reinstatement, hazardous-sports cover" },
      { attribute: "Gold & Platinum", detail: "Gold adds PA, critical illness, air ambulance, Auto Top-Up; Platinum adds infertility, maternity, vaccination, premature-birth, Birth Right" },
      { attribute: "Common terms", detail: "60/90-day pre/post, 24-mo PED wait, 12-mo specific wait, AYUSH up to SI, modern treatment, zone premiums" },
    ],
  },
  {
    id: 18,
    slug: "universal-health-insurance-apl",
    name: "Universal Health Insurance Scheme (APL)",
    officialUrl: "https://www.newindia.co.in/health-insurance/universal-health-insurance",
    category: "retail",
    insuranceCategory: "broad",
    tagline:
      "Low-limit scheme cover up to ₹30,000 per person/family (₹15,000 per illness) plus accidental death.",
    bestFor: "Eligible APL households checking low-limit government-linked scheme benefits.",
    keyHighlights: ["Max SI: ₹30,000", "₹15K / Illness", "Room: 0.5% SI/day", "PA ₹25,000"],
    keyLimitation:
      "Very low overall limit (₹30,000 max, ₹15,000 per illness) with 0.5% room and 1% ICU caps; eligibility and schedule govern.",
    facts: [
      { attribute: "Overall & illness caps", detail: "Max ₹30,000 per person/family as scheduled · ₹15,000 per any one illness" },
      { attribute: "Sub-limits", detail: "Room/boarding 0.5% SI/day · ICU 1%/day · fees & treatment costs 15% SI per illness/injury" },
      { attribute: "Additional benefits", detail: "₹25,000 accidental death (earning head) · ₹50/day disability compensation up to 15 days/yr (after 3-day excess)" },
    ],
  },
  {
    id: 19,
    slug: "paripoorna-ayush-bima",
    name: "Paripoorna Mediclaim Ayush Bima",
    officialUrl: "https://www.newindia.co.in/health-insurance/paripoorna-ayush-bima",
    category: "retail",
    insuranceCategory: "broad",
    isFeatured: true,
    tagline:
      "CGHS-exclusive family floater (₹10L/₹20L) with 100% AYUSH cover, 10%/yr bonus, and 30%/50% co-pay.",
    bestFor: "Serving or retired CGHS beneficiaries and their eligible family members.",
    keyHighlights: ["CGHS Exclusive", "SI: ₹10L or ₹20L", "Co-pay: 30% or 50%", "Bonus up to 100%"],
    keyLimitation:
      "Exclusive to serving/retired CGHS beneficiaries and eligible family (not general retail), and carries 30% or 50% insured co-pay choices.",
    facts: [
      { attribute: "Eligibility", detail: "Exclusive to serving/retired CGHS beneficiaries and eligible family; confirm CGHS coordination" },
      { attribute: "Basis & SI", detail: "Floater up to 6 members · ₹10 lakh or ₹20 lakh SI" },
      { attribute: "Room & ICU", detail: "Room 1% SI/day · ICU 2% SI/day · 30/60-day pre/post · ambulance 0.5% SI/event" },
      { attribute: "AYUSH & modern", detail: "AYUSH inpatient up to SI · inbuilt modern treatment 25% SI (optional rider to 100%) · cataract ₹1L/eye (₹10L SI) or ₹1.5L/eye (₹20L SI)" },
      { attribute: "Bonus & co-pay", detail: "10% bonus per claim-free year to 100%; co-pay choices 30% or 50% insured share" },
    ],
  },
  {
    id: 20,
    slug: "tertiary-care-insurance",
    name: "Tertiary Care Insurance (Individual)",
    officialUrl: "https://www.newindia.co.in/health-insurance/tertiary-care-insurance-individual",
    category: "retail",
    insuranceCategory: "specific",
    tagline:
      "Restricted individual cover for 9 defined serious conditions including heart surgery, stroke, and malignancy.",
    bestFor: "Individuals specifically insuring against 9 listed major tertiary-care conditions.",
    keyHighlights: ["9 Serious Conditions", "Inpatient & Domiciliary", "Individual Annual SI", "Not General Health"],
    keyLimitation:
      "Restricted solely to 9 defined serious conditions—does not cover routine illnesses or general hospitalisation.",
    facts: [
      {
        attribute: "9 covered conditions",
        detail:
          "Renal failure/transplant/dialysis, stroke, open/closed heart surgery (incl. CABG), confirmed malignancy, viral encephalitis, neurosurgery, total joint replacement, specified Hepatitis B/C cirrhosis, defined grievous injury",
      },
      { attribute: "Covered costs", detail: "Eligible inpatient or domiciliary room, nursing, professional fees, medicines, diagnostics, pre/post within annual SI" },
    ],
  },

  // =========================================================================
  // 21–27: GROUP, BANK AND GOVERNMENT-SCHEME PRODUCTS (from NIHP.md)
  // =========================================================================
  {
    id: 21,
    slug: "cancer-mediclaim-group",
    name: "Cancer Mediclaim Expenses – Group",
    officialUrl: "https://www.newindia.co.in/health-insurance/cancer-mediclaim",
    category: "group",
    insuranceCategory: "group",
    tagline:
      "Group cancer cover historically linked with Indian Cancer Society membership.",
    bestFor: "Eligible group members verifying coverage under a master group cancer schedule.",
    keyHighlights: ["Group Cancer Cover", "30-Day Initial Exclusion", "5%/yr Bonus to 50%", "Membership Tied"],
    keyLimitation:
      "Group eligibility applies; after a first cancer claim by one spouse, cover lapses for the other adult (who may take separate cover with continuity benefit).",
    facts: [
      { attribute: "Eligibility", detail: "Historically associated with Indian Cancer Society membership; confirm current group schedule" },
      { attribute: "Initial exclusion", detail: "30-day initial exclusion if insured or spouse contracts cancer during first policy (not renewal)" },
      { attribute: "Bonus & children", detail: "5% bonus per claim-free year up to 50%; dependent children may be added by endorsement" },
    ],
  },
  {
    id: 22,
    slug: "canara-bank-customized-health",
    name: "Customized Health Product for Canara Bank Customers",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/new-india-assurance-flexi-group-mediclaim-policy",
    category: "group",
    insuranceCategory: "group",
    tagline: "Bank-affinity group mediclaim product for eligible Canara Bank customers.",
    bestFor: "Canara Bank account/card holders checking active enrollment terms.",
    keyHighlights: ["Canara Bank Affinity", "Room: 1% SI/day", "ICU: 2% SI/day", "Master Policy Controls"],
    keyLimitation:
      "Public page listing does not confirm current retail enrollment or full benefits; Canara Bank group master policy and member certificate govern.",
    facts: [
      { attribute: "Eligibility", detail: "Bank-affinity group product for Canara Bank customers" },
      { attribute: "Public summary limits", detail: "Room up to 1% SI/day · ICU up to 2% SI/day + eligible hospital costs" },
      { attribute: "Governance", detail: "Master policy and member certificate govern all terms" },
    ],
  },
  {
    id: 23,
    slug: "group-mediclaim-workers",
    name: "Group Mediclaim Policy for Workers",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/group-mediclaim-policy-for-workers",
    category: "group",
    insuranceCategory: "group",
    tagline:
      "Employer/group hospitalisation cover for workers and eligible family with 30/60 pre/post and AYUSH.",
    bestFor: "Employees/workers covered under an employer-sponsored group schedule.",
    keyHighlights: ["Employer Group", "30/60 Pre/Post", "AYUSH up to SI", "48m PED Wait"],
    keyLimitation:
      "Not an individual retail policy; employer schedule sets SI, room caps, and co-pay, and published wording notes a 48-month PED wait (subject to continuity credit).",
    facts: [
      { attribute: "Coverage", detail: "Hospitalisation, professional/treatment costs, 30-day pre, 60-day post, AYUSH up to SI" },
      { attribute: "Waiting periods", detail: "Published wording lists 48-month PED wait (subject to prior continuity credit) plus waits for diabetes, hypertension, cardiac conditions" },
      { attribute: "Customization", detail: "Employer schedule/certificate determines SI, eligibility, room limits, and co-pay" },
    ],
  },
  {
    id: 24,
    slug: "good-health-mediclaim",
    name: "Good Health Mediclaim Insurance",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/good-health-mediclaim-insurance",
    category: "group",
    insuranceCategory: "group",
    tagline:
      "Target-group cover for Axis Bank credit-card members with room/ICU bonus-linked caps.",
    bestFor: "Eligible Axis Bank credit-card holders reviewing group cover terms.",
    keyHighlights: ["Axis Bank Cardholders", "Adults 18–65", "30/60 Pre/Post", "Optional Riders"],
    keyLimitation:
      "Restricted to the target cardmember group; enrollment and exact limits are controlled by group terms and the certificate.",
    facts: [
      { attribute: "Target group & age", detail: "Axis Bank credit-card members · adults 18–65 · children 3m–18 yrs if parent covered" },
      { attribute: "Room & ICU", detail: "Room up to 1% SI + bonus/day · ICU up to 2% SI + bonus/day · 30/60-day pre/post" },
      { attribute: "Optional add-ons", detail: "Hospital cash, maternity, modern treatment, consumables; 30-day initial wait" },
    ],
  },
  {
    id: 25,
    slug: "rashtriya-swasthya-bima-yojana",
    name: "Rashtriya Swasthya Bima Yojana (RSBY)",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/rashtriya-swasthya-bima-yojana",
    category: "group",
    insuranceCategory: "group",
    tagline: "Government social-protection cashless scheme governed by state/scheme rules.",
    bestFor: "Beneficiaries verifying historical or state-administered RSBY scheme status.",
    keyHighlights: ["Govt Scheme", "Cashless Listed", "State Rules Apply", "Branch Inquiry"],
    keyLimitation:
      "Current public page has no benefit table and directs customers to a branch; eligibility depends on state/scheme rules and does not imply fresh retail enrollment.",
    facts: [
      { attribute: "Scheme status", detail: "Government social-protection scheme listed as cashless" },
      { attribute: "Public info", detail: "Public page lacks a benefit table and directs inquiries to an NIA branch" },
    ],
  },
  {
    id: 26,
    slug: "standard-group-janata-mediclaim",
    name: "Standard Group Janata Mediclaim",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/standard-group-janata-mediclaim",
    category: "group",
    insuranceCategory: "group",
    tagline: "Group version of Janata Mediclaim with ₹450/day general ward cap and fixed procedure caps.",
    bestFor: "Members of groups insured under a Standard Group Janata master schedule.",
    keyHighlights: ["Group Scheme", "Ward Cap: ₹450/day", "Fixed Fee Caps", "Master Schedule"],
    keyLimitation:
      "Low fixed caps (₹450/day ward/day-care and fixed procedure/fee limits) and group-only eligibility.",
    facts: [
      { attribute: "Limits", detail: "₹450/day general ward/day-care cap with fixed procedure and fee limits" },
      { attribute: "Eligibility", detail: "SI and family terms depend on group schedule; not automatically retail" },
    ],
  },
  {
    id: 27,
    slug: "standard-group-mediclaim-2007",
    name: "Standard Group Mediclaim Policy 2007",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/standard-group-mediclaim-policy",
    category: "group",
    insuranceCategory: "group",
    tagline:
      "Employer/association group hospitalisation cover with 1% room, 2% ICU, dialysis, and cancer therapy.",
    bestFor: "Employees or members enrolled under a Standard Group Mediclaim master policy.",
    keyHighlights: ["Group Policy", "Room: 1% SI/day", "ICU: 2% SI/day", "Dialysis & Chemo"],
    keyLimitation:
      "Available only through an eligible group master schedule and endorsements; individual retail enrollment does not apply.",
    facts: [
      { attribute: "Room & ICU", detail: "Room/boarding/nursing up to 1% SI/day · ICU/ICCU up to 2% SI/day" },
      { attribute: "Covered care", detail: "Professional fees, medicines, diagnostics, dialysis, chemotherapy, and radiotherapy" },
      { attribute: "Governance", detail: "Group eligibility and limits controlled by master schedule and endorsements" },
    ],
  },

  // =========================================================================
  // 28–38: OPTIONAL RIDERS AND ADD-ONS (from NIHP.md)
  // =========================================================================
  {
    id: 28,
    slug: "modern-treatment-rider",
    name: "New India Modern Treatment Rider",
    officialUrl: "https://www.newindia.co.in/health-insurance/new-india-modern-treatment-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Expands cover for listed modern procedures above base policy limits (15% of base premium).",
    bestFor: "Policyholders wanting higher ceilings on modern procedures like robotic surgery or immunotherapy.",
    keyHighlights: ["Optional Rider", "15% Base Premium", "10% Rider Deductible", "Not Standalone"],
    keyLimitation:
      "10% deductible applies above base sub-limits; surgical procedures generally payable once per period and no pre/post cover for oral chemotherapy.",
    facts: [
      { attribute: "Type & timing", detail: "Optional add-on selected at inception or renewal; not standalone" },
      { attribute: "Listed premium", detail: "15% of base premium" },
      { attribute: "Conditions", detail: "10% deductible above base sub-limits; oral chemo, intravitreal injections, and injectable immunotherapy have special payout terms" },
    ],
  },
  {
    id: 29,
    slug: "critical-illness-rider",
    name: "Critical Illness Rider",
    officialUrl: "https://www.newindia.co.in/health-insurance/critical-illness-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Lump-sum payout of 25% of base SI on diagnosis of any of 25 defined critical illnesses.",
    bestFor: "Eligible base policyholders (age 18–55, SI ≥ ₹5L) wanting a lump-sum critical illness cushion.",
    keyHighlights: ["25 Illnesses", "25% Base SI Payout", "Min Base SI: ₹5L", "Entry: 18–55"],
    keyLimitation:
      "Not standalone, requires minimum ₹5L base SI and entry age 18–55, and rider cover ends after one qualifying payout.",
    facts: [
      { attribute: "Benefit", detail: "Lump sum of 25% of base SI across 25 defined illnesses; cover ends after one payout" },
      { attribute: "Eligibility", detail: "Min base SI ₹5 lakh · entry age 18–55" },
      { attribute: "Compatible bases", detail: "Mediclaim/Floater, Young India Digi, Yuva Bharat, Arogya Sanjeevani, Asha Kiran, Premier, Arogya Pragati Plus Gold, Atmanirbhar, Top-Up" },
    ],
  },
  {
    id: 30,
    slug: "maternity-rider",
    name: "Maternity Rider",
    officialUrl: "https://www.newindia.co.in/health-insurance/maternity-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Adds childbirth (normal/C-section) and lawful MTP expenses for the first two living children.",
    bestFor: "Families planning childbirth on Mediclaim/Floater, Young India Digi, Arogya Sanjeevani, or Asha Kiran.",
    keyHighlights: ["Wait: 36m or 12m", "First 2 Children", "Up to ₹2L/₹3L (SI ₹25L+)", "Not Standalone"],
    keyLimitation:
      "Carries a 36-month wait for SI up to ₹15L (12 months for ₹25L+), capped at 10% of 3-yr avg SI at lower SI bands, and applies to first two living children only.",
    facts: [
      { attribute: "Waiting period", detail: "36 months for SI up to ₹15 lakh · 12 months for SI ₹25 lakh+" },
      { attribute: "Payout limits", detail: "Lower SI: up to 10% of avg SI over prior 3 years/event · Higher SI: fixed ₹2L/₹3L limits by SI" },
      { attribute: "Compatible bases", detail: "Mediclaim/Floater, Young India Digi, Arogya Sanjeevani, Asha Kiran" },
    ],
  },
  {
    id: 31,
    slug: "no-proportionate-deduction-rider",
    name: "No Proportionate Deduction Rider",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/no-proportionate-deduction-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Removes proportionate deduction on associated hospital bills when choosing a higher room category.",
    bestFor: "Base policyholders (SI ≥ ₹2L) wanting protection against room-category proportionate cuts.",
    keyHighlights: ["Min SI: ₹2L", "Prevents Bill Cuts", "Room Diff Still Payable", "Optional Rider"],
    keyLimitation:
      "Prevents proportionate reduction on associated fees/procedures, but does not pay the extra room rent itself above your policy's room cap.",
    facts: [
      { attribute: "What it does", detail: "Removes proportionate deduction on associated eligible costs when taking a room above base room category" },
      { attribute: "Eligibility", detail: "Min SI ₹2 lakh · Mediclaim, Floater, Young India Digi, Arogya Sanjeevani, Asha Kiran, Atmanirbhar" },
    ],
  },
  {
    id: 32,
    slug: "non-medical-expenses-rider",
    name: "Non-Medical Expenses Rider",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/non-medical-expenses-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Covers specified otherwise-excluded hospital consumables up to stated policy limits.",
    bestFor: "Policyholders (SI ≥ ₹5L) wanting to reduce out-of-pocket consumable bills.",
    keyHighlights: ["Min SI: ₹5L", "Covers Listed Consumables", "Broad Compatibility", "Annexed List Applies"],
    keyLimitation:
      "Covers only the specified consumables listed in the policy annexure to stated limits—not every non-medical item on a hospital bill.",
    facts: [
      { attribute: "Minimum SI", detail: "₹5 lakh" },
      { attribute: "Compatible bases", detail: "Mediclaim/Floater, Young India Digi, Yuva Bharat, Arogya Sanjeevani, Asha Kiran, Premier, Arogya Pragati Plus Gold, Atmanirbhar, Cancer Guard, Sixty Plus, Top-Up" },
    ],
  },
  {
    id: 33,
    slug: "pre-post-hospitalisation-rider",
    name: "PRE and POST Hospitalisation Rider",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/pre-post-hospitalisation-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Extends pre/post-hospitalisation coverage window to 90 days before and 180 days after admission.",
    bestFor: "Policyholders (SI ≥ ₹5L) wanting longer diagnostic & recovery bill coverage.",
    keyHighlights: ["90d Pre / 180d Post", "5% Base Premium", "Min SI: ₹5L", "India Inpatient"],
    keyLimitation:
      "Requires SI ₹5 lakh+, inpatient treatment in India, and restricts certain chronic or recurring conditions per rider terms.",
    facts: [
      { attribute: "Extended window", detail: "90 days before and 180 days after hospitalisation (inclusive of base periods)" },
      { attribute: "Listed premium & SI", detail: "5% of base premium · minimum base SI ₹5 lakh" },
      { attribute: "Compatible bases", detail: "Mediclaim/Floater, Young India Digi, Arogya Sanjeevani, Asha Kiran, Premier, Atmanirbhar, Top-Up" },
    ],
  },
  {
    id: 34,
    slug: "restoration-sum-insured-rider",
    name: "Restoration Sum Insured Rider",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/restoration-of-sum-insured-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Restores 100% base SI after base SI, bonus, and previously restored amounts are exhausted.",
    bestFor: "Basic and UPLIFT Mediclaim/Floater holders guarding against multiple admissions.",
    keyHighlights: ["100% Base SI Restore", "Unlimited (₹25L+)", "Later Admissions Only", "Mediclaim / Floater"],
    keyLimitation:
      "Applies only to subsequent hospitalisations (not the claim that exhausts original SI), unused restoration lapses at year-end, and one claim cannot exceed base SI.",
    facts: [
      { attribute: "Frequency", detail: "SI ₹5–15L: once per policy period · SI ₹25L+: unlimited restorations as worded" },
      { attribute: "Compatible bases", detail: "Basic and UPLIFT New India Mediclaim / Floater" },
    ],
  },
  {
    id: 35,
    slug: "deductible-rider",
    name: "Deductible Rider",
    officialUrl: "https://www.newindia.co.in/health-insurance/deductible-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Lowers premium by adding a per-claim deductible of ₹10,000, ₹15,000, ₹20,000, or ₹25,000.",
    bestFor: "Basic Mediclaim/Floater holders (up to ₹15L SI) trading small claims for lower premium.",
    keyHighlights: ["₹10K – ₹25K Options", "Every Admissible Claim", "Up to ₹15L SI", "No Co-pay Combo"],
    keyLimitation:
      "Applies on every admissible claim, only fits Basic Mediclaim/Floater up to ₹15L SI, and cannot be combined with voluntary co-pay.",
    facts: [
      { attribute: "Deductible choices", detail: "₹10,000 / ₹15,000 / ₹20,000 / ₹25,000 per admissible claim" },
      { attribute: "Eligibility", detail: "Only Basic New India Mediclaim/Floater up to ₹15L SI; cannot combine with voluntary co-pay" },
    ],
  },
  {
    id: 36,
    slug: "cb-protect-rider",
    name: "CB Protect Rider",
    officialUrl: "https://www.newindia.co.in/health-insurance/cb-protect-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Protects your cumulative bonus against reduction after small eligible claims up to 10% of SI.",
    bestFor: "UPLIFT Mediclaim/Floater holders (SI ₹25L+) wanting to safeguard earned bonus.",
    keyHighlights: ["UPLIFT SI ₹25L+", "Claims ≤ 10% SI", "Protects Bonus", "Not Extra SI"],
    keyLimitation:
      "Available only with UPLIFT Mediclaim/Floater SI ₹25L+, and protects bonus only (it does not add extra sum insured).",
    facts: [
      { attribute: "What it protects", detail: "Prevents cumulative bonus reduction for eligible claims up to 10% SI (excluding health-check & critical-care claims)" },
      { attribute: "Eligibility", detail: "Only UPLIFT Mediclaim/Floater with SI ₹25 lakh+ (including long-term policies)" },
    ],
  },
  {
    id: 37,
    slug: "enhanced-cataract-limit-rider",
    name: "Enhanced Cataract Limit Rider",
    officialUrl:
      "https://www.newindia.co.in/health-insurance/enhance-cataract-benefit-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Raises per-eye cataract limit to ₹2.5 lakh (₹25L–₹1Cr SI) or ₹3 lakh (₹2–5Cr SI) on UPLIFT.",
    bestFor: "UPLIFT Mediclaim/Floater holders (SI ₹25L+) seeking higher cataract reimbursement.",
    keyHighlights: ["Total ₹2.5L or ₹3L/Eye", "UPLIFT SI ₹25L+", "12-Month Wait", "Actuals Govern"],
    keyLimitation:
      "Requires UPLIFT Mediclaim/Floater SI ₹25L+, carries a 12-month waiting period, and pays actual expenses subject to base terms.",
    facts: [
      { attribute: "Combined per-eye limit", detail: "SI ₹25L–₹1Cr: ₹75K base + ₹1.75L rider = ₹2.5L/eye · SI ₹2–5Cr: ₹1L + ₹2L = ₹3L/eye" },
      { attribute: "Wait & eligibility", detail: "12-month wait · UPLIFT Mediclaim/Floater SI ₹25 lakh+" },
    ],
  },
  {
    id: 38,
    slug: "day-one-protection-rider",
    name: "Day One Protection Rider",
    officialUrl: "https://www.newindia.co.in/health-insurance/dayone-protection-rider",
    category: "rider",
    insuranceCategory: "rider",
    tagline:
      "Waives the 90-day initial wait for hypertension, diabetes, and cardiac conditions on fresh UPLIFT.",
    bestFor: "Fresh UPLIFT Mediclaim/Floater buyers up to age 50 without existing PEDs.",
    keyHighlights: ["Waives 90-Day Wait", "5% Base Premium", "Entry Age ≤ 50", "Fresh UPLIFT Only"],
    keyLimitation:
      "Unavailable for existing PEDs, ported/migrated/renewal policies, or buyers over age 50; ages 45–50 need medical reports and planned surgeries are excluded.",
    facts: [
      { attribute: "Coverage", detail: "Waives standard 90-day wait for hypertension, diabetes, and cardiac conditions on fresh UPLIFT Mediclaim/Floater" },
      { attribute: "Eligibility & premium", detail: "Entry age up to 50 (ages 45–50 require reports) · listed premium 5% of base premium" },
      { attribute: "Exclusions", detail: "Unavailable for existing PED/recurring illness or ported/migrated/renewal policies; planned surgery excluded" },
    ],
  },
];
