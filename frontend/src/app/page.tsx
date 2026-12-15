"use client";

import { useState } from "react";
import { ArogyaSnapshot } from "@/components/ArogyaSnapshot";
import { Footer } from "@/components/Footer";
import { HeroMatcher, type LeadPrefillContext } from "@/components/HeroMatcher";
import { LeadCaptureModal } from "@/components/LeadCaptureModal";
import { INITIAL_MITRAM_MESSAGE } from "@/components/MitramConversation";
import { MitramRobotWidget } from "@/components/MitramRobotWidget";
import { Navbar } from "@/components/Navbar";
import { PlanDetailsModal } from "@/components/PlanDetailsModal";
import { PolicyAssistantSection } from "@/components/PolicyAssistantSection";
import { type CategoryFilter, PolicyGrid } from "@/components/PolicyGrid";
import { ScrollButtons } from "@/components/ScrollButtons";
import { TrustHighlights } from "@/components/TrustHighlights";
import { trackFunnelEvent } from "@/lib/api";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

export default function HomePage() {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicySummary | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(null);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadPolicy, setLeadPolicy] = useState<PolicySummary | null>(null);
  const [leadPrefill, setLeadPrefill] = useState<LeadPrefillContext>({});
  const [chatSessionId, setChatSessionId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    INITIAL_MITRAM_MESSAGE,
  ]);

  const openPolicyDetails = (policy: PolicySummary) => {
    setSelectedPolicy(policy);
    void trackFunnelEvent("tradeoff_viewed", chatSessionId, {
      product_slug: policy.slug,
    });
  };

  const openLeadCapture = (
    policy: PolicySummary | null = null,
    prefill?: LeadPrefillContext
  ) => {
    setLeadPolicy(policy);
    setLeadPrefill(prefill ?? {});
    setLeadModalOpen(true);
    void trackFunnelEvent("take_plan_clicked", chatSessionId, {
      product_slug: policy?.slug ?? "advisor_general",
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip">
      <Navbar
        onSelectPolicy={openPolicyDetails}
        onSelectCategory={setActiveCategory}
        onOpenAdvisor={() => openLeadCapture(null)}
      />
      <main className="min-w-0 flex-1">
        <HeroMatcher
          onSelectPolicy={openPolicyDetails}
          onTakePlan={(policy, prefill) => openLeadCapture(policy, prefill)}
        />
        <TrustHighlights />
        <PolicyGrid
          mode="featured"
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectPolicy={openPolicyDetails}
          onTakePlan={(policy) => openLeadCapture(policy)}
        />
        <ArogyaSnapshot />
        <PolicyAssistantSection
          sessionId={chatSessionId}
          onSessionIdChange={setChatSessionId}
          messages={chatMessages}
          onMessagesChange={setChatMessages}
          onSelectPolicy={openPolicyDetails}
          onTakePlan={(policy) => openLeadCapture(policy)}
        />
      </main>
      <Footer onOpenAdvisor={() => openLeadCapture(null)} />
      <PlanDetailsModal
        policy={selectedPolicy}
        onClose={() => setSelectedPolicy(null)}
        onTakePlan={(policy) => openLeadCapture(policy)}
      />
      <LeadCaptureModal
        open={leadModalOpen}
        initialPolicy={leadPolicy}
        initialAge={leadPrefill.age}
        initialDob={leadPrefill.dob}
        initialMemberCategories={leadPrefill.categories}
        initialFamilyNotes={leadPrefill.notes}
        sessionId={chatSessionId}
        onClose={() => setLeadModalOpen(false)}
      />
      <ScrollButtons />
      <MitramRobotWidget
        sessionId={chatSessionId}
        onSessionIdChange={setChatSessionId}
        messages={chatMessages}
        onMessagesChange={setChatMessages}
        onSelectPolicy={openPolicyDetails}
        onTakePlan={(policy) => openLeadCapture(policy)}
      />
    </div>
  );
}
