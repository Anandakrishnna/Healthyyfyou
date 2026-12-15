"use client";

import { useState } from "react";
import {
  INITIAL_MITRAM_MESSAGE,
  MITRAM_QUICK_PROMPTS,
  MitramConversation,
  useMitramChat,
} from "@/components/MitramConversation";
import { TinyRobotIcon } from "@/components/MitramRobotWidget";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

interface PolicyAssistantSectionProps {
  sessionId: string | null;
  onSessionIdChange: (sessionId: string) => void;
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary | null) => void;
  messages?: ChatMessage[];
  onMessagesChange?: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export function PolicyAssistantSection({
  sessionId,
  onSessionIdChange,
  onSelectPolicy,
  onTakePlan,
  messages: controlledMessages,
  onMessagesChange: controlledSetMessages,
}: PolicyAssistantSectionProps) {
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>([
    INITIAL_MITRAM_MESSAGE,
  ]);

  const messages = controlledMessages ?? localMessages;
  const setMessages = controlledSetMessages ?? setLocalMessages;

  const chat = useMitramChat({
    messages,
    onMessagesChange: setMessages,
    sessionId,
    onSessionIdChange,
  });

  return (
    <section
      id="policy-assistant"
      className="w-full scroll-mt-24 border-b border-[var(--line)] bg-white"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 xl:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--teal)]/25 bg-[var(--surface)] px-3.5 py-1 text-xs font-semibold text-[var(--teal)]">
              <TinyRobotIcon size={16} />
              <span>MITRAM · GUIDED POLICY Q&amp;A</span>
            </div>

            <h2 className="text-2xl font-semibold text-[var(--ink)] sm:text-4xl">
              Ask Mitram anything about New India health plans.
            </h2>

            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Ask about 18–45, 45–60, or 60+ plans, waiting periods, or AYUSH cover.
              Responses use verified policy sheets with honest trade-offs upfront.
            </p>

            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Quick questions
              </p>
              <div className="flex flex-wrap gap-2">
                {MITRAM_QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={chat.sending}
                    onClick={() => void chat.submitPrompt(prompt)}
                    className="min-h-[42px] max-w-full rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-left text-sm font-medium whitespace-normal text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right chat panel */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] shadow-sm">
              <MitramConversation
                chat={chat}
                onSelectPolicy={onSelectPolicy}
                onTakePlan={onTakePlan}
                inputId="policy-assistant-question"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
