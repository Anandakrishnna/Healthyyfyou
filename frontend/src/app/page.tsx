"use client";

import { useState } from "react";
import { ArogyaSnapshot } from "@/components/ArogyaSnapshot";
import { Footer } from "@/components/Footer";
import { HeroMatcher } from "@/components/HeroMatcher";
import { LeadCaptureModal } from "@/components/LeadCaptureModal";
import { INITIAL_MITRAM_MESSAGE } from "@/components/MitramConversation";
import { MitramRobotWidget } from "@/components/MitramRobotWidget";
import { Navbar } from "@/components/Navbar";
import { PlanDetailsModal } from "@/components/PlanDetailsModal";
import { PolicyAssistantSection } from "@/components/PolicyAssistantSection";
import { type CategoryFilter, PolicyGrid } from "@/components/PolicyGrid";
import { ScrollButtons } from "@/components/ScrollButtons";
import { trackFunnelEvent } from "@/lib/api";
import {
  summarizeMembersForLead,
  type QuickMatchMember,
} from "@/lib/quickMatch";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

export default function HomePage() {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicySummary | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(null);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadPolicy, setLeadPolicy] = useState<PolicySummary | null>(null);
  const [leadMemberCategories, setLeadMemberCategories] = useState<string[]>();
  const [leadFamilyNotes, setLeadFamilyNotes] = useState<string>("");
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
    members?: QuickMatchMember[]
  ) => {
    setLeadPolicy(policy);
    if (members && members.length > 0) {
      const summary = summarizeMembersForLead(members);
      setLeadMemberCategories(summary.categories);
      setLeadFamilyNotes(summary.notes);
    } else {
      setLeadMemberCategories(undefined);
      setLeadFamilyNotes("");
    }
    setLeadModalOpen(true);
    void trackFunnelEvent("take_plan_clicked", chatSessionId, {
      product_slug: policy?.slug ?? "advisor_general",
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar
        onSelectPolicy={openPolicyDetails}
        onSelectCategory={setActiveCategory}
        onOpenAdvisor={() => openLeadCapture(null)}
      />
      <main className="flex-1">
        <HeroMatcher
          onSelectPolicy={openPolicyDetails}
          onTakePlan={(policy, members) => openLeadCapture(policy, members)}
        />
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
        initialMemberCategories={leadMemberCategories}
        initialFamilyNotes={leadFamilyNotes}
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
