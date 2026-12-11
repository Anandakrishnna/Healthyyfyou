"""Supabase persistence helpers for chat sessions, messages, leads, and analytics."""
from __future__ import annotations

from datetime import datetime, timezone
import logging
from typing import Any
from uuid import uuid4

from .supabase_client import get_supabase_client, is_supabase_configured

logger = logging.getLogger("aloha_api")


def get_or_create_chat_session(session_public_id: str | None) -> dict[str, Any]:
    """Load an existing chat_sessions row by public_id or create a new one."""
    if not is_supabase_configured():
        return {
            "id": None,
            "public_id": session_public_id or str(uuid4()),
            "step_reached": 1,
            "recommended_products": [],
            "user_profile": {},
            "converted_to_lead": False,
        }

    client = get_supabase_client()
    if session_public_id:
        res = (
            client.table("chat_sessions")
            .select("*")
            .eq("public_id", session_public_id)
            .limit(1)
            .execute()
        )
        if res.data:
            return res.data[0]

    created = (
        client.table("chat_sessions")
        .insert({"step_reached": 1, "recommended_products": [], "user_profile": {}})
        .execute()
    )
    return created.data[0]


def fetch_chat_history(session_id: int | None, limit: int = 12) -> list[dict[str, str]]:
    """Fetch recent messages for a session in chronological order."""
    if session_id is None or not is_supabase_configured():
        return []

    client = get_supabase_client()
    res = (
        client.table("chat_messages")
        .select("role, content")
        .eq("session_id", session_id)
        .order("created_at", desc=False)
        .limit(limit)
        .execute()
    )
    return [
        {"role": row["role"], "content": row["content"]}
        for row in (res.data or [])
        if row.get("role") in ("user", "assistant")
    ]


def persist_chat_turn(
    *,
    session_id: int | None,
    user_message: str,
    assistant_reply: str,
    retrieved_chunk_ids: list[int],
    step_reached: int,
    recommended_products: list[str],
    state_dict: dict[str, Any],
) -> None:
    """Persist user + assistant messages and update session state in Supabase."""
    if session_id is None or not is_supabase_configured():
        return

    client = get_supabase_client()
    client.table("chat_messages").insert(
        [
            {
                "session_id": session_id,
                "role": "user",
                "content": user_message,
                "retrieved_chunk_ids": [],
            },
            {
                "session_id": session_id,
                "role": "assistant",
                "content": assistant_reply,
                "retrieved_chunk_ids": retrieved_chunk_ids,
            },
        ]
    ).execute()

    client.table("chat_sessions").update(
        {
            "step_reached": max(1, min(step_reached, 7)),
            "recommended_products": recommended_products,
            "user_profile": state_dict,
        }
    ).eq("id", session_id).execute()


def resolve_session_pk(session_public_id: str | None) -> int | None:
    """Resolve frontend UUID public_id into numeric chat_sessions.id."""
    if not session_public_id or not is_supabase_configured():
        return None
    client = get_supabase_client()
    res = (
        client.table("chat_sessions")
        .select("id")
        .eq("public_id", session_public_id)
        .limit(1)
        .execute()
    )
    if res.data:
        return int(res.data[0]["id"])
    return None


def create_lead_record(
    *,
    name: str,
    phone: str,
    age: int,
    city: str,
    product_interest: str,
    family_details: str = "",
    session_public_id: str | None = None,
) -> dict[str, Any]:
    """Insert a DPDP-consented lead into Supabase and mark its chat session converted."""
    consent_ts = datetime.now(timezone.utc).isoformat()
    if not is_supabase_configured():
        return {
            "id": None,
            "session_id": None,
            "name": name,
            "phone": phone,
            "age": age,
            "city": city,
            "product_interest": product_interest,
            "family_details": family_details,
            "dpdp_consent_at": consent_ts,
            "partner_notified_at": None,
            "status": "new",
            "created_at": consent_ts,
        }

    client = get_supabase_client()
    session_pk = resolve_session_pk(session_public_id)
    inserted = (
        client.table("leads")
        .insert(
            {
                "session_id": session_pk,
                "name": name,
                "phone": phone,
                "age": age,
                "city": city,
                "product_interest": product_interest,
                "family_details": family_details,
                "dpdp_consent_at": consent_ts,
                "status": "new",
            }
        )
        .execute()
    )
    lead = inserted.data[0]

    if session_pk is not None:
        client.table("chat_sessions").update(
            {"converted_to_lead": True, "step_reached": 7}
        ).eq("id", session_pk).execute()

    return lead


def mark_lead_partner_notified(lead_id: Any, notified_at: str) -> None:
    """Record partner_notified_at timestamp on a persisted lead row."""
    if lead_id is None or not is_supabase_configured():
        return
    try:
        client = get_supabase_client()
        client.table("leads").update({"partner_notified_at": notified_at}).eq(
            "id", lead_id
        ).execute()
    except Exception as exc:
        logger.error("Failed to record partner_notified_at for lead %s: %s", lead_id, exc)


def record_analytics_event(
    *,
    event_name: str,
    session_public_id: str | None = None,
    metadata: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Store a Phase 1 funnel analytics event in Supabase."""
    now_iso = datetime.now(timezone.utc).isoformat()
    if not is_supabase_configured():
        return {
            "id": None,
            "event_name": event_name,
            "metadata": metadata or {},
            "created_at": now_iso,
        }

    client = get_supabase_client()
    session_pk = resolve_session_pk(session_public_id)
    res = (
        client.table("analytics_events")
        .insert(
            {
                "session_id": session_pk,
                "event_name": event_name,
                "metadata": metadata or {},
            }
        )
        .execute()
    )
    return res.data[0]


def fetch_funnel_metrics() -> dict[str, Any]:
    """Query Section 10 Phase 1 KPI views from Supabase."""
    if not is_supabase_configured():
        return {
            "supabase_configured": False,
            "funnel": {
                "total_sessions": 0,
                "sessions_reached_take_plan": 0,
                "total_leads_handed_to_partner": 0,
                "total_issued_policies": 0,
                "take_plan_rate_pct": "0.00",
                "issued_conversion_rate_pct": "0.00",
            },
            "tradeoff_correlation": [],
            "lead_status_breakdown": [],
        }

    client = get_supabase_client()
    funnel_res = client.table("phase1_funnel_metrics").select("*").limit(1).execute()
    tradeoff_res = client.table("tradeoff_conversion_metrics").select("*").execute()
    breakdown_res = client.table("lead_status_breakdown").select("*").execute()
    return {
        "supabase_configured": True,
        "funnel": (funnel_res.data or [{}])[0],
        "tradeoff_correlation": tradeoff_res.data or [],
        "lead_status_breakdown": breakdown_res.data or [],
    }
