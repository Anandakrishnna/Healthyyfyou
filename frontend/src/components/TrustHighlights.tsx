import { CalendarCheck2, FileCheck2, ShieldCheck, UserCheck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Public-Sector Backing",
    detail: "New India Assurance policies explained in clear everyday English.",
  },
  {
    icon: CalendarCheck2,
    title: "Simple DOB Matching",
    detail: "Instant age routing across 18–45, 45–60, and 60 & 65+ plans.",
  },
  {
    icon: FileCheck2,
    title: "Direct Official PDFs",
    detail: "Open official brochures and verified term tables before buying.",
  },
  {
    icon: UserCheck,
    title: "Consent-First Advice",
    detail: "No cold calls—an IRDAI-licensed advisor calls only if you ask.",
  },
];

export function TrustHighlights() {
  return (
    <section
      aria-label="Why Healthyyfyou"
      className="w-full border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10 lg:py-10">
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--teal)] shadow-2xs border border-[var(--line)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-[var(--ink)]">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-sm leading-relaxed text-[var(--muted)]">
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
