"use client";

import { useState } from "react";
import { ArogyaSnapshot } from "@/components/ArogyaSnapshot";
import { Footer } from "@/components/Footer";
import { HeroMatcher } from "@/components/HeroMatcher";
import { Navbar } from "@/components/Navbar";
import { PlanDetailsModal } from "@/components/PlanDetailsModal";
import { PolicyGrid } from "@/components/PolicyGrid";
import type { PolicySummary } from "@/types/aloha";

export default function HomePage() {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicySummary | null>(null);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroMatcher onSelectPolicy={setSelectedPolicy} />
        <PolicyGrid onSelectPolicy={setSelectedPolicy} />
        <ArogyaSnapshot />
      </main>
      <Footer />
      <PlanDetailsModal
        policy={selectedPolicy}
        onClose={() => setSelectedPolicy(null)}
      />
    </div>
  );
}
