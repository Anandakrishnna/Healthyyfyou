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

- [x] **2.1 Create authoritative policy source files (`data/policies/`)**
  - Added [arogya-sanjeevani.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/arogya-sanjeevani.md) with the exact Section 5 attribute table, UIN `NIAHLIP25044V022425`, eligibility notes, and honest tradeoffs.
  - Added grounded fact sheets from [prd.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/prd.md) and [NIHP.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/NIHP.md) for [top-up-mediclaim.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/top-up-mediclaim.md), [premier-mediclaim.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/premier-mediclaim.md), [sixty-plus-mediclaim.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/sixty-plus-mediclaim.md), and [paripoorna-ayush-bima.md](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/data/policies/paripoorna-ayush-bima.md) (noting CGHS exclusivity and CIS verification gates).
- [x] **2.2 Build ingestion & embedding script (`backend/scripts/ingest_policies.py`)**
  - Implemented intact row-preserving Markdown parser and embedding client in [knowledge.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/knowledge.py) and idempotent Supabase upsert + `--dry-run` CLI in [ingest_policies.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/scripts/ingest_policies.py) (parsed 65 chunks in `--dry-run`; run without `--dry-run` once `EMBEDDING_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are set in `backend/.env`).
- [x] **2.3 Implement MitramAI RAG & conversation state machine (`backend/aloha_api/rag.py`)**
  - Implemented `retrieve_policy_chunks` (Supabase `match_policy_chunks` RPC with offline local fallback), 7-step `ConversationState` progression, compliance guardrails (no binding quotes, New India Assurance scope only, mandatory honest tradeoff), and Claude API grounded generation in [rag.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/rag.py).
- [x] **2.4 RAG accuracy & compliance test suite**
  - Added 10 RAG, ingestion, retrieval, state-machine, and compliance tests in [test_rag.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/test_rag.py) (12/12 total `aloha_api` tests passing).

---

## Phase 3: Django Backend API & Partner Lead Handoff

- [x] **3.1 Configure Django project (`backend/aloha_project/`)**
  - Updated [settings.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_project/settings.py) with `LocMemCache`, DRF scoped throttling (`chat: 30/minute`, `leads: 10/minute`), structured `aloha_api` logging, and SMTP email configuration.
- [x] **3.2 Build REST endpoints (`backend/aloha_api/`)**
  - Implemented `GET /api/health/`, `GET /api/products/`, `GET /api/products/<slug>/`, `POST /api/chat/`, `POST /api/leads/`, and `POST /api/events/` across [views.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/views.py), [urls.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/urls.py), [serializers.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/serializers.py), [products.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/products.py), and [store.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/store.py).
- [x] **3.3 Implement automated partner handoff notification**
  - Implemented webhook (with retry) and SMTP email notifications in [notifications.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/notifications.py), recording `partner_notified_at` in Supabase without blocking lead capture on delivery errors.
- [x] **3.4 Backend unit & integration tests (`backend/aloha_api/tests.py`)**
  - Expanded [tests.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/tests.py) to cover product endpoints, chat session persistence, DPDP consent & Indian mobile validation, mocked webhook/email partner notifications, and analytics events (21/21 backend tests passing).

---

## Phase 4: Frontend Guided Flow & Design System (`frontend/`)

- [x] **4.1 Design tokens, typography & accessibility foundation**
  - Loaded `Fraunces` + `Inter` via `next/font/google` in [layout.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/layout.tsx).
  - Configured crisp white palette (`--paper: #ffffff`, `--surface: #f7faf9`, `--ink: #172722`, `--teal: #1f7a68`, `--accent: #e08e26`, `--rose: #b8563c`), `16px` base body text, `:focus-visible` outlines, and `prefers-reduced-motion` in [globals.css](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/globals.css).
- [x] **4.2 Guided user journey, full catalog & live API wiring**
  - **Home & Quick Match ([HeroMatcher.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/HeroMatcher.tsx))**: Full-width introduction + interactive Quick Match selector (`Just Me`, `My Family`, `Mom & Dad (60+)`, `Boost Existing Cover`).
  - **Plans, Categories & PDFs ([page.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/app/plans/page.tsx), [PlansPageClient.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlansPageClient.tsx), [PolicyGrid.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyGrid.tsx))**: Dedicated `/plans` page with Policy PDF Library (`/api/pdfs/[filename]` reading `assets/`) and category-first drill-down across all 38 New India Assurance policies & riders.
  - **Guided Policy Q&A ([PolicyAssistantSection.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PolicyAssistantSection.tsx))**: Wired to live `POST /api/chat/` with quick-question chips, grounded replies, honest-tradeoff callouts, and `"Take This Plan"` transition.
  - **Key Terms & Lead Handoff ([PlanDetailsModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/PlanDetailsModal.tsx), [LeadCaptureModal.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/LeadCaptureModal.tsx), [Footer.tsx](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/src/components/Footer.tsx))**: Full attribute modal, name + family details + phone + DPDP consent form wired to `POST /api/leads/` & `POST /api/events/`, exact confirmation text (*"An IRDAI-licensed advisor will contact you."*), and regulatory disclosures.
- [x] **4.3 Frontend component & accessibility tests (`frontend/tests/`)**
  - Added [aloha.test.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/tests/aloha.test.ts) covering all 38 catalog entries across 6 categories, Arogya Sanjeevani verified UIN/facts, `api.ts` lead/chat/events error handling, and CSS accessibility rules (`npm test`: 7/7 passing).

---

## Phase 5: End-to-End QA, Metrics & Deployment

- [x] **5.1 End-to-end verification (automated API + frontend suite)**
  - Added end-to-end funnel test (`chat` -> `tradeoff_viewed` -> `Take this plan` -> `leads` handoff with `family_details`) in [tests.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/tests.py) (23/23 backend tests and 7/7 frontend tests passing; verified live `/api/chat/` and `/api/metrics/` on localhost).
  - *Note*: Manual mobile-viewport (~375px) & live Supabase-connected browser walkthrough remains open once `backend/.env` keys are populated.
- [x] **5.2 Phase 1 analytics & conversion tracking verification**
  - Applied [20261211000003_analytics_kpis.sql](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/supabase/migrations/20261211000003_analytics_kpis.sql) (`add_analytics_kpi_views`) to Supabase `gcyfrlrvfwdmnaxcethx` (`phase1_funnel_metrics`, `tradeoff_conversion_metrics`, `lead_status_breakdown`, all `security_invoker = true`), and exposed `GET /api/metrics/` in [views.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_api/views.py).
- [ ] **5.3 Production deployment**
  - [x] Added production deployment configs: Cloudflare Workers via `vinext` ([cloudflare.config.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/cloudflare.config.ts), [vite.config.ts](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/vite.config.ts)), plus [vercel.json](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/frontend/vercel.json), [Procfile](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/Procfile), [render.yaml](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/render.yaml), and HTTPS/proxy security settings in [settings.py](file:///c:/Users/anandakrishna/Documents/Healthyyfyou/backend/aloha_project/settings.py).
  - [x] Deployed frontend preview to Cloudflare Workers (`https://healthyyfyou.narrow-magazine-a45.workers.dev` via temporary 60-minute account).
  - [ ] Authenticate permanent Cloudflare account (`npx cf auth login` or claim temporary Worker), deploy `backend/` to **Render** / **Railway** with live `backend/.env` secrets, redeploy `frontend/` with `NEXT_PUBLIC_API_URL` set to the live backend URL, and run post-deploy Lighthouse mobile audit.
