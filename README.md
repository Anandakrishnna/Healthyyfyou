# Healthyyfyou

Plain-language **New India Assurance** health insurance explainer, category-first policy catalog, grounded RAG assistant (**MitramAI**), and DPDP-consented lead handoff platform.

> **Regulatory scope:** Healthyyfyou informs visitors, compares verified policy limits and honest trade-offs upfront, and passes consented callback requests to an **IRDAI-licensed partner** for exact premium quotes and policy issuance. Healthyyfyou does not quote binding premiums or sell policies directly.

---

## Product Flow

### 1. Guided Discovery (`/` Home Page)

```mermaid
flowchart TD
    A["Visitor lands on Home (/)"] --> B["Hero Quick Match<br/>Just Me · My Family · Mom & Dad (60+) · Boost Cover"]
    A --> C["Policy Guidelines<br/>Checklist & Arogya Sanjeevani UIN NIAHLIP25044V022425"]
    A --> D["MitramAI Q&A<br/>POST /api/chat/ (7-step RAG state machine)"]
    A --> E["Explore All Plans & PDFs (/plans)<br/>6 Insurance Categories → 38 Plans & Riders"]

    B --> F["PlanDetailsModal<br/>Limits, Waiting Periods, Honest Trade-Off"]
    D --> F
    E --> F

    F --> G["LeadCaptureModal (Take This Plan / Talk to Advisor)<br/>Name · Phone · Age · City · Family Members · DPDP Consent"]
    D -->|"Take this plan"| G

    G -->|"POST /api/leads/"| H["Supabase public.leads + Analytics Funnel"]
    H --> I["Partner Alert<br/>Webhook retry + SMTP email"]
    I --> J["Confirmation: IRDAI-licensed advisor will contact you"]
```

1. **Quick Match (`HeroMatcher`)**: Visitors choose who they are protecting (`Just Me`, `My Family`, `Mom & Dad (60+)`, or `Boost Existing Cover`) and immediately see a matched plan (`Arogya Sanjeevani Policy`, `Premier Mediclaim Policy`, `New India Sixty Plus Mediclaim Policy`, or `New India TOP-UP Mediclaim`) with verified highlights and trade-offs.
2. **Featured Plans & Inspection (`PolicyGrid` + `PlanDetailsModal`)**: Opens plain-language terms (sum insured, room rent/ICU caps, waiting periods, co-pay, exclusions, and official New India Assurance URLs).
3. **Policy Guidelines (`ArogyaSnapshot`)**: Explains key pre-purchase checks alongside verified `Arogya Sanjeevani Policy` (`NIAHLIP25044V022425`) benchmark figures.
4. **MitramAI Policy Q&A (`PolicyAssistantSection` -> `POST /api/chat/`)**:
   - Retrieves grounded chunks from Supabase `pgvector` (`match_policy_chunks`) or local markdown policy sheets in `data/policies/`.
   - Tracks a 7-step `ConversationState` (`step 1..7`) from need discovery through verified trade-off disclosure to advisor handoff.
   - Enforces compliance guardrails: politely declines out-of-scope insurers, refuses exact binding quotes/online sale promises, and discloses at least one verified trade-off per recommendation.
   - Provides quick actions to inspect recommended plans or click **Take This Plan**.
5. **Category-First Catalog & PDFs (`/plans`)**:
   - Displays **6 insurance categories** first (`Broad Hospitalisation`, `Threshold & Top-Up`, `Specific Conditions`, `Group, Bank & Schemes`, `Legacy Policies`, `Optional Riders & Add-ons`).
   - Selecting a category reveals the policies/riders beneath it across **38 New India Assurance policies and riders** (sourced from [NIHP.md](NIHP.md) and [prd.md](prd.md)), alongside official brochures and uploaded PDFs served via `/api/pdfs/<filename>`.
6. **Lead Capture & Partner Handoff (`LeadCaptureModal` -> `POST /api/leads/`)**:
   - Collects **Plan of Interest**, **Full Name**, **Mobile Number**, **Age**, **City**, **Family Members to Cover** (`Self`, `Spouse`, `Children`, `Parents`, `Parents-in-Law` + member notes), and **explicit DPDP consent**.
   - Stores the lead in Supabase (`public.leads`), records funnel telemetry (`public.analytics_events`), and notifies the licensed partner via `PARTNER_WEBHOOK_URL` (with retry) and/or SMTP email (`PARTNER_NOTIFY_EMAIL`).

---

## Architecture & Repository Structure

```text
Healthyyfyou/
├── frontend/                   # Next.js 15 / React 19 / Tailwind CSS v4 + Cloudflare vinext
│   ├── src/
│   │   ├── app/                # App Router pages (/ , /plans, /api/pdfs/[filename])
│   │   ├── components/         # Navbar, HeroMatcher, PolicyGrid, ArogyaSnapshot,
│   │   │                       # PolicyAssistantSection, PlanDetailsModal, LeadCaptureModal, etc.
│   │   ├── data/               # 38-policy catalog & category metadata (phase1Policies.ts)
│   │   └── lib/                # API client (api.ts) & local PDF helper (policyPdfs.ts)
│   ├── tests/                  # Frontend catalog, API client & CSS accessibility tests
│   ├── cloudflare.config.ts    # Cloudflare Workers configuration (vinext)
│   ├── vite.config.ts          # Vite + @cloudflare/vite-plugin build config
│   └── vercel.json             # Optional Vercel headers & Next.js config
├── backend/                    # Django + Django REST Framework API
│   ├── aloha_project/          # Django settings, WSGI, root URL config (/api/)
│   ├── aloha_api/              # RAG engine (rag.py), ingestion (knowledge.py),
│   │                           # products.py, store.py, notifications.py, views.py, tests
│   ├── scripts/                # Policy markdown chunking & embedding script (ingest_policies.py)
│   ├── supabase/migrations/    # Postgres + pgvector schema, family_details, KPI views
│   ├── Procfile                # Gunicorn startup command for Railway/Heroku-style hosts
│   └── render.yaml             # Render Web Service Blueprint
├── data/policies/              # Verified product sheets (5 Phase-1 markdown sources)
├── prd.md                      # Product Requirements Document
├── NIHP.md                     # Reference catalog of 38 New India Assurance policies & riders
└── task.md                     # Execution roadmap and verification checklist
```

---

## Backend REST API

All routes are served under `/api/`:

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/health/` | `GET` | Service status & Supabase connectivity (`?check_db=true`) |
| `/api/products/` | `GET` | List Phase-1 verified plans and honest trade-offs |
| `/api/products/<slug>/` | `GET` | Retrieve full structured terms for a single plan |
| `/api/chat/` | `POST` | MitramAI RAG turn (`message`, optional `session_id`; throttled `30/minute`) |
| `/api/leads/` | `POST` | DPDP-consented lead capture + partner alert (`10/minute`) |
| `/api/events/` | `POST` | Track client funnel events (`tradeoff_viewed`, `take_plan_clicked`) |
| `/api/metrics/` | `GET` | Read Supabase KPI views (`phase1_funnel_metrics`, `tradeoff_conversion_metrics`, `lead_status_breakdown`) |

---

## Local Development

### 1. Backend (Django API)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env   # Fill in Supabase, Anthropic, Embedding, and Partner secrets
```

Verify knowledge chunking and start the API server:

```powershell
.\.venv\Scripts\python.exe scripts\ingest_policies.py --dry-run
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

> With Supabase populated, run `ingest_policies.py` without `--dry-run` to upsert `policy_chunks` vectors after applying the SQL migrations in `backend/supabase/migrations/`.

### 2. Frontend (Next.js / Cloudflare `vinext`)

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local   # NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
npm run dev                         # Next.js dev server (http://localhost:3000)
# or: npm run dev:vinext            # Vite/vinext preview dev server (http://localhost:3001)
```

---

## Verification & Tests

Run from the repository root (`Healthyyfyou/`):

```powershell
# Backend unit, RAG compliance, and end-to-end funnel integration tests (23 tests)
.\backend\.venv\Scripts\python.exe .\backend\manage.py test aloha_api --settings=aloha_project.settings

# Frontend typegen, TypeScript check, unit tests (7 tests), and Cloudflare production build
cd frontend
npx next typegen
npm run typecheck
npm test
npm run build:vinext
```

---

## Production Deployment

1. **Supabase**: Apply migrations in `backend/supabase/migrations/` (`20261211000001_init_aloha.sql`, `20261211000002_lead_family_details.sql`, `20261211000003_analytics_kpis.sql`) and run `backend/scripts/ingest_policies.py`.
2. **Backend (Render / Railway)**: Deploy `backend/` using [render.yaml](backend/render.yaml) or [Procfile](backend/Procfile) with `DJANGO_DEBUG=False`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`, `EMBEDDING_API_KEY`, and partner webhook/SMTP vars.
3. **Frontend (Cloudflare Workers via `vinext`)**:
   ```powershell
   cd frontend
   npx cf auth login
   $env:NEXT_PUBLIC_API_URL="https://<your-backend-domain>"
   npm run deploy:vinext
   ```
   *(Static PDFs intended for Cloudflare Workers should be placed under `frontend/public/` alongside [favicon.ico](frontend/public/favicon.ico).)*
