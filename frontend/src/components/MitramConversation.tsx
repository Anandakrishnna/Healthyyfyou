"use client";

import { useState } from "react";
import { CheckCircle2, Info, Send } from "lucide-react";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import { sendChatMessage } from "@/lib/api";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

export const MITRAM_QUICK_PROMPTS = [
  "Best plan for age 18–45 (Yuva Bharat)?",
  "Best plan for age 45–60 (New India Mediclaim)?",
  "Need senior cover for age 60 & 65+",
  "Individual vs Family Floater difference?",
  "Which plans cover AYUSH treatment?",
] as const;

export const INITIAL_MITRAM_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I'm Mitram! Ask me about New India Assurance plans for ages 18–45, 45–60, or 60 & 65+—every answer comes from verified policy sheets.",
};

interface UseMitramChatArgs {
  messages: ChatMessage[];
  onMessagesChange: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  sessionId: string | null;
  onSessionIdChange: (sessionId: string) => void;
}

export function useMitramChat({
  messages,
  onMessagesChange,
  sessionId,
  onSessionIdChange,
}: UseMitramChatArgs) {
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submitPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    onMessagesChange((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const response = await sendChatMessage(trimmed, sessionId);
      onSessionIdChange(response.session_id);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response.reply,
        recommendedProducts: response.recommended_products,
        tradeoffNote: response.tradeoff_note,
        readyForHandoff: response.ready_for_handoff,
      };
      onMessagesChange((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to reach Mitram right now."
      );
    } finally {
      setSending(false);
    }
  };

  return {
    messages,
    input,
    setInput,
    sending,
    errorMessage,
    submitPrompt,
  };
}

interface MitramConversationProps {
  chat: ReturnType<typeof useMitramChat>;
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary | null) => void;
  inputId: string;
  compact?: boolean;
}

export function MitramConversation({
  chat,
  onSelectPolicy,
  onTakePlan,
  inputId,
  compact = false,
}: MitramConversationProps) {
  const findPolicyBySlug = (slug: string): PolicySummary | undefined =>
    NEW_INDIA_POLICIES.find((p) => p.slug === slug);

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void chat.submitPrompt(chat.input);
  };

  return (
    <div className="flex flex-col overflow-hidden bg-[var(--surface)]">
      {compact && chat.messages.length <= 1 && (
        <div className="border-b border-[var(--line)] bg-white px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Quick questions
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {MITRAM_QUICK_PROMPTS.slice(0, 3).map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={chat.sending}
                onClick={() => void chat.submitPrompt(prompt)}
                className="min-h-[36px] rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-left text-xs font-medium text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        aria-live="polite"
        className={`space-y-4 overflow-y-auto ${
          compact ? "max-h-72 p-4" : "max-h-[26rem] p-5 sm:p-6"
        }`}
      >
        {chat.messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-4 py-3 text-base leading-relaxed whitespace-pre-line ${
                  isUser
                    ? "bg-[var(--teal)] text-white"
                    : "border border-[var(--line)] bg-white text-[var(--ink)]"
                }`}
              >
                {msg.content}
              </div>

              {!isUser &&
                msg.recommendedProducts &&
                msg.recommendedProducts.length > 0 && (
                  <div className="mt-2.5 w-full max-w-[94%] space-y-2.5">
                    <div className="flex flex-wrap gap-2">
                      {msg.recommendedProducts.map((slug) => {
                        const policy = findPolicyBySlug(slug);
                        if (!policy) return null;
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => onSelectPolicy(policy)}
                            className="min-h-[38px] rounded-xl border border-[var(--teal)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
                          >
                            Inspect {policy.name}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => {
                          const firstPolicy =
                            findPolicyBySlug(msg.recommendedProducts?.[0] ?? "") ??
                            null;
                          onTakePlan(firstPolicy);
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Request Callback</span>
                      </button>
                    </div>

                    {msg.tradeoffNote && (
                      <div className="flex items-start gap-2 rounded-xl border border-[var(--rose)]/35 bg-white p-3 text-sm leading-relaxed">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]"
                          aria-hidden="true"
                        />
                        <p>
                          <strong className="text-[var(--rose)]">Good to know: </strong>
                          {msg.tradeoffNote}
                        </p>
                      </div>
                    )}
                  </div>
                )}
            </div>
          );
        })}

        {chat.sending && (
          <p className="text-sm font-medium text-[var(--muted)]">
            Mitram is checking verified policy sheets...
          </p>
        )}
      </div>

      {chat.errorMessage && (
        <p
          role="alert"
          className="border-t border-[var(--rose)]/30 bg-[var(--rose)]/10 px-4 py-2 text-sm font-medium text-[var(--rose)]"
        >
          {chat.errorMessage}
        </p>
      )}

      <form
        onSubmit={handleFormSubmit}
        className={`flex items-center gap-2 border-t border-[var(--line)] bg-white ${
          compact ? "p-3" : "p-3.5"
        }`}
      >
        <input
          id={inputId}
          name="question"
          type="text"
          value={chat.input}
          onChange={(event) => chat.setInput(event.target.value)}
          placeholder="Ask Mitram about age plans, waiting periods..."
          aria-label="Ask Mitram a policy question"
          disabled={chat.sending}
          className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-base text-[var(--ink)] focus:border-[var(--teal)] focus:outline-none"
        />
        <button
          type="submit"
          disabled={chat.sending || !chat.input.trim()}
          aria-label="Send question to Mitram"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
        >
          <span>Ask</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
