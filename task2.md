# Healthyyfyou v2 — Client Redesign & Simplification Execution Plan (`task2.md`)

**Goal:** Redesign Healthyyfyou into an ultra-simple, uncluttered, **60+ senior-friendly** health insurance guide inspired by [nivabupa.com](https://www.nivabupa.com/), centered on a clean **Hero Intro + Individual / Family DOB Flow** mapped to **3 primary age-bracket New India Assurance policies**, alongside a crystal-clear **Browse All PDFs** experience—while **keeping** the floating **Mitram AI** bottom-right robot widget and the **Callback Modal** (`LeadCaptureModal`).

---

## Analysis & Client Alignment Notes

### What Changes vs. What Stays
| Status | Item | Plan Impact |
| :--- | :--- | :--- |
| **Keep** | Floating **Mitram AI** tiny robot ([MitramRobotWidget.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/MitramRobotWidget.tsx)) & RAG backend ([rag.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/rag.py)) | Keep visible bottom-right on every page; update RAG data sheets for the 3 age-bracket plans. |
| **Keep** | **Callback Modal** ([LeadCaptureModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/LeadCaptureModal.tsx)) | Keep Name, Phone, Age/DOB, City, Family details, explicit DPDP consent, and partner webhook/SMTP alerts; pre-fill from the new Individual/Family DOB flow. |
| **Keep** | **Clear Browse All PDFs** (`/plans`, [PlansPageClient.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlansPageClient.tsx)) | Unclutter cards and make opening official NIA brochures/PDFs effortless. |
| **Change** | **Layout & congested copy** across Home `/` | Adopt `nivabupa.com`-style clean spacing, bigger `60+`-friendly typography (`>= 17px–18px` body, `>= 48px` tap targets, high contrast), and max 1–2 short lines per card. |
| **Change** | **Hero + Core Selector** ([HeroMatcher.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/HeroMatcher.tsx)) | Welcoming intro + **Individual vs. Family** toggle with **DOB inputs** per member and 3-tier age routing (`18–45`, `45–60`, `60 & 65+`). |
| **Drop** | **Arogya Sanjeevani** showcase focus ([ArogyaSnapshot.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/ArogyaSnapshot.tsx), [ArogyaLimitsCalculator.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/ArogyaLimitsCalculator.tsx)) | Remove the dedicated Arogya line-by-line section and calculator from Home `/`; remove `/#arogya-facts` links. |

### Critical Domain & Requirements Check (Needs Client Confirmation Before Phase 1/3)
1. **Arogya Sanjeevani "Drop" vs. "60 and 65+ (Arogya Sanjeevani)" contradiction:**
   - The feedback says *"drop: Arogya sanjeevani policy for now"* **and** *"60 and 65 + (arogya sanjeevani)"*.
   - **Important insurance fact ([NIHP.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/NIHP.md#L58-L59)):** Under New India Assurance rules, fresh entry into **Arogya Sanjeevani Policy** caps at age **65** (`18–65`; `65+` is renewal-only), whereas **New India Sixty Plus Mediclaim Policy** starts at entry age **60 onward** (covering both `60–65` and `65+` new buyers).
   - *Confirm with client:* Did they mean (a) **hide Arogya Sanjeevani from Home featured sections/calculator only** while still recommending Arogya Sanjeevani for `60–65` (with a `65+` note), or (b) **route `60 & 65+` to `New India Sixty Plus Mediclaim Policy`** so `65+` fresh buyers qualify?
2. **45–60 bracket when `Family` is selected:**
   - `New India Mediclaim Policy` (`new-india-mediclaim-policy`) is an **individual** policy (`18–65`), while **New India Floater Mediclaim Policy** (`new-india-floater-mediclaim`) covers **2–6 family members**. Confirm whether `45–60` + `Family` should recommend **Floater Mediclaim** (or display both `New India Mediclaim` for Individual and `Floater Mediclaim` for Family).
3. **Mixed-age Family members (e.g., Spouse `38` + Mother `64`):**
   - Confirm whether mixed-age families should route using the **oldest member's bracket**, or show a clear split recommendation (`Yuva Bharat` / `Floater` for younger adults + `60+` plan for parents).
4. **Inline Mitram section vs. Floating Robot only:**
   - Should the inline `#policy-assistant` section ([PolicyAssistantSection.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyAssistantSection.tsx)) be **removed from Home `/`** to keep the layout minimal—leaving **only the bottom-right Mitram tiny robot** everywhere?

---

## Phase 0: Client Sign-Off & Git Safety Branch

- [ ] **0.1 Commit current baseline & create v2 branch**
  - Commit any pending Phase-1 UI fixes (`HeroMatcher` single-`Self` guard) on `main`, then create an isolated `redesign-v2` branch so the working v1 deployment stays untouched.
- [ ] **0.2 Resolve the 4 client decisions above**
  - Record final answers for: `60/65+` policy (`Arogya Sanjeevani` vs. `Sixty Plus Mediclaim`), `45–60` Family (`New India Mediclaim` vs. `Floater Mediclaim`), mixed-age family handling, and inline chat section removal.
- [ ] **0.3 Verify official CIS / prospectus details for Yuva Bharat & New India Mediclaim**
  - Confirm exact room limits, waiting periods, co-pays, and age rules from official New India Assurance CIS/prospectus PDFs before seeding MitramAI RAG chunks.

---

## Phase 1: Backend Knowledge Base & Lead Schema Sync (`data/policies/` & `backend/`)

- [x] **1.1 Add authoritative policy markdown sheets for the 3 core age-bracket plans**
  - Added [yuva-bharat.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/yuva-bharat.md) (`yuva-bharat-health-policy`), [new-india-mediclaim.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/new-india-mediclaim.md) (`new-india-mediclaim-policy`), and [new-india-floater-mediclaim.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/new-india-floater-mediclaim.md) (`new-india-floater-mediclaim`) using verified facts from [NIHP.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/NIHP.md).
  - Updated `PRODUCT_DISPLAY_ORDER` in [products.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/products.py#L8-L17).
- [x] **1.2 Update MitramAI RAG routing & re-ingest vectors**
  - Updated `_score_local_chunk`, `_extract_profile_updates`, and `recommend_products_for_state` in [rag.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/rag.py#L143-L295) for `18–45` (Yuva Bharat), `45–60` (New India Mediclaim / Floater), and `60+/65+` brackets with mandatory honest trade-offs.
  - Verified `ingest_policies.py --dry-run` (`Parsed 92 chunks from data/policies/.`); live Supabase vector upsert runs once `backend/.env` keys are populated.
- [x] **1.3 Ensure lead handoff supports member DOB details**
  - Updated [LeadCaptureSerializer](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/serializers.py#L29-L68) (`family_details` up to `600` chars, optional `dob` deriving `age` cleanly when omitted and appending `Proposer DOB: YYYY-MM-DD`). Verified with `manage.py test aloha_api` (**25/25 passing**).

---

## Workflow Non-Breakage Guardrails (Protect Existing Flow in Phases 2–5)

Any redesign work in Phases 2–5 **must preserve these contracts** after every phase:
1. **End-to-End Conversion & Funnel Telemetry:** `Quick Match` / `/plans` / `MitramRobotWidget` -> `PlanDetailsModal` (`tradeoff_viewed`) -> `LeadCaptureModal` (`take_plan_clicked`) -> `POST /api/leads/` (`lead_submitted` + partner webhook/SMTP) must keep passing `chatSessionId`, `product_interest`, `age` (18–110 or derived `dob`), `family_details`, and explicit unchecked `dpdp_consent: true`.
2. **Backend & RAG Compatibility:** Keep existing `/api/health/`, `/api/products/`, `/api/products/<slug>/`, `/api/chat/`, `/api/leads/`, `/api/events/`, and `/api/metrics/` response shapes backward-compatible (`25/25` backend tests green). Note: `"aloha-backend"` service key & `COMPLIANCE_CONFIRMATION_TEXT` are asserted by backend tests.
3. **Design & Test Floor ([aloha.test.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/tests/aloha.test.ts)):** Keep `--paper: #ffffff;`, `html { font-size: 16px; }` (scale `body` via `rem` for `17–18px` senior readability), `:focus-visible`, `prefers-reduced-motion: reduce`, and all `38` policy links in [phase1Policies.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/data/phase1Policies.ts) intact.
4. **Zero Dead Anchors / Overlaps:** If `#arogya-facts` (`ArogyaSnapshot`) or `#policy-assistant` is removed from `/`, remove every `#arogya-facts` / `#policy-assistant` link in `Navbar.tsx` / `HeroMatcher.tsx` in the same step, and keep bottom-right `MitramRobotWidget` above zero overlap with `ScrollButtons`.
5. **Phase-End Verification Gate:** After finishing any phase, run BOTH `manage.py test aloha_api` **and** `npx next typegen && npm run typecheck && npm test && npm run build:vinext` before moving on or committing.

---

## Phase 2: Senior-Friendly (`60+`) Design System, Decluttering & Arogya Removal (`frontend/`)

- [x] **2.1 Upgrade visual ergonomics for 60+ accessibility (`globals.css`)**
  - Refined [globals.css](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/globals.css) with `--muted: #3b4f48;` high-contrast slate ink, `17px` (`1.0625rem`) body typography (`html` kept `16px` for rem scale), `3px` `:focus-visible` ring, and generous spacing.
- [x] **2.2 Simplify top navigation & footer**
  - Streamlined [Navbar.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/Navbar.tsx) to **Home**, **Browse All PDFs**, **Guidelines**, **Contacts**, **Talk to Advisor**, and mobile hamburger drawer with `44px+` touch targets (removed `#arogya-facts` links).
  - Simplified [Footer.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/Footer.tsx) with larger readable copy and high contrast.
- [x] **2.3 Drop standalone Arogya Sanjeevani showcase from Home `/`**
  - Removed the Arogya Sanjeevani line-by-line table and slider calculator from [ArogyaSnapshot.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/ArogyaSnapshot.tsx), keeping a crisp 4-step buying checklist (`#policy-guidelines`).

---

## Phase 3: Clean Hero Intro + Individual / Family DOB Flow & 3-Bracket UI (`frontend/`)

- [x] **3.1 Build pure, unit-tested DOB & Age-Bracket matcher (`src/lib/dobMatcher.ts`)**
  - Implemented [dobMatcher.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/lib/dobMatcher.ts) (`calculateAgeFromDob`, `addDobFamilyMember`, `matchPlanByDob`, `buildDobLeadPrefill`) handling exact calendar validation, future/invalid DOB rejection, single-`Self` guard, `<18` proposer warning, and routing for `18–45` (**Yuva Bharat**), `45–60` (**New India Mediclaim** / **Floater Mediclaim**), and `60 & 65+` (**Arogya Sanjeevani** with `65+` Sixty Plus Mediclaim advisory).
- [x] **3.2 Redesign Hero Section ([HeroMatcher.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/HeroMatcher.tsx))**
  - Built calm intro + prominent **`Browse All Official PDFs`** link alongside the **Individual | Family** switcher using senior-friendly `Day / Month / Year` inputs ([DobInputRow.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/DobInputRow.tsx)), pre-filling [LeadCaptureModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/LeadCaptureModal.tsx) via [page.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/page.tsx) (`initialAge`, `initialDob`, member categories & DOB notes).
- [x] **3.3 Replace cluttered Home Featured Grid with 3 Spacious Age-Bracket Cards**
  - Updated `mode="featured"` in [PolicyGrid.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyGrid.tsx) into 3 spacious age cards (**Ages 18–45 · Yuva Bharat**, **Ages 45–60 · New India Mediclaim**, **Ages 60 & 65+ · Arogya Sanjeevani**) with `Official PDF`, `Key Terms`, `Request Callback`, and **`Browse All 38 Plan PDFs`**.

---

## Phase 4: Uncluttered "Browse All Plans & PDFs" Page (`/plans`)

- [x] **4.1 Redesign `/plans` PDF Directory ([PlansPageClient.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlansPageClient.tsx))**
  - Removed congested sub-badges and the developer placeholder card; added clean top Search Bar + `44px+` Category Filter Pills and uncluttered official PDF cards (`Open Direct PDF` / `Open Official PDF`, `Key Terms`, `Callback`).
- [x] **4.2 Simplify Plan Cards & Key Terms Modal ([PolicyGrid.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyGrid.tsx), [PlanDetailsModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlanDetailsModal.tsx))**
  - Simplified category plan cards to 3 clean highlights, 1 clear `"Good to know"` box, and `44px+` actions; upgraded `PlanDetailsModal` table typography (`text-base`) and spacing for `60+` readability.

---

## Phase 5: Keep Mitram Robot + Callback Modal Polish, QA & Deployment

- [x] **5.1 Keep & align Mitram bottom-right tiny robot ([MitramRobotWidget.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/MitramRobotWidget.tsx), [MitramConversation.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/MitramConversation.tsx), [PolicyAssistantSection.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyAssistantSection.tsx))**
  - Kept `MitramRobotWidget` anchored bottom-right on both `/` and `/plans` with larger `text-base` bubbles, `44px+` input/Send controls, and quick prompts aligned to `18–45` Yuva Bharat, `45–60` New India Mediclaim, and `60 & 65+` cover.
- [x] **5.2 Keep & update Callback Modal ([LeadCaptureModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/LeadCaptureModal.tsx))**
  - Auto-populates `age`, `dob`, `product_interest`, family member pills, and DOB notes (`maxLength=500`/`600`), grouped ALL 38 policies in `#lead-plan` (`<optgroup>` for Retail / Group / Riders), upgraded to `46px` senior-friendly controls, and preserved explicit unchecked DPDP consent.
- [x] **5.3 Expand automated test coverage**
  - Backend: **25/25 passing** (`test_rag.py` & `tests.py` covering Yuva Bharat, New India Mediclaim, Floater, guardrails, and DOB lead capture) + `ingest_policies.py --dry-run` (**92 chunks**).
  - Frontend ([aloha.test.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/tests/aloha.test.ts)): **15/15 passing** across 6 suites (`dobMatcher.ts` boundaries `17/18/44/45/46/60/65/68`, single-`Self` guard, DOB lead prefill + `submitLead`).
- [ ] **5.4 Senior-usability (`60+`) browser QA & live deployment**
  - [x] Verified `npx next typegen`, `tsc --noEmit` (**0 errors**), `npm test` (**15/15**), and `npm run build:vinext` (**Build complete**).
  - [ ] Commit & push v2 redesign to GitHub, run `375px` mobile + desktop browser walkthrough (once Chrome remote debugging is allowed), and deploy to Cloudflare Workers + hosted Django backend (`render.yaml` / Railway).
