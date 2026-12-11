export type ProductTier = "standard" | "niche";

export interface PolicyFactRow {
  attribute: string;
  detail: string;
}

export interface PolicySummary {
  slug: string;
  name: string;
  uin?: string;
  officialUrl: string;
  tier: ProductTier;
  tagline: string;
  bestFor: string;
  keyHighlights: string[];
  keyLimitation: string;
  facts: PolicyFactRow[];
}
