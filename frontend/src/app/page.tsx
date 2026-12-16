"use client";

import { HeroMatcher } from "@/components/HeroMatcher";
import { SiteChrome, useSiteActions } from "@/components/SiteChrome";
import { WixHomeSections } from "@/components/WixHomeSections";

function HomeContent() {
  const { openPolicyDetails, openLeadCapture, openMitramChat } = useSiteActions();

  return (
    <>
      <HeroMatcher
        onSelectPolicy={openPolicyDetails}
        onTakePlan={(policy, prefill) => openLeadCapture(policy, prefill)}
      />
      <WixHomeSections
        onOpenAdvisor={() => openLeadCapture(null)}
        onOpenMitram={openMitramChat}
      />
    </>
  );
}

export default function HomePage() {
  return (
    <SiteChrome>
      <HomeContent />
    </SiteChrome>
  );
}
