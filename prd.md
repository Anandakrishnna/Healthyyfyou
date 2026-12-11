ALOHA — Product Requirements Document
New India Assurance health insurance explainer platform · Draft v1
1. Overview
ALOHA is a web platform that explains New India Assurance health insurance in plain language, matches visitors to the right policy, and hands qualified leads to a licensed IRDAI Web Aggregator partner for actual sale and issuance. The platform itself never solicits or sells a policy — it informs, matches, and refers.
2. Background & business structure
• Co-founded with a partner who holds an IRDAI Web Aggregator License. That license holder's entity performs all regulated activity: price quoting at point of sale, solicitation, and policy issuance.
• ALOHA's role is lead-generation and AI-powered explanation only. Revenue to ALOHA is a referral fee paid by the licensed partner out of their insurer commission — not a direct insurance commission to ALOHA. This distinction must be reflected in every contract, invoice, and public-facing disclosure.
• Primary insurer: New India Assurance. Primary line: health insurance (Mediclaim family).
• Market wedge: New India's mainstream retail plans (e.g. Yuva Bharat Gold/Base) are already listed on major aggregators. The underserved gap is New India's niche and legacy health products — Arogya Sanjeevani, TOP-UP Mediclaim, Premier Mediclaim, Sixty Plus (senior citizen) Mediclaim, and Paripoorna Mediclaim Ayush Bima — which are rarely explained well or listed at all on comparison sites.
3. Goals
1.  Help visitors understand New India health products in plain language, including honest tradeoffs (lower premium and government backing vs. smaller hospital network and slower claims vs. top private insurers).
2.  Surface the niche products few other platforms explain, starting with Arogya Sanjeevani as the flagship product.
3.  Convert understanding into a qualified lead, handed to the licensed partner with zero friction.
4.  Build a reusable RAG knowledge base so adding new New India products later is a content task, not a rebuild.
4. Target audience
• Families in Kerala evaluating a first or additional health policy, often price-sensitive.
• Adults with elderly parents seeking senior-citizen-friendly cover (Sixty Plus).
• Households with an Ayurveda/Ayush treatment preference (Paripoorna Ayush Bima).
• People who already have a base policy and want to raise cover cheaply (TOP-UP).
• Mobile-first users; many will arrive via WhatsApp/social shares rather than search.
5. Flagship product reference data — Arogya Sanjeevani Policy
This is the first product the RAG knowledge base must be built against (source: newindia.co.in, UIN NIAHLIP25044V022425). All figures below are authoritative product facts, not estimates — the chatbot must answer from this data, not approximate it.
Attribute
Detail
Sum insured
₹50,000 to ₹10,00,000, in multiples of ₹50,000
Policy basis
Individual or Floater
Pre-acceptance medical check-up
Required above age 50, or for sum insured ≥ ₹5.5L. Relaxed to age 60 if ≥3 persons covered and at least one member is under 35
Room rent
Up to 2% of sum insured, max ₹5,000/day
ICU/ICCU charges
Up to 5% of sum insured, max ₹10,000/day
Family cover
Spouse, children, parents, and parents-in-law (dependents)
Cataract surgery
Up to 25% of sum insured, max ₹40,000
AYUSH treatment
100% of sum insured (Ayurveda, Yoga & Naturopathy, Unani, Siddha, Homeopathy)
Special conditions covered
HIV, Mental Illness, Genetic disorders
Cumulative bonus
5% per claim-free year, up to 50% max
Advanced treatments
Covered up to 50% of sum insured — includes robotic surgery, stereotactic radiosurgery, immunotherapy, stem cell therapy (haematopoietic, for bone marrow transplant), deep brain stimulation, oral chemotherapy, balloon sinuplasty, bronchial thermoplasty, and others
Dental treatment
Covered if due to disease or injury
Pre-hospitalisation
Covered up to 30 days before admission
Post-hospitalisation
Covered up to 60 days after discharge
Lifestyle disease loading
5% loading for pre-existing hypertension, diabetes, BMI >32
Co-pay
5% on every claim
Waiting period (general)
30 days
Waiting period (specific illnesses)
24 and 36 months depending on illness
Waiting period (pre-existing diseases)
36 months
Moratorium period
5 years, after which no claim can be rejected for non-disclosure/misrepresentation
Other insurers
No multiple policies from New India Assurance allowed on the same life
Premium payment
Installment facility available
6. Other products in scope (Phase 1 catalog)
• New India TOP-UP Mediclaim — extends cover above an existing base policy's deductible; cheapest way to raise total cover.
• New India Premier Mediclaim — higher-tier variant; detailed terms to be collected from partner before build.
• New India Sixty Plus Mediclaim — senior-citizen-focused; no upper age cap for renewal once enrolled.
• Paripoorna Mediclaim — Ayush Bima — dedicated Ayush-only cover; near-zero digital competition nationally, strong Kerala relevance.
Each product needs its own structured fact sheet (same table format as Section 5) before it enters the RAG knowledge base. Do not launch a product in the chatbot without a verified source document.
7. Chatbot specification — "MitramAI"
Name & persona: MitramAI (Malayalam/Sanskrit for "friend"). Tone: a knowledgeable friend explaining insurance over tea — plain language, no jargon, no sales pressure, willing to say "this plan isn't a great fit for you" when true.
Architecture: Retrieval-Augmented Generation.
1.  Source documents (official New India product pages/PDFs) are chunked and embedded into a vector store (Supabase pgvector).
2.  User's question or stated need is embedded and matched against relevant chunks.
3.  Claude API generates the answer grounded only in retrieved chunks — no answer should rely on general insurance knowledge not present in the source documents, to avoid misstating a specific policy term.
4.  Every factual claim about coverage, premium, or waiting period must be traceable to a specific product fact sheet (Section 5/6 tables).
Conversation flow:
1.  Greet, ask who the cover is for (self / parent / family / Ayush-specific need).
2.  Ask 2-4 qualifying questions (age, existing cover, budget range, special need).
3.  Recommend 1-3 matching products with plain-language reasoning.
4.  Proactively disclose one honest tradeoff (e.g. smaller hospital network vs. private insurers) — this is a brand commitment, not optional.
5.  Offer to show plan details or move to "Take this plan."
6.  On "Take this plan," collect name, phone, age, city — nothing more at this stage.
7.  Confirm handoff: "An IRDAI-licensed advisor will contact you."
Compliance boundaries (hard constraints):
• MitramAI never quotes a final binding premium or completes a sale — only the licensed partner does, after a human call.
• MitramAI never initiates outbound contact. It only responds within a session the user started (chat on the website). No outbound WhatsApp/SMS/voice solicitation in Phase 1.
• All recordings/chat logs retained per DPDP Act requirements; user data shared with the partner only after explicit "Take this plan" action.
8. UI/UX design specification
Design plan
Color (named tokens, light mode primary):
• --ink #16231F — near-black forest, primary text
• --paper #EFEEE6 — warm pale backdrop
• --accent #C9811F — warm marigold/turmeric, used only for primary actions (select plan, submit)
• --teal #2F6F62 — secondary accent, trust/calm, used for tags and selected states
• --rose #A84E36 — reserved for honest-tradeoff callouts only, never decorative
• --line rgba(22,35,31,0.14) — hairline borders
Dark mode remaps the same roles (paper→near-black #10140F, ink→#EDEEE8, accent brightened to #E2A33D) rather than inverting arbitrarily.
Type: Fraunces (serif) for headlines — gives editorial warmth appropriate to a trust-first health brand, avoids the generic SaaS sans-only look. Inter (sans) for body and UI chrome, since legibility at small sizes matters for a mixed-age, mobile-heavy audience. Two families only, clearly distinct roles.
Layout: Single-column, left-aligned, max content width ~640px (keeps line length under 80 characters, important for an audience including older readers). Linear flow matches the real user journey — landing → explain → compare → detail → commit → confirm — rather than a dashboard-style grid, because the product is a guided conversation, not a browsing tool.
Principles specific to this brief (not generic defaults):
• Avoid the cliché AI-generated palette (warm cream + terracotta near #D97757) — ALOHA uses teal + marigold instead, rooted in Kerala visual language (temple gold, Ayurveda greens) rather than a generic "trustworthy fintech" look.
• Numbered steps are earned here — the user journey genuinely is sequential (explain → match → decide → confirm), unlike decorative 01/02/03 markers.
• One orchestrated motion moment on load (staggered hero reveal) rather than scattered hover/fade effects on every element.
• The honest-tradeoff callout (rose-bordered) is a structural, recurring UI pattern — not a one-off disclaimer — reinforcing the brand's differentiation on transparency.
• Plan cards use a left accent border (teal for standard, marigold for niche/underserved products) instead of uniform drop-shadow card-kit styling, so the niche products are visually distinguishable as the platform's actual differentiator.
Accessibility & quality floor
• Responsive to mobile-first (primary usage channel for this audience).
• Visible keyboard focus states on all interactive elements.
• prefers-reduced-motion respected — all entrance/typewriter animation disabled for users who request it.
• Minimum 16px body text; room for larger-text mode given older users in the Sixty Plus audience segment.
9. Technical architecture
• Frontend: React or server-rendered HTML/CSS (team's existing skill set). Single-page guided flow per Section 8 layout.
• Backend: Django (team's existing skill set).
• Vector store / DB: Supabase (Postgres + pgvector extension), already in team's toolkit.
• LLM: Claude API for RAG-grounded answer generation.
• Lead storage: Supabase table — name, phone, age, city, product_interest, status, created_at.
• Lead handoff: automated notification (email or WhatsApp message) to the licensed partner on new lead; simple shared dashboard optional for Phase 2.
• Hosting: frontend on Vercel or similar; backend on Render/Railway; custom domain under the platform's dedicated business email/account.
10. Success metrics (Phase 1)
• Number of chatbot sessions started.
• % of sessions reaching "Take this plan."
• Number of leads handed to partner.
• % of leads the partner successfully converts to an issued policy (the number that actually generates referral revenue).
• Qualitative: does the honest-tradeoff disclosure correlate with higher or lower conversion — tells us whether transparency is helping or hurting trust.
11. Out of scope (Phase 1)
• Outbound voice or WhatsApp solicitation (deferred — compliance-heavy).
• Online payment / policy issuance on ALOHA itself (remains with licensed partner).
• Insurers other than New India Assurance.
• Multi-language UI beyond English (Malayalam content/voice can be a Phase 2 addition once English flow is validated).
12. Open items before build starts
• Written referral-fee agreement with the licensed partner (amount/percentage, definition of "qualified lead," payout trigger).
• Verified fact sheets (Section 6 format) for TOP-UP, Premier, Sixty Plus, and Paripoorna Ayush Bima, sourced directly from the partner or newindia.co.in.
• Final domain name and dedicated business email setup.
• Logo/visual identity beyond the design token system above.
