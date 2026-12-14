export type CoverMode = "individual" | "family";

export interface DobFamilyMember {
  id: string;
  relation: string;
  dob: string; // YYYY-MM-DD
  age: number;
}

export interface DobMatchResult {
  bracketLabel: string;
  policySlug: string;
  secondaryPolicySlug?: string;
  summary: string;
  seniorAdvisory?: string;
  minorOnly?: boolean;
  effectiveAge: number | null;
}

export const DOB_FAMILY_RELATIONS = [
  "Self",
  "Spouse",
  "Child",
  "Mother",
  "Father",
  "Mother-in-law",
  "Father-in-law",
  "Other",
] as const;

export const isSelfDobRelation = (relation: string): boolean =>
  /^self$/i.test(relation.trim());

/** Validate YYYY-MM-DD and return completed integer age in years. */
export function calculateAgeFromDob(
  dobString: string,
  today: Date = new Date()
): { age: number | null; error: string | null } {
  const trimmed = dobString.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return { age: null, error: "Please enter a valid date of birth." };
  }

  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return { age: null, error: "Please check the day and month." };
  }

  // Verify calendar date (rejects impossible dates like Feb 30 or Apr 31)
  const utcCheck = new Date(Date.UTC(year, month - 1, day));
  if (
    utcCheck.getUTCFullYear() !== year ||
    utcCheck.getUTCMonth() !== month - 1 ||
    utcCheck.getUTCDate() !== day
  ) {
    return { age: null, error: "That calendar date does not exist." };
  }

  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth() + 1;
  const todayDay = today.getDate();

  if (
    year > todayYear ||
    (year === todayYear && month > todayMonth) ||
    (year === todayYear && month === todayMonth && day > todayDay)
  ) {
    return { age: null, error: "Date of birth cannot be in the future." };
  }

  let age = todayYear - year;
  if (todayMonth < month || (todayMonth === month && todayDay < day)) {
    age -= 1;
  }

  if (age > 110) {
    return { age: null, error: "Please enter a birth year within the last 110 years." };
  }

  return { age, error: null };
}

/** Add a family member with a validated DOB while blocking duplicate Self entries. */
export function addDobFamilyMember(
  members: DobFamilyMember[],
  relation: string,
  dob: string,
  today: Date = new Date(),
  maxMembers = 8
): { members: DobFamilyMember[]; error: string | null } {
  const cleanRelation = relation.trim() || "Member";

  if (
    isSelfDobRelation(cleanRelation) &&
    members.some((m) => isSelfDobRelation(m.relation))
  ) {
    return { members, error: "Self can only be added once." };
  }

  if (members.length >= maxMembers) {
    return {
      members,
      error: `Up to ${maxMembers} members can be added here.`,
    };
  }

  const { age, error } = calculateAgeFromDob(dob, today);
  if (error || age === null) {
    return { members, error: error ?? "Please enter a valid date of birth." };
  }

  return {
    members: [
      ...members,
      {
        id: `member-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        relation: cleanRelation,
        dob,
        age,
      },
    ],
    error: null,
  };
}

function routeAdultAgeBracket(age: number, mode: CoverMode): DobMatchResult {
  if (age <= 45) {
    return {
      bracketLabel: "Ages 18–45",
      policySlug: "yuva-bharat-health-policy",
      secondaryPolicySlug:
        mode === "family" ? "new-india-floater-mediclaim" : undefined,
      summary:
        mode === "family"
          ? "Covers adults aged 18–45 and dependent children with ₹5 lakh to ₹1 crore tiers (Base, Gold & Platinum)."
          : "Tailored for ages 18–45 with ₹5 lakh to ₹1 crore cover, shorter 24-month PED wait, and 60/90-day pre/post care.",
      effectiveAge: age,
    };
  }

  if (age <= 59) {
    if (mode === "family") {
      return {
        bracketLabel: "Ages 45–60 · Family",
        policySlug: "new-india-floater-mediclaim",
        secondaryPolicySlug: "new-india-mediclaim-policy",
        summary:
          "Shared family floater for 2–6 members (Basic ₹2L–₹15L & UPLIFT ₹25L–₹5Cr); compare individual New India Mediclaim if each adult needs a separate limit.",
        effectiveAge: age,
      };
    }
    return {
      bracketLabel: "Ages 45–60",
      policySlug: "new-india-mediclaim-policy",
      summary:
        "Comprehensive individual cover for adults aged 45–60 (Basic ₹2L–₹15L and UPLIFT high-sum tiers) with lifelong timely renewal.",
      effectiveAge: age,
    };
  }

  // 60 and 65+ bracket per client product mapping
  return {
    bracketLabel: age >= 65 ? "Age 65+" : "Ages 60–65",
    policySlug: "arogya-sanjeevani",
    secondaryPolicySlug: "sixty-plus-mediclaim",
    summary:
      "Standardised ₹50,000–₹10 lakh hospitalisation cover with 100% AYUSH care and predictable rules across family or solo cover.",
    seniorAdvisory:
      age > 65
        ? "Note for age 65+: Fresh entry into Arogya Sanjeevani ends at age 65 (renewals continue lifelong). For a brand-new policy above 65, ask our advisor about New India Sixty Plus Mediclaim."
        : "Fresh entry is open up to age 65; our advisor can also compare New India Sixty Plus Mediclaim side by side for you.",
    effectiveAge: age,
  };
}

/** Match the right New India Assurance plan using mode + DOB ages. */
export function matchPlanByDob(
  mode: CoverMode,
  individualDob: string,
  familyMembers: DobFamilyMember[],
  today: Date = new Date()
): DobMatchResult {
  if (mode === "individual") {
    const { age, error } = calculateAgeFromDob(individualDob, today);
    if (error || age === null) {
      return {
        bracketLabel: "Ages 18–45 · Ages 45–60 · 60+",
        policySlug: "yuva-bharat-health-policy",
        summary:
          "Enter your date of birth above to automatically match Yuva Bharat (18–45), New India Mediclaim (45–60), or senior cover (60+).",
        effectiveAge: null,
      };
    }

    if (age < 18) {
      return {
        bracketLabel: `Age ${age} (Under 18)`,
        policySlug: "yuva-bharat-health-policy",
        summary:
          "Dependent children need an adult parent or guardian (18+) as the policy proposer. Switch to Family above or talk to our advisor.",
        minorOnly: true,
        effectiveAge: age,
      };
    }

    return routeAdultAgeBracket(age, "individual");
  }

  if (familyMembers.length === 0) {
    return {
      bracketLabel: "Family Plan",
      policySlug: "new-india-floater-mediclaim",
      summary:
        "Add your family members with their dates of birth above to see your matched plan.",
      effectiveAge: null,
    };
  }

  const adultAges = familyMembers.map((m) => m.age).filter((a) => a >= 18);
  if (adultAges.length === 0) {
    return {
      bracketLabel: "Adult Proposer Needed",
      policySlug: "new-india-floater-mediclaim",
      summary:
        "Please add at least one adult proposer (age 18+) alongside dependent children.",
      minorOnly: true,
      effectiveAge: Math.max(...familyMembers.map((m) => m.age)),
    };
  }

  const oldestAdult = Math.max(...adultAges);
  const youngestAdult = Math.min(...adultAges);
  const result = routeAdultAgeBracket(oldestAdult, "family");

  if (youngestAdult <= 45 && oldestAdult >= 60) {
    return {
      ...result,
      seniorAdvisory:
        "Mixed ages detected (18–45 & 60+): Keeping younger adults on Yuva Bharat / Floater and covering 60+ parents separately often lowers overall cost. Ask our advisor to compare both.",
    };
  }

  return result;
}

/** Build lead capture prefill fields cleanly from Individual or Family DOB state. */
export function buildDobLeadPrefill(
  mode: CoverMode,
  individualDob: string,
  familyMembers: DobFamilyMember[],
  today: Date = new Date()
): {
  age: number | null;
  dob: string;
  categories: string[];
  notes: string;
} {
  if (mode === "individual") {
    const { age } = calculateAgeFromDob(individualDob, today);
    const cleanDob = age !== null ? individualDob : "";
    return {
      age: age !== null && age >= 18 ? age : null,
      dob: cleanDob,
      categories: ["Self"],
      notes: cleanDob && age !== null ? `Individual · DOB ${cleanDob} (${age} yrs)` : "",
    };
  }

  const categorySet = new Set<string>();
  const parts: string[] = [];

  for (const m of familyMembers) {
    const rel = m.relation.trim();
    if (/^self$/i.test(rel)) categorySet.add("Self");
    else if (/spouse/i.test(rel)) categorySet.add("Spouse");
    else if (/child|son|daughter/i.test(rel)) categorySet.add("Children");
    else if (/in-law/i.test(rel)) categorySet.add("Parents-in-law");
    else if (/mother|father|parent/i.test(rel)) categorySet.add("Parents");

    parts.push(`${rel} (DOB ${m.dob}, ${m.age}y)`);
  }

  const selfMember = familyMembers.find((m) => isSelfDobRelation(m.relation) && m.age >= 18);
  const eldestAdult = [...familyMembers]
    .filter((m) => m.age >= 18)
    .sort((a, b) => b.age - a.age)[0];
  const proposer = selfMember ?? eldestAdult ?? null;

  return {
    age: proposer ? proposer.age : null,
    dob: proposer ? proposer.dob : "",
    categories: Array.from(categorySet),
    notes: parts.join(", ").slice(0, 480),
  };
}
