import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  INSURANCE_CATEGORIES,
  NEW_INDIA_POLICIES,
} from "../src/data/phase1Policies.ts";
import { sendChatMessage, submitLead, trackFunnelEvent } from "../src/lib/api.ts";
import { calculateArogyaCaps, formatInr } from "../src/lib/arogyaCalculator.ts";
import {
  addQuickMatchMember,
  matchPolicyForMembers,
  summarizeMembersForLead,
} from "../src/lib/quickMatch.ts";
import {
  addDobFamilyMember,
  buildDobLeadPrefill,
  calculateAgeFromDob,
  matchPlanByDob,
} from "../src/lib/dobMatcher.ts";

describe("New India Assurance Catalog Integrity", () => {
  it("contains all 38 policies and riders across 6 categories", () => {
    assert.equal(NEW_INDIA_POLICIES.length, 38);
    assert.equal(INSURANCE_CATEGORIES.length, 6);

    const counts = NEW_INDIA_POLICIES.reduce<Record<string, number>>((acc, item) => {
      acc[item.insuranceCategory] = (acc[item.insuranceCategory] ?? 0) + 1;
      return acc;
    }, {});

    assert.deepEqual(counts, {
      broad: 14,
      topup: 2,
      specific: 2,
      group: 8,
      legacy: 1,
      rider: 11,
    });
  });

  it("includes verified Arogya Sanjeevani UIN and key terms", () => {
    const arogya = NEW_INDIA_POLICIES.find((p) => p.slug === "arogya-sanjeevani");
    assert.ok(arogya);
    assert.equal(arogya.uin, "NIAHLIP25044V022425");
    assert.ok(arogya.facts.some((f) => f.detail.includes("₹5,000/day")));
    assert.ok(arogya.facts.some((f) => f.detail.includes("100% of SI")));
    assert.ok(arogya.keyLimitation.includes("5%"));
  });

  it("ensures every policy has keyHighlights, keyLimitation, and an officialUrl", () => {
    for (const policy of NEW_INDIA_POLICIES) {
      assert.ok(policy.keyHighlights.length >= 3, `${policy.slug} missing highlights`);
      assert.ok(policy.keyLimitation.length > 20, `${policy.slug} missing limitation`);
      const docUrl = policy.pdfUrl ?? policy.officialUrl;
      assert.ok(docUrl.startsWith("https://www.newindia.co.in/"), `${policy.slug} bad NIA doc URL`);
      assert.ok(policy.officialUrl.startsWith("https://"), `${policy.slug} bad URL`);
      assert.ok(policy.facts.length >= 2, `${policy.slug} missing facts`);
    }
  });
});

describe("API Client (Lead Capture, Chat & Analytics)", () => {
  it("posts lead capture payload with family details and returns confirmation", async () => {
    const originalFetch = globalThis.fetch;
    let capturedBody = "";

    globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
      capturedBody = String(init?.body ?? "");
      return new Response(
        JSON.stringify({
          lead_id: 101,
          status: "new",
          partner_notified: true,
          confirmation: "An IRDAI-licensed advisor will contact you.",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    try {
      const res = await submitLead({
        name: "Anitha Nair",
        phone: "9876543210",
        age: 42,
        city: "Kochi",
        product_interest: "arogya-sanjeevani",
        family_details: "Covering: Self, Parents | Notes: Mother (64)",
        session_id: null,
        dpdp_consent: true,
      });

      assert.equal(res.lead_id, 101);
      assert.equal(res.confirmation, "An IRDAI-licensed advisor will contact you.");
      const parsed = JSON.parse(capturedBody) as Record<string, unknown>;
      assert.equal(parsed.dpdp_consent, true);
      assert.equal(parsed.family_details, "Covering: Self, Parents | Notes: Mother (64)");
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("extracts validation errors cleanly when lead capture returns 400", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          dpdp_consent: [
            "Explicit DPDP consent is required before sharing your details.",
          ],
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      )) as typeof fetch;

    try {
      await assert.rejects(
        () =>
          submitLead({
            name: "Test User",
            phone: "9876543210",
            age: 35,
            city: "Kochi",
            product_interest: "arogya-sanjeevani",
            dpdp_consent: false,
          }),
        /dpdp consent: Explicit DPDP consent is required/i
      );
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("posts chat messages and swallows analytics errors silently", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async (url: string | URL | Request) => {
      if (String(url).includes("/api/chat/")) {
        return new Response(
          JSON.stringify({
            session_id: "11111111-1111-1111-1111-111111111111",
            reply: "Room rent is up to 2% of sum insured, max ₹5,000/day.",
            step: 4,
            recommended_products: ["arogya-sanjeevani"],
            tradeoff_note: "5% co-pay applies on every claim.",
            ready_for_handoff: false,
            guardrail_triggered: null,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      throw new Error("network down");
    }) as typeof fetch;

    try {
      const chat = await sendChatMessage("What is the room rent?");
      assert.equal(chat.step, 4);
      assert.equal(chat.recommended_products[0], "arogya-sanjeevani");
      await trackFunnelEvent("tradeoff_viewed", chat.session_id, {
        product_slug: "arogya-sanjeevani",
      });
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

describe("Design System & Accessibility Floor", () => {
  it("enforces white backdrop, >=16px base font, focus ring, and reduced motion", () => {
    const cssPath = path.resolve(process.cwd(), "src", "app", "globals.css");
    const css = fs.readFileSync(cssPath, "utf-8");

    assert.match(css, /--paper:\s*#f8f9fa;/i);
    assert.match(css, /--surface:\s*#edeeef;/i);
    assert.match(css, /--teal:\s*#0056d2;/i);
    assert.match(css, /--font-instrument/);
    assert.match(css, /--font-inter/);
    assert.match(css, /font-size:\s*16px;/);
    assert.match(css, /overflow-x:\s*clip;/);
    assert.match(css, /:focus-visible/);
    assert.match(css, /prefers-reduced-motion:\s*reduce/);

    const navbarPath = path.resolve(process.cwd(), "src", "components", "Navbar.tsx");
    const navbarSource = fs.readFileSync(navbarPath, "utf-8");
    assert.doesNotMatch(navbarSource, /href="\/plans"/);
    assert.doesNotMatch(navbarSource, /#policy-guidelines/);
    assert.match(navbarSource, /href:\s*"\/policy-info"/);
    assert.match(navbarSource, /href:\s*"\/inquiry"/);
    assert.equal(
      fs.existsSync(path.resolve(process.cwd(), "src", "app", "plans", "page.tsx")),
      false
    );
    assert.equal(
      fs.existsSync(path.resolve(process.cwd(), "src", "components", "ArogyaSnapshot.tsx")),
      false
    );
    assert.equal(
      fs.existsSync(path.resolve(process.cwd(), "src", "app", "policy-info", "page.tsx")),
      true
    );
    assert.equal(
      fs.existsSync(path.resolve(process.cwd(), "src", "app", "inquiry", "page.tsx")),
      true
    );
  });
});

describe("Arogya Sanjeevani Sub-Limit Calculator", () => {
  it("computes room rent, ICU, cataract ceilings, and medical check threshold", () => {
    const twoLakh = calculateArogyaCaps(200_000);
    assert.equal(twoLakh.roomRentCapPerDay, 4_000);
    assert.equal(twoLakh.icuCapPerDay, 10_000);
    assert.equal(twoLakh.cataractCap, 40_000);
    assert.equal(twoLakh.mandatoryCopayPercent, 5);
    assert.equal(twoLakh.medicalCheckRequiredBySumInsured, false);
    assert.equal(formatInr(twoLakh.sumInsured), "₹2,00,000");

    const oneLakh = calculateArogyaCaps(100_000);
    assert.equal(oneLakh.roomRentCapPerDay, 2_000);
    assert.equal(oneLakh.icuCapPerDay, 5_000);
    assert.equal(oneLakh.cataractCap, 25_000);

    const tenLakh = calculateArogyaCaps(1_000_000);
    assert.equal(tenLakh.roomRentCapPerDay, 5_000);
    assert.equal(tenLakh.icuCapPerDay, 10_000);
    assert.equal(tenLakh.cataractCap, 40_000);
    assert.equal(tenLakh.medicalCheckRequiredBySumInsured, true);
  });
});

describe("Quick Match Optional Member Matcher", () => {
  it("matches solo, senior 60+, multi-member family, empty list, and top-up", () => {
    assert.equal(matchPolicyForMembers([], false).policySlug, "arogya-sanjeevani");
    assert.equal(
      matchPolicyForMembers([{ id: "1", relation: "Self", age: 30 }], false)
        .policySlug,
      "arogya-sanjeevani"
    );
    assert.equal(
      matchPolicyForMembers(
        [
          { id: "1", relation: "Mother", age: 63 },
          { id: "2", relation: "Father", age: 67 },
        ],
        false
      ).policySlug,
      "sixty-plus-mediclaim"
    );

    const familyMatch = matchPolicyForMembers(
      [
        { id: "1", relation: "Self", age: 35 },
        { id: "2", relation: "Spouse", age: 33 },
        { id: "3", relation: "Mother", age: 62 },
      ],
      false
    );
    assert.equal(familyMatch.policySlug, "premier-mediclaim");
    assert.ok(familyMatch.seniorSplitTip);

    assert.equal(
      matchPolicyForMembers([{ id: "1", relation: "Self", age: 35 }], true)
        .policySlug,
      "top-up-mediclaim"
    );
  });

  it("summarizes optional members for LeadCaptureModal prefill", () => {
    const summary = summarizeMembersForLead([
      { id: "1", relation: "Self", age: 34 },
      { id: "2", relation: "Mother", age: 62 },
      { id: "3", relation: "Child" },
    ]);
    assert.deepEqual(summary.categories, ["Self", "Parents", "Children"]);
    assert.equal(summary.notes, "Self (34 yrs), Mother (62 yrs), Child");
  });

  it("prevents adding Self twice while allowing multiple other members", () => {
    const initial = [{ id: "1", relation: "Self", age: null }];
    const duplicate = addQuickMatchMember(initial, "self", 30);
    assert.equal(duplicate.members.length, 1);
    assert.match(duplicate.error ?? "", /once/i);

    const addedChild = addQuickMatchMember(initial, "Child", 8);
    assert.equal(addedChild.error, null);
    assert.equal(addedChild.members.length, 2);

    const addedSecondChild = addQuickMatchMember(addedChild.members, "Child", 5);
    assert.equal(addedSecondChild.error, null);
    assert.equal(addedSecondChild.members.length, 3);
  });
});

describe("DOB & Age-Bracket Matcher (18-45, 45-60, 60 & 65+)", () => {
  const fixedToday = new Date(2026, 11, 14); // 2026-12-14

  it("calculates exact age across birthday boundaries and rejects invalid/future DOB", () => {
    assert.equal(calculateAgeFromDob("1981-12-14", fixedToday).age, 45);
    assert.equal(calculateAgeFromDob("1981-12-15", fixedToday).age, 44);
    assert.equal(calculateAgeFromDob("1961-12-14", fixedToday).age, 65);
    assert.equal(calculateAgeFromDob("2028-01-01", fixedToday).age, null);
    assert.match(
      calculateAgeFromDob("1990-02-30", fixedToday).error ?? "",
      /does not exist/i
    );
  });

  it("routes 18-45 to Yuva Bharat, 45-60 to Mediclaim/Floater, and 60/65+ to Arogya", () => {
    // 18-45
    assert.equal(
      matchPlanByDob("individual", "1981-12-14", [], fixedToday).policySlug,
      "yuva-bharat-health-policy"
    );
    // 46-59 Individual vs Family
    assert.equal(
      matchPlanByDob("individual", "1980-12-14", [], fixedToday).policySlug,
      "new-india-mediclaim-policy"
    );
    assert.equal(
      matchPlanByDob(
        "family",
        "",
        [{ id: "1", relation: "Self", dob: "1980-12-14", age: 46 }],
        fixedToday
      ).policySlug,
      "new-india-floater-mediclaim"
    );
    // 60 and 65+
    const senior60 = matchPlanByDob("individual", "1966-12-14", [], fixedToday);
    assert.equal(senior60.policySlug, "arogya-sanjeevani");
    const senior68 = matchPlanByDob("individual", "1958-01-10", [], fixedToday);
    assert.equal(senior68.policySlug, "arogya-sanjeevani");
    assert.match(senior68.seniorAdvisory ?? "", /Sixty Plus/i);
  });

  it("enforces single Self with DOB and builds LeadCaptureModal prefill cleanly", () => {
    const first = addDobFamilyMember([], "Self", "1992-05-10", fixedToday);
    assert.equal(first.error, null);
    assert.equal(first.members.length, 1);

    const dup = addDobFamilyMember(first.members, "self", "1990-01-01", fixedToday);
    assert.equal(dup.members.length, 1);
    assert.match(dup.error ?? "", /once/i);

    const withMom = addDobFamilyMember(first.members, "Mother", "1961-06-01", fixedToday);
    assert.equal(withMom.error, null);
    assert.equal(withMom.members.length, 2);

    const prefill = buildDobLeadPrefill("family", "", withMom.members, fixedToday);
    assert.equal(prefill.dob, "1992-05-10");
    assert.deepEqual(prefill.categories, ["Self", "Parents"]);
    assert.match(prefill.notes, /Self \(DOB 1992-05-10, 34y\)/);
    assert.match(prefill.notes, /Mother \(DOB 1961-06-01, 65y\)/);

    const minorOnly = matchPlanByDob("individual", "2014-05-01", [], fixedToday);
    assert.equal(minorOnly.minorOnly, true);
    assert.match(minorOnly.summary, /adult parent or guardian/i);
  });

  it("forwards optional proposer dob cleanly via submitLead", async () => {
    const originalFetch = globalThis.fetch;
    let bodyText = "";
    globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
      bodyText = String(init?.body ?? "");
      return new Response(
        JSON.stringify({
          lead_id: 202,
          status: "new",
          partner_notified: false,
          confirmation: "An IRDAI-licensed advisor will contact you.",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    try {
      const res = await submitLead({
        name: "Gopi Krishnan",
        phone: "9847001122",
        age: 62,
        dob: "1964-06-15",
        city: "Thrissur",
        product_interest: "arogya-sanjeevani",
        family_details: "Individual · DOB 1964-06-15 (62 yrs)",
        dpdp_consent: true,
      });
      assert.equal(res.lead_id, 202);
      const parsed = JSON.parse(bodyText) as Record<string, unknown>;
      assert.equal(parsed.dob, "1964-06-15");
      assert.equal(parsed.age, 62);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
