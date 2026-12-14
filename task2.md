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

## Phase 2: Senior-Friendly (`60+`) Design System, Decluttering & Arogya Removal (`frontend/`)

- [ ] **2.1 Upgrade visual ergonomics for 60+ accessibility (`globals.css`)**
  - Inspect and refine [globals.css](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/globals.css) inspired by `nivabupa.com`'s uncluttered whitespace:
    - Raise base body size to `17px`–`18px` with generous line-height (`1.6`).
    - Enforce high contrast for labels/hints (replace faint `opacity-65`/`opacity-70` small text with darker muted slate colors so 60+ users read effortlessly).
    - Standardize large primary buttons/inputs (`min-height: 48px`, clear `3px` focus rings, crisp light white/surface separation).
- [ ] **2.2 Simplify top navigation & footer**
  - Streamline [Navbar.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/Navbar.tsx) to ultra-clear top-level items: **Home**, **Browse All PDFs** (`/plans`), **Guidelines**, **Contacts**, and **Talk to Advisor** (removing `/#arogya-facts` dropdown links and nested clutter).
  - Simplify [Footer.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/Footer.tsx) with concise regulatory disclosure and larger readable contact/advisor triggers.
- [ ] **2.3 Drop standalone Arogya Sanjeevani showcase from Home `/`**
  - Remove `<ArogyaSnapshot />` (the 10-row Arogya Sanjeevani table and interactive room-rent slider calculator) from [page.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/page.tsx).
  - Keep a lightweight, non-congested **4-Step Buying Checklist** (`Policy Guidelines` stripped to 4 short 1-line cards) without dense prose.

---

## Phase 3: Clean Hero Intro + Individual / Family DOB Flow & 3-Bracket UI (`frontend/`)

- [ ] **3.1 Build pure, unit-tested DOB & Age-Bracket matcher (`src/lib/dobMatcher.ts`)**
  - Implement accurate DOB-to-age calculation (`calculateAgeFromDob(dob, today)` handling exact month/day boundaries and rejecting future or invalid dates like Feb 30).
  - Map cleanly to the 3 primary policy brackets:
    - **Age `18–45`** → **Yuva Bharat Health Policy** (`yuva-bharat-health-policy`)
    - **Age `46–59` (or `45–60`)** → **New India Mediclaim Policy** (`new-india-mediclaim-policy`, or Floater if Family & confirmed in `0.2`)
    - **Age `60+ / 65+`** → Confirmed `60+/65+` policy (`arogya-sanjeevani` or `sixty-plus-mediclaim`)
    - Edge cases: handle exact boundary ages (`18`, `45`, `46`, `60`, `65`) and `< 18` minors (e.g., if only a minor `< 18` is entered, explain parent proposer requirement).
  - Retain the single-`Self` guard from [quickMatch.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/lib/quickMatch.ts).
- [ ] **3.2 Redesign Hero Section ([HeroMatcher.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/HeroMatcher.tsx))**
  - **Left column (Clean Intro):** Spacious, welcoming plain-English introduction (no heavy badge stacks or dense paragraphs), short 3-point calm reassurance (`Plain English · Honest Trade-Offs · No Spam Calls`), and a prominent **"Browse All Official PDFs →"** button to `/plans`.
  - **Right column (Niva-Bupa-inspired Clean Selector):**
    1. Clear step header + **2 large tabs:** **Individual** | **Family**.
    2. **If Individual:** Senior-friendly DOB input (`Day / Month / Year` fields or simple date picker with instant calculated age pill like `"Age: 62 yrs"`) — plus a single tap preset fallback if a user only knows approximate age.
    3. **If Family:** Simple **"Add Family Member"** list where each row captures **Relation** (`Self`, `Spouse`, `Child`, `Mother`, `Father`, etc. with `Self` allowed max once) and **DOB** (`DD / MM / YYYY` -> auto-calculated age), displayed as large, readable removable cards.
    4. **Clean Result Box:** Single recommended plan for the entered age(s) with max 3 spacious bullet highlights, 1 clear `"Good to know"` caveat, **`Open Official PDF`**, **`Key Terms`**, and **`Request Callback`** (pre-filling [LeadCaptureModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/LeadCaptureModal.tsx) with DOBs, ages, and family members).
- [ ] **3.3 Replace cluttered Home Featured Grid with 3 Spacious Age-Bracket Cards**
  - Simplify `mode="featured"` in [PolicyGrid.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyGrid.tsx) into 3 clean cards for the 3 age groups (**Ages 18–45 · Yuva Bharat**, **Ages 45–60 · New India Mediclaim**, **Ages 60 & 65+ · Senior Plan**) + clear **"Browse All Plan PDFs"** CTA.

---

## Phase 4: Uncluttered "Browse All Plans & PDFs" Page (`/plans`)

- [ ] **4.1 Redesign `/plans` PDF Directory ([PlansPageClient.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlansPageClient.tsx))**
  - Remove congested micro-badges and wall-of-text blurbs.
  - Put a clean, high-contrast **Search Bar** + **Category Filter Tabs** right at the top, followed by crisp, easy-to-scan cards showing: **Plan Name**, **1-line Who It Fits**, **Large `Open Official PDF` button**, and **View Summary / Request Callback**.
  - Respect Phase 0 decision regarding `Arogya Sanjeevani` visibility (`exclude` or filter from featured list if fully dropped).
- [ ] **4.2 Simplify Plan Cards & Key Terms Modal ([PolicyGrid.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyGrid.tsx), [PlanDetailsModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlanDetailsModal.tsx))**
  - Cut text congestion inside cards: show 3 short bullets max, a clear 1-sentence `"Good to know"`, and clean action buttons (`Open Official PDF`, `Key Terms`, `Request Callback`).
  - Give `PlanDetailsModal` larger table text and generous row padding for `60+` readability.

---

## Phase 5: Keep Mitram Robot + Callback Modal Polish, QA & Deployment

- [ ] **5.1 Keep & align Mitram bottom-right tiny robot ([MitramRobotWidget.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/MitramRobotWidget.tsx))**
  - Ensure `MitramRobotWidget` stays fixed in the bottom-right corner on both `/` and `/plans` with larger readable text inside the chat bubble (`>= 15px–16px` for 60+ users).
  - Update quick prompts to reflect **18–45 Yuva Bharat**, **45–60 New India Mediclaim**, and **60+/65+ Senior cover**.
  - Remove inline `#policy-assistant` section from Home `/` if confirmed in `0.2`, keeping Mitram cleanly in the bottom-right widget.
- [ ] **5.2 Keep & update Callback Modal ([LeadCaptureModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/LeadCaptureModal.tsx))**
  - Auto-populate `age` (from `Individual` DOB or proposer `Self` DOB), `family_details` (all family members + DOBs + ages), and `product_interest` (the matched plan).
  - Preserve **explicit unchecked DPDP consent** (`dpdp_consent: true` required before submit).
- [ ] **5.3 Expand automated test coverage**
  - Backend: test Yuva Bharat & New India Mediclaim RAG retrieval, out-of-scope guardrails, and DOB-enriched lead handoff (`manage.py test aloha_api`).
  - Frontend ([aloha.test.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/tests/aloha.test.ts)): unit-test `dobMatcher.ts` across exact boundary ages (`17`, `18`, `45`, `46`, `60`, `65`, `72`), Individual vs. Family routing, invalid/future DOB rejection, single-`Self` enforcement, and `LeadCaptureModal` prefill formatting.
- [ ] **5.4 Senior-usability (`60+`) browser QA & live deployment**
  - Verify `npx next typegen`, `npm run typecheck`, `npm test`, and `npm run build:vinext`.
  - Test desktop (`1440px`) and mobile (`375px` — zero horizontal overflow, clean DOB entry, easy PDF links, Mitram robot chat, and callback submission).
  - Commit & push to GitHub, deploy permanent Cloudflare Worker (`npx cf auth login` + `npm run deploy:vinext` with `NEXT_PUBLIC_API_URL`) and hosted Django backend (`render.yaml` / Railway).
