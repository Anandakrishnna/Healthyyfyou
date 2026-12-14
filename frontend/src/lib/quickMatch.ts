export type QuickMemberRelation =
  | "Self"
  | "Spouse"
  | "Child"
  | "Mother"
  | "Father"
  | "Mother-in-law"
  | "Father-in-law"
  | "Other";

export interface QuickMatchMember {
  id: string;
  relation: string;
  age?: number | null;
}

export interface QuickMatchResult {
  policySlug: string;
  why: string;
  seniorSplitTip?: string;
}

export const QUICK_MEMBER_RELATIONS: QuickMemberRelation[] = [
  "Self",
  "Spouse",
  "Child",
  "Mother",
  "Father",
  "Mother-in-law",
  "Father-in-law",
  "Other",
];

export const isSelfRelation = (relation: string): boolean =>
  /^self$/i.test(relation.trim());

/** Add a member while preventing duplicate Self entries and capping total members. */
export function addQuickMatchMember(
  members: QuickMatchMember[],
  relation: string,
  age: number | null = null,
  maxMembers = 8
): { members: QuickMatchMember[]; error: string | null } {
  const cleanRelation = relation.trim() || "Member";

  if (isSelfRelation(cleanRelation) && members.some((m) => isSelfRelation(m.relation))) {
    return {
      members,
      error: "Self can only be added once.",
    };
  }

  if (members.length >= maxMembers) {
    return {
      members,
      error: `Up to ${maxMembers} members can be added here—mention extra members in notes.`,
    };
  }

  return {
    members: [
      ...members,
      {
        id: `member-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        relation: cleanRelation,
        age,
      },
    ],
    error: null,
  };
}

/**
 * Determine the most suitable New India Assurance starting plan from
 * optionally added household members and top-up preference.
 */
export function matchPolicyForMembers(
  members: QuickMatchMember[],
  wantsTopUp: boolean
): QuickMatchResult {
  if (wantsTopUp) {
    const countLabel =
      members.length > 0
        ? `for your ${members.length} ${members.length === 1 ? "member" : "members"}`
        : "on top of an existing plan";
    return {
      policySlug: "top-up-mediclaim",
      why: `Designed to add affordable extra cover ${countLabel} once hospital bills cross a ₹5 lakh or ₹8 lakh threshold.`,
    };
  }

  if (members.length === 0) {
    return {
      policySlug: "arogya-sanjeevani",
      why: "A great everyday starter from ₹50,000 to ₹10 lakh—add members above anytime or explore verified terms directly.",
    };
  }

  const isLikelySenior = (m: QuickMatchMember): boolean =>
    typeof m.age === "number" ? m.age >= 60 : false;

  const isParentRelation = (m: QuickMatchMember): boolean =>
    /mother|father/i.test(m.relation);

  const hasSenior = members.some(isLikelySenior);
  const allSeniorsOrParentsOnly =
    members.every((m) => isLikelySenior(m) || isParentRelation(m)) &&
    (hasSenior || members.every((m) => m.age == null && isParentRelation(m)));

  if (allSeniorsOrParentsOnly) {
    return {
      policySlug: "sixty-plus-mediclaim",
      why: `Tailored for senior citizens entering from age 60+ (${members.length} ${
        members.length === 1 ? "member" : "members"
      } selected), with lifelong renewal once enrolled.`,
    };
  }

  if (members.length >= 3) {
    return {
      policySlug: "premier-mediclaim",
      why: `Wide family floater breathing room (₹15 lakh to ₹1 crore) for all ${members.length} added members under one shared cover.`,
      seniorSplitTip: hasSenior
        ? "Tip: Because a 60+ member is included, your advisor can also compare putting parents on a separate Sixty Plus plan so senior age doesn't raise the whole family's base rate."
        : undefined,
    };
  }

  if (members.length === 2) {
    return {
      policySlug: "premier-mediclaim",
      why: "Strong shared floater protection (₹15 lakh to ₹1 crore) for 2 members, or compare Arogya Sanjeevani if you prefer a smaller ₹50K–₹10L starter budget.",
      seniorSplitTip: hasSenior
        ? "Tip: Since one member is 60+, ask an advisor whether splitting into a dedicated Sixty Plus plan works better."
        : undefined,
    };
  }

  return {
    policySlug: "arogya-sanjeevani",
    why: "A clear solo base cover from ₹50,000 to ₹10 lakh—covering hospital stays and 100% inpatient AYUSH with predictable terms.",
  };
}

/** Convert quick-match members into preset checkbox categories + readable notes for LeadCaptureModal. */
export function summarizeMembersForLead(members: QuickMatchMember[]): {
  categories: string[];
  notes: string;
} {
  const categorySet = new Set<string>();
  const notesList: string[] = [];

  for (const m of members) {
    const rel = m.relation.trim();
    if (/^self$/i.test(rel)) categorySet.add("Self");
    else if (/spouse/i.test(rel)) categorySet.add("Spouse");
    else if (/child|son|daughter/i.test(rel)) categorySet.add("Children");
    else if (/in-law/i.test(rel)) categorySet.add("Parents-in-law");
    else if (/mother|father|parent/i.test(rel)) categorySet.add("Parents");

    notesList.push(m.age ? `${rel} (${m.age} yrs)` : rel);
  }

  return {
    categories: Array.from(categorySet),
    notes: notesList.join(", "),
  };
}
