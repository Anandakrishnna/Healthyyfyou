"""Automated partner handoff notification service (Webhook/WhatsApp & Email)."""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timezone
import logging
from typing import Any

from django.conf import settings
from django.core.mail import send_mail
import httpx

logger = logging.getLogger("aloha_api")


@dataclass(frozen=True)
class NotificationResult:
    """Outcome of attempting to alert the IRDAI-licensed partner."""

    sent: bool
    channels_attempted: list[str]
    notified_at: str | None
    error: str | None = None


def _build_lead_alert_payload(lead: dict[str, Any]) -> dict[str, Any]:
    return {
        "event": "aloha.lead.created",
        "lead_id": lead.get("id"),
        "name": lead.get("name"),
        "phone": lead.get("phone"),
        "age": lead.get("age"),
        "city": lead.get("city"),
        "product_interest": lead.get("product_interest"),
        "family_details": lead.get("family_details", ""),
        "created_at": lead.get("created_at"),
    }


def _send_webhook_with_retry(url: str, payload: dict[str, Any], max_attempts: int = 2) -> None:
    last_exc: Exception | None = None
    for attempt in range(1, max_attempts + 1):
        try:
            response = httpx.post(url, json=payload, timeout=10.0)
            response.raise_for_status()
            return
        except Exception as exc:
            last_exc = exc
            logger.warning(
                "Partner webhook attempt %s/%s failed: %s",
                attempt,
                max_attempts,
                exc,
            )
    if last_exc is not None:
        raise last_exc


def _send_email_alert(recipient: str, payload: dict[str, Any]) -> None:
    subject = (
        f"[Healthyyfyou Lead] {payload.get('name')} — {payload.get('product_interest')}"
    )
    body = (
        "New qualified lead submitted with explicit DPDP consent:\n\n"
        f"Name: {payload.get('name')}\n"
        f"Phone: {payload.get('phone')}\n"
        f"Age: {payload.get('age')}\n"
        f"City: {payload.get('city')}\n"
        f"Product Interest: {payload.get('product_interest')}\n"
        f"Family Details: {payload.get('family_details') or 'Not specified'}\n"
        f"Lead ID: {payload.get('lead_id')}\n"
        f"Created At: {payload.get('created_at')}\n"
    )
    send_mail(
        subject=subject,
        message=body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[recipient],
        fail_silently=False,
    )


def notify_partner_of_lead(lead: dict[str, Any]) -> NotificationResult:
    """Alert the licensed IRDAI partner via configured channels without raising on failure."""
    payload = _build_lead_alert_payload(lead)
    channels: list[str] = []
    errors: list[str] = []
    sent_any = False

    webhook_url = (settings.PARTNER_WEBHOOK_URL or "").strip()
    if webhook_url:
        channels.append("webhook")
        try:
            _send_webhook_with_retry(webhook_url, payload)
            sent_any = True
        except Exception as exc:
            logger.error("Partner webhook notification failed: %s", exc)
            errors.append(f"webhook: {exc}")

    notify_email = (settings.PARTNER_NOTIFY_EMAIL or "").strip()
    smtp_host = (getattr(settings, "EMAIL_HOST", "") or "").strip()
    if notify_email and smtp_host:
        channels.append("email")
        try:
            _send_email_alert(notify_email, payload)
            sent_any = True
        except Exception as exc:
            logger.error("Partner email notification failed: %s", exc)
            errors.append(f"email: {exc}")

    if not channels:
        logger.info(
            "Partner notification skipped (no webhook or SMTP configured) for lead %s.",
            lead.get("id"),
        )
        return NotificationResult(
            sent=False,
            channels_attempted=[],
            notified_at=None,
            error=None,
        )

    notified_at = datetime.now(timezone.utc).isoformat() if sent_any else None
    return NotificationResult(
        sent=sent_any,
        channels_attempted=channels,
        notified_at=notified_at,
        error="; ".join(errors) if errors else None,
    )
