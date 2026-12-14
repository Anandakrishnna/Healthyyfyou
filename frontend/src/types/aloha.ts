export type ProductCategory = "retail" | "group" | "rider";

export type InsuranceCategory =
  | "broad"
  | "topup"
  | "specific"
  | "group"
  | "legacy"
  | "rider";

export interface CategoryMeta {
  id: InsuranceCategory;
  title: string;
  subtitle: string;
  description: string;
  accent: "teal" | "accent" | "slate";
}

export interface PolicyFactRow {
  attribute: string;
  detail: string;
}

export interface PolicySummary {
  id: number;
  slug: string;
  name: string;
  uin?: string;
  officialUrl: string;
  pdfUrl?: string;
  pdfLabel?: string;
  category: ProductCategory;
  insuranceCategory: InsuranceCategory;
  isFeatured?: boolean;
  tagline: string;
  bestFor: string;
  keyHighlights: string[];
  keyLimitation: string;
  facts: PolicyFactRow[];
}

export interface LocalPdfDoc {
  filename: string;
  title: string;
  sizeLabel: string;
  url: string;
}

export interface LeadCapturePayload {
  name: string;
  phone: string;
  age?: number;
  dob?: string;
  city: string;
  product_interest: string;
  family_details?: string;
  session_id?: string | null;
  dpdp_consent: boolean;
}

export interface LeadCaptureResponse {
  lead_id: number | null;
  status: string;
  partner_notified: boolean;
  confirmation: string;
}

export type FunnelEventName =
  | "session_started"
  | "qualifying_answered"
  | "plan_recommended"
  | "tradeoff_viewed"
  | "take_plan_clicked"
  | "lead_submitted";

export interface ChatApiResponse {
  session_id: string;
  reply: string;
  step: number;
  recommended_products: string[];
  tradeoff_note: string | null;
  ready_for_handoff: boolean;
  guardrail_triggered: string | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedProducts?: string[];
  tradeoffNote?: string | null;
  readyForHandoff?: boolean;
}
