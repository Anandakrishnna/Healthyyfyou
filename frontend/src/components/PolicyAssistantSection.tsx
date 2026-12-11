"use client";

import { useState } from "react";
import { CheckCircle2, Info, MessageCircle, Send } from "lucide-react";
import { NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import { sendChatMessage } from "@/lib/api";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

const QUICK_PROMPTS = [
  "Looking for a plan for myself",
  "Need cover for parents aged 60+",
  "What is the room rent limit in Arogya Sanjeevani?",
  "How does TOP-UP Mediclaim work?",
  "Which plans cover AYUSH treatment?",
] as const;

interface PolicyAssistantSectionProps {
  sessionId: string | null;
  onSessionIdChange: (sessionId: string) => void;
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary | null) => void;
}

export function PolicyAssistantSection({
  sessionId,
  onSessionIdChange,
  onSelectPolicy,
  onTakePlan,
}: PolicyAssistantSectionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Have a quick question about New India Assurance health plans? Pick a question below or type what you need—every answer is grounded in our verified policy sheets.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const findPolicyBySlug = (slug: string): PolicySummary | undefined =>
    NEW_INDIA_POLICIES.find((p) => p.slug === slug);

  const submitPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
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
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to reach the policy assistant right now."
      );
    } finally {
      setSending(false);
    }
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitPrompt(input);
  };

  return (
    <section
      id="policy-assistant"
      className="w-full scroll-mt-24 border-b border-[var(--line)] bg-white"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <div className="space-y-4 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--teal)]/25 bg-[var(--surface)] px-3.5 py-1 text-xs font-semibold text-[var(--teal)]">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GUIDED POLICY Q&amp;A</span>
            </div>

            <h2 className="text-2xl font-semibold sm:text-4xl">
              Ask anything about New India health terms.
            </h2>

            <p className="text-sm leading-relaxed opacity-85 sm:text-base">
              Ask about waiting periods, room caps, senior eligibility, or AYUSH cover.
              Responses use only verified policy sheets and always highlight honest
              trade-offs.
            </p>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-65">
                Quick questions
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={sending}
                    onClick={() => void submitPrompt(prompt)}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right chat panel */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm">
              <div
                aria-live="polite"
                className="max-h-[26rem] space-y-4 overflow-y-auto p-5 sm:p-6"
              >
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                          isUser
                            ? "bg-[var(--teal)] text-white"
                            : "border border-[var(--line)] bg-white text-[var(--ink)]"
                        }`}
                      >
                        {msg.content}
                      </div>

                      {/* Recommended plans + tradeoff + Take This Plan CTA */}
                      {!isUser &&
                        msg.recommendedProducts &&
                        msg.recommendedProducts.length > 0 && (
                          <div className="mt-2.5 w-full max-w-[90%] space-y-2.5">
                            <div className="flex flex-wrap gap-2">
                              {msg.recommendedProducts.map((slug) => {
                                const policy = findPolicyBySlug(slug);
                                if (!policy) return null;
                                return (
                                  <button
                                    key={slug}
                                    type="button"
                                    onClick={() => onSelectPolicy(policy)}
                                    className="rounded-lg border border-[var(--teal)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors"
                                  >
                                    Inspect {policy.name}
                                  </button>
                                );
                              })}

                              <button
                                type="button"
                                onClick={() => {
                                  const firstPolicy =
                                    findPolicyBySlug(
                                      msg.recommendedProducts?.[0] ?? ""
                                    ) ?? null;
                                  onTakePlan(firstPolicy);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Take This Plan</span>
                              </button>
                            </div>

                            {msg.tradeoffNote && (
                              <div className="flex items-start gap-2 rounded-xl border border-[var(--rose)]/35 bg-white p-3 text-xs leading-relaxed">
                                <Info
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--rose)]"
                                  aria-hidden="true"
                                />
                                <p>
                                  <strong className="text-[var(--rose)]">
                                    Good to know:{" "}
                                  </strong>
                                  {msg.tradeoffNote}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                    </div>
                  );
                })}

                {sending && (
                  <p className="text-xs font-medium opacity-65">
                    Checking verified policy sheets...
                  </p>
                )}
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="border-t border-[var(--rose)]/30 bg-[var(--rose)]/10 px-5 py-2.5 text-xs font-medium text-[var(--rose)]"
                >
                  {errorMessage}
                </p>
              )}

              <form
                onSubmit={handleFormSubmit}
                className="flex items-center gap-2 border-t border-[var(--line)] bg-white p-3.5"
              >
                <input
                  id="policy-assistant-question"
                  name="question"
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about room rent, waiting periods, senior cover..."
                  aria-label="Ask a policy question"
                  disabled={sending}
                  className="flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm focus:border-[var(--teal)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  aria-label="Send question"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
                >
                  <span>Ask</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
