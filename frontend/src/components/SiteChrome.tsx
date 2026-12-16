"use client";

import { createContext, useContext, useState } from "react";
import { Footer } from "@/components/Footer";
import type { LeadPrefillContext } from "@/components/HeroMatcher";
import { LeadCaptureModal } from "@/components/LeadCaptureModal";
import { INITIAL_MITRAM_MESSAGE } from "@/components/MitramConversation";
import { MitramRobotWidget } from "@/components/MitramRobotWidget";
import { Navbar } from "@/components/Navbar";
import { PlanDetailsModal } from "@/components/PlanDetailsModal";
import { ScrollButtons } from "@/components/ScrollButtons";
import { trackFunnelEvent } from "@/lib/api";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

interface SiteActionsContextValue {
  openPolicyDetails: (policy: PolicySummary) => void;
  openLeadCapture: (
    policy?: PolicySummary | null,
    prefill?: LeadPrefillContext
  ) => void;
  openMitramChat: () => void;
}

const SiteActionsContext = createContext<SiteActionsContextValue | null>(null);

export function useSiteActions(): SiteActionsContextValue {
  const ctx = useContext(SiteActionsContext);
  if (!ctx) {
    throw new Error("useSiteActions must be used inside SiteChrome.");
  }
  return ctx;
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicySummary | null>(null);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadPolicy, setLeadPolicy] = useState<PolicySummary | null>(null);
  const [leadPrefill, setLeadPrefill] = useState<LeadPrefillContext>({});
  const [mitramOpen, setMitramOpen] = useState(false);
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

  const openMitramChat = () => {
    setMitramOpen(true);
  };

  return (
    <SiteActionsContext.Provider
      value={{ openPolicyDetails, openLeadCapture, openMitramChat }}
    >
      <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[var(--paper)]">
        <Navbar onOpenAdvisor={() => openLeadCapture(null)} />
        <main className="min-w-0 flex-1">{children}</main>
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
          open={mitramOpen}
          onOpenChange={setMitramOpen}
          sessionId={chatSessionId}
          onSessionIdChange={setChatSessionId}
          messages={chatMessages}
          onMessagesChange={setChatMessages}
          onSelectPolicy={openPolicyDetails}
          onTakePlan={(policy) => openLeadCapture(policy)}
        />
      </div>
    </SiteActionsContext.Provider>
  );
}
