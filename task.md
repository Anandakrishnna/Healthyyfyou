# ALOHA — Step-by-Step Execution Plan

> Derived from [prd.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/prd.md) and cross-checked against [NIHP.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/NIHP.md).
> Platform role: Plain-language New India Assurance health insurance explainer, AI-guided matcher (**MitramAI**), and DPDP-compliant lead handoff to a licensed IRDAI Web Aggregator partner (zero direct quoting, solicitation, or issuance).

---

## Pre-Build Blockers & Verification (Section 12 + Cross-Check)

- [ ] **0.1 Legal & partner alignment**
  - Finalize written referral-fee agreement with the IRDAI Web Aggregator partner (qualified-lead definition, payout trigger, invoice/contract wording confirming referral fee vs. direct commission).
  - Obtain partner entity details and official disclosure text for footer, chat, and lead-consent UI.
  - Lock final domain name, dedicated business email, and brand logo/wordmark.
- [ ] **0.2 Verify Phase 1 product fact sheets (hard gate before RAG ingestion)**
  - Use Section 5 data as the authoritative baseline for **Arogya Sanjeevani Policy** (`UIN: NIAHLIP25044V022425`).
  - Collect and verify structured fact sheets (same attribute-detail table format as Section 5) from `newindia.co.in` CIS/prospectus/partner for:
    - **New India TOP-UP Mediclaim** (confirm threshold options ₹5L/₹8L, SI combos, aggregate vs. per-claim deductible rules)
    - **New India Premier Mediclaim** (confirm Plan A/B ₹15L–₹1Cr limits, room/ICU caps, Critical Care Benefit terms)
    - **New India Sixty Plus Mediclaim** (confirm entry age 60+, ₹2L/₹3L/₹5L SI bands, attendant benefit caps, co-pay, underwriting/screening)
    - **Paripoorna Mediclaim — Ayush Bima** *(Critical discrepancy check: [NIHP.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/NIHP.md) notes this plan is exclusive to serving/retired CGHS beneficiaries and eligible family, whereas [prd.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/prd.md) targets general Kerala Ayurveda-preferring households; note that Arogya Sanjeevani already covers AYUSH inpatient up to 100% SI. Confirm eligibility in official CIS before exposing to retail visitors.)*
- [ ] **0.3 Define honest-tradeoff copy per product**
  - Author at least one verified, plain-language honest tradeoff per Phase 1 policy (e.g., smaller cashless hospital network / slower claim turnaround vs. top private insurers, 5% co-pay & room-rent sub-limits on Arogya Sanjeevani, CGHS-only restriction if applicable on Paripoorna).

---

## Phase 1: Workspace Recovery & Infrastructure Setup

- [x] **1.1 Restore / scaffold codebase skeleton**
  - *Note: Source directories (`backend/aloha_project`, `backend/aloha_api`, `frontend/src`) are currently empty on disk; recreate clean project files matching the existing `frontend/package-lock.json` (Next.js 15, React 19, Tailwind CSS v4, TypeScript, Lucide) and `backend/.venv` (Python 3.14 / Django).*
  - Scaffold `frontend/package.json`, `tsconfig.json`, `next.config.ts`, and `src/` structure.
  - Scaffold `backend/requirements.txt`, `backend/manage.py`, `aloha_project/`, `aloha_api/`, `scripts/`, and `.env.example` (never commit `.env`).
- [x] **1.2 Provision Supabase database & `pgvector`**
  - [x] Author migration SQL in [backend/supabase/migrations/20261211000001_init_aloha.sql](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/supabase/migrations/20261211000001_init_aloha.sql) (`pgvector` in `extensions`, `policy_chunks`, `match_policy_chunks` RPC, `chat_sessions`, `chat_messages`, `leads`, `analytics_events`, `phase1_funnel_metrics` view, indexes, and strict RLS).
  - [x] Restored Supabase project `gcyfrlrvfwdmnaxcethx` (`https://gcyfrlrvfwdmnaxcethx.supabase.co`) and applied the `init_aloha` migration.
- [x] **1.3 Configure secrets & environment variable templates**
  - Backend template created in [backend/.env.example](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/.env.example) (`ANTHROPIC_API_KEY`, embedding config, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DJANGO_SECRET_KEY`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, partner notification credentials).
  - Frontend template created in [frontend/.env.example](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/.env.example) (`NEXT_PUBLIC_API_URL`).

---

## Phase 2: RAG Knowledge Base & MitramAI Engine

- [ ] **2.1 Create authoritative policy source files (`data/policies/`)**
  - Add `data/policies/arogya-sanjeevani.md` containing the exact Section 5 attribute table, UIN `NIAHLIP25044V022425`, eligibility notes, and honest tradeoffs.
  - Add verified `.md` fact sheets for TOP-UP, Premier, Sixty Plus, and Paripoorna Ayush Bima (only after Step 0.2 verification).
- [ ] **2.2 Build ingestion & embedding script (`backend/scripts/ingest_policies.py`)**
  - Parse each structured fact sheet (preserving attribute-value pairs intact so numbers like room rent `2% / max ₹5,000/day` or PED `36 months` never split mid-row).
  - Attach strict metadata (`product_slug`, `uin`, `attribute`, `verified_source`).
  - Generate embeddings and perform idempotent upsert into Supabase `policy_chunks`.
- [ ] **2.3 Implement MitramAI RAG & conversation state machine (`backend/aloha_api/rag.py`)**
  - Query embedding + Supabase `match_policy_chunks` retrieval (top-k with metadata/product awareness).
  - System prompt enforcing MitramAI persona & hard compliance guardrails:
    - Tone: knowledgeable friend over tea — plain language, zero jargon, zero sales pressure.
    - Strict grounding: answer **only** from retrieved chunks; explicitly say when a term isn't in verified docs.
    - Hard prohibitions: never quote a binding premium, never complete/imply a sale, never initiate outbound contact.
    - Mandatory honesty: include at least one honest tradeoff whenever recommending a product.
  - Implement 7-step guided conversation state machine:
    1. Greet & ask who cover is for (`self` / `parent` / `family` / `ayush`).
    2. Ask 2–4 qualifying questions (`age`, `existing_cover`, `budget_range`, `special_need`).
    3. Recommend 1–3 matching products with plain-language reasoning.
    4. Proactively disclose one honest tradeoff (structural, mandatory).
    5. Offer plan details view or `"Take this plan"` transition.
    6. Trigger minimal 4-field capture (`name`, `phone`, `age`, `city`).
    7. Confirm handoff: *"An IRDAI-licensed advisor will contact you."*
- [ ] **2.4 RAG accuracy & compliance test suite**
  - Test against all 20+ Section 5 Arogya Sanjeevani attributes (exact figures for SI, room rent, ICU, cataract, AYUSH, modern treatments, co-pay, waits, moratorium, medical check-up age relaxation).
  - Test out-of-scope queries (other insurers, binding premium requests, unverified products) to ensure safe refusal/grounding.

---

## Phase 3: Django Backend API & Partner Lead Handoff

- [ ] **3.1 Configure Django project (`backend/aloha_project/`)**
  - Set up `settings.py`, `urls.py`, DRF, CORS headers, request logging, and rate limiting on `/api/chat/` and `/api/leads/`.
- [ ] **3.2 Build REST endpoints (`backend/aloha_api/`)**
  - `GET /api/health/` — verify app + Supabase connectivity.
  - `GET /api/products/` & `GET /api/products/<slug>/` — return verified Phase 1 products, badge type (`standard` vs `niche`), structured fact-sheet table, and honest-tradeoff callout.
  - `POST /api/chat/` — create/resume `chat_sessions`, persist user & assistant messages in `chat_messages`, invoke `rag.py`, return grounded text, current conversation step, recommended product slugs, tradeoff callout, and `ready_for_handoff` flag.
  - `POST /api/leads/` — validate `name`, `phone` (Indian mobile format), `age`, `city`, `product_interest`, `session_id`, and required `dpdp_consent = true`; save to Supabase `leads`; mark `chat_sessions.converted_to_lead = true`.
  - `POST /api/events/` — record funnel events (`session_started`, `tradeoff_viewed`, `take_plan_clicked`, `lead_submitted`).
- [ ] **3.3 Implement automated partner handoff notification**
  - On new lead creation, send immediate structured alert (email or WhatsApp notification as configured with partner) containing lead `name`, `phone`, `age`, `city`, `product_interest`, and timestamp.
  - Record `partner_notified_at` (with retry/error logging so lead capture never silently fails).
- [ ] **3.4 Backend unit & integration tests (`backend/aloha_api/tests.py`)**
  - Verify serializer validation, DPDP consent requirement, lead creation + mocked partner notification, and chat session state transitions.

---

## Phase 4: Frontend Guided Flow & Design System (`frontend/`)

- [ ] **4.1 Design tokens, typography & accessibility foundation**
  - Load `Fraunces` (serif headings) and `Inter` (body/UI chrome) via `next/font/google` in `src/app/layout.tsx`.
  - Define CSS custom properties in `src/app/globals.css`:
    - Light primary: `--ink: #16231F`, `--paper: #EFEEE6`, `--accent: #C9811F`, `--teal: #2F6F62`, `--rose: #A84E36`, `--line: rgba(22,35,31,0.14)`.
    - Dark mode remapping: `--paper: #10140F`, `--ink: #EDEEE8`, `--accent: #E2A33D`.
  - Enforce single-column, left-aligned container (`max-width: 640px`), `>= 16px` base body size, optional larger-text accessibility toggle (for Sixty Plus users), visible keyboard focus states, and `@media (prefers-reduced-motion: reduce)` disabling all entrance/typewriter animations.
- [ ] **4.2 Single-page linear user journey (`landing → explain → compare → detail → commit → confirm`)**
  - **Step 1 — Landing / Hero**: One orchestrated staggered reveal on load; plain-language intro to New India's overlooked health plans; clear "Explainer & Referral Partner — Not an Insurer" banner; primary marigold CTA to start with MitramAI or browse plans.
  - **Step 2 — MitramAI Guided Chat**:
    - Mobile-first chat panel with clickable quick-reply chips for Step 1–2 qualifying questions (`Self`, `Parents`, `Family`, `Ayurveda/AYUSH`, age, existing cover, budget).
    - Renders grounded responses, recommended policy chips, and a direct `"Take this plan"` button.
  - **Step 3 — Compare & Plan Cards**:
    - Distinct left accent borders: `--teal` (`#2F6F62`) for standard plans, `--accent` (`#C9811F`) marigold for niche/underserved plans (TOP-UP, Sixty Plus, Paripoorna).
    - Recurring structural **Honest Tradeoff callout** (`--rose` `#A84E36` border) on every plan and recommendation.
  - **Step 4 — Plan Detail View**:
    - Clean attribute-detail table matching Section 5 format (showing exact caps, waiting periods, co-pay, and UIN source attribution).
  - **Step 5 — "Take this plan" Lead Capture**:
    - Minimal 4-field form (`Name`, `Phone`, `Age`, `City`) pre-filled where known from chat, plus explicit DPDP consent checkbox stating data is shared with the IRDAI-licensed partner only on submission.
  - **Step 6 — Handoff Confirmation**:
    - Display exact confirmation message: *"An IRDAI-licensed advisor will contact you."* + summary of selected plan and partner contact expectations.
  - **Footer**: Persistent IRDAI Web Aggregator partner attribution, referral-model disclosure, and DPDP data-retention notice.
- [ ] **4.3 Frontend component & accessibility tests (`frontend/tests/`)**
  - Test guided flow transitions, `"Take this plan"` validation & DPDP consent guard, larger-text toggle, keyboard tab order, and reduced-motion behavior.

---

## Phase 5: End-to-End QA, Metrics & Deployment

- [ ] **5.1 End-to-end verification**
  - Walk through full flow in mobile viewport (~375px, WhatsApp in-app browser target) and desktop:
    1. Start MitramAI session -> answer qualifying questions -> get Arogya Sanjeevani recommendation.
    2. Verify exact Section 5 numbers in answer & plan table + presence of rose-bordered honest tradeoff.
    3. Click `"Take this plan"` -> submit lead -> confirm Supabase `leads` row, `analytics_events`, and partner notification receipt.
- [ ] **5.2 Phase 1 analytics & conversion tracking verification**
  - Create Supabase SQL views/queries for Section 10 KPIs:
    - Chatbot sessions started
    - `%` of sessions reaching `"Take this plan"`
    - Leads handed to partner
    - Tradeoff-viewed vs. conversion correlation
    - Partner policy-issuance feedback tracking (`leads.status = 'issued'`)
- [ ] **5.3 Production deployment**
  - Deploy `frontend/` to **Vercel** with production `NEXT_PUBLIC_API_URL` and custom domain.
  - Deploy `backend/` to **Render** or **Railway** with Gunicorn, production CORS, HTTPS, and verified Supabase/Claude keys.
  - Run post-deploy smoke test + Lighthouse mobile audit (performance, accessibility >= 95, contrast & font-size checks).
