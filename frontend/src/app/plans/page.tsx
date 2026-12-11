import { PlansPageClient } from "@/components/PlansPageClient";
import type { CategoryFilter } from "@/components/PolicyGrid";
import { getLocalPolicyPdfs } from "@/lib/policyPdfs";

export const dynamic = "force-dynamic";

const VALID_CATEGORIES = new Set<Exclude<CategoryFilter, null>>([
  "all",
  "broad",
  "topup",
  "specific",
  "group",
  "legacy",
  "rider",
]);

export default async function PlansPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolvedParams = await searchParams;
  const candidate = resolvedParams.category as Exclude<CategoryFilter, null> | undefined;
  const initialCategory: CategoryFilter =
    candidate && VALID_CATEGORIES.has(candidate) ? candidate : null;

  const localPdfs = getLocalPolicyPdfs();

  return (
    <PlansPageClient
      initialCategory={initialCategory}
      localPdfs={localPdfs}
    />
  );
}
