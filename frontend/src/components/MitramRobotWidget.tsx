"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  INITIAL_MITRAM_MESSAGE,
  MitramConversation,
  useMitramChat,
} from "@/components/MitramConversation";
import type { ChatMessage, PolicySummary } from "@/types/aloha";

interface TinyRobotIconProps {
  size?: number;
}

export function TinyRobotIcon({ size = 30 }: TinyRobotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Antenna stem & marigold beacon */}
      <line
        x1="18"
        y1="4"
        x2="18"
        y2="9"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="4" r="2.6" fill="var(--accent)" />
      {/* Side ear pods */}
      <rect x="3" y="15" width="3.5" height="8" rx="1.75" fill="var(--accent)" />
      <rect x="29.5" y="15" width="3.5" height="8" rx="1.75" fill="var(--accent)" />
      {/* Robot head */}
      <rect
        x="7"
        y="9"
        width="22"
        height="19"
        rx="6"
        fill="white"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Friendly eyes */}
      <circle cx="13.5" cy="17" r="2.1" fill="var(--teal)" />
      <circle cx="22.5" cy="17" r="2.1" fill="var(--teal)" />
      {/* Warm smile */}
      <path
        d="M14 22.5C15.2 24 20.8 24 22 22.5"
        stroke="var(--teal)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Mini chest neck bar */}
      <rect x="13" y="29.5" width="10" height="3" rx="1.5" fill="currentColor" />
    </svg>
  );
}

interface MitramRobotWidgetProps {
  open?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  sessionId: string | null;
  onSessionIdChange: (sessionId: string) => void;
  onSelectPolicy: (policy: PolicySummary) => void;
  onTakePlan: (policy: PolicySummary | null) => void;
  messages?: ChatMessage[];
  onMessagesChange?: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export function MitramRobotWidget({
  open: controlledOpen,
  onOpenChange,
  sessionId,
  onSessionIdChange,
  onSelectPolicy,
  onTakePlan,
  messages: controlledMessages,
  onMessagesChange: controlledSetMessages,
}: MitramRobotWidgetProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>([
    INITIAL_MITRAM_MESSAGE,
  ]);

  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    const nextValue = typeof updater === "function" ? updater(open) : updater;
    if (onOpenChange) {
      onOpenChange(nextValue);
    } else {
      setUncontrolledOpen(nextValue);
    }
  };
  const messages = controlledMessages ?? localMessages;
  const setMessages = controlledSetMessages ?? setLocalMessages;

  const chat = useMitramChat({
    messages,
    onMessagesChange: setMessages,
    sessionId,
    onSessionIdChange,
  });

  return (
    <>
      {open && (
        <aside
          role="dialog"
          aria-label="Mitram policy assistant chat"
          className="fixed right-4 bottom-20 z-50 w-[calc(100vw-2rem)] max-w-[25rem] overflow-hidden rounded-2xl border border-[var(--teal)]/40 bg-white shadow-2xl sm:right-5 sm:bottom-22"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--teal)] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">
                <TinyRobotIcon size={26} />
              </span>
              <div>
                <p className="text-base font-semibold leading-tight">Mitram</p>
                <p className="text-xs opacity-90">
                  New India Policy Assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Mitram chat"
              className="rounded-lg p-1.5 text-white/90 hover:bg-white/15 transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <MitramConversation
            chat={chat}
            onSelectPolicy={(policy) => {
              setOpen(false);
              onSelectPolicy(policy);
            }}
            onTakePlan={(policy) => {
              setOpen(false);
              onTakePlan(policy);
            }}
            inputId="mitram-widget-question"
            compact
          />
        </aside>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Minimize Mitram chatbot" : "Chat with Mitram robot"}
        title="Ask Mitram"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border-2 border-white bg-[var(--teal)] px-3.5 py-2.5 text-white shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-transform sm:right-5 sm:bottom-5"
      >
        <TinyRobotIcon size={28} />
        <span className="text-xs font-semibold tracking-wide">
          {open ? "Close" : "Mitram"}
        </span>
      </button>
    </>
  );
}
