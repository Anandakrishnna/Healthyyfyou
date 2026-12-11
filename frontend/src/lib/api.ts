import type {
  ChatApiResponse,
  FunnelEventName,
  LeadCapturePayload,
  LeadCaptureResponse,
} from "@/types/aloha";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

export interface HealthResponse {
  status: string;
  service: string;
  supabase_configured: boolean;
  database?: string;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/health/`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Backend health check failed (${response.status})`);
  }

  return response.json() as Promise<HealthResponse>;
}

function extractApiError(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const record = data as Record<string, unknown>;
  if (typeof record.detail === "string") return record.detail;
  if (typeof record.error === "string") return record.error;

  const firstKey = Object.keys(record)[0];
  if (firstKey) {
    const val = record[firstKey];
    if (Array.isArray(val) && typeof val[0] === "string") {
      return `${firstKey.replace(/_/g, " ")}: ${val[0]}`;
    }
    if (typeof val === "string") {
      return `${firstKey.replace(/_/g, " ")}: ${val}`;
    }
  }
  return fallback;
}

export async function sendChatMessage(
  message: string,
  sessionId?: string | null
): Promise<ChatApiResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      message,
      session_id: sessionId ?? null,
    }),
  });

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      extractApiError(data, `Could not send message (${response.status}).`)
    );
  }

  return data as ChatApiResponse;
}

export async function submitLead(
  payload: LeadCapturePayload
): Promise<LeadCaptureResponse> {
  const response = await fetch(`${API_BASE_URL}/api/leads/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      extractApiError(data, `Could not submit your request (${response.status}).`)
    );
  }

  return data as LeadCaptureResponse;
}

export async function trackFunnelEvent(
  eventName: FunnelEventName,
  sessionId?: string | null,
  metadata: Record<string, unknown> = {}
): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/api/events/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        event_name: eventName,
        session_id: sessionId ?? null,
        metadata,
      }),
    });
  } catch {
    // Analytics tracking must never interrupt the user flow.
  }
}
