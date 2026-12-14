"""DRF serializers for ALOHA Phase 3 API endpoints."""
from datetime import date
import re
from typing import Any
from rest_framework import serializers

ALLOWED_FUNNEL_EVENTS = (
    "session_started",
    "qualifying_answered",
    "plan_recommended",
    "tradeoff_viewed",
    "take_plan_clicked",
    "lead_submitted",
)


class ChatRequestSerializer(serializers.Serializer):
    """Input payload for POST /api/chat/."""

    message = serializers.CharField(max_length=1500, trim_whitespace=True)
    session_id = serializers.UUIDField(required=False, allow_null=True)

    def validate_message(self, value: str) -> str:
        if not value.strip():
            raise serializers.ValidationError("Message cannot be empty.")
        return value.strip()


class LeadCaptureSerializer(serializers.Serializer):
    """Minimal 4-field (+ optional DOB & family details) + DPDP consent payload."""

    name = serializers.CharField(min_length=2, max_length=120, trim_whitespace=True)
    phone = serializers.CharField(max_length=20, trim_whitespace=True)
    age = serializers.IntegerField(
        min_value=18, max_value=110, required=False, allow_null=True
    )
    dob = serializers.DateField(required=False, allow_null=True)
    city = serializers.CharField(min_length=2, max_length=120, trim_whitespace=True)
    product_interest = serializers.CharField(
        min_length=2, max_length=120, trim_whitespace=True
    )
    family_details = serializers.CharField(
        required=False, allow_blank=True, max_length=600, default=""
    )
    session_id = serializers.UUIDField(required=False, allow_null=True)
    dpdp_consent = serializers.BooleanField()

    def validate(self, attrs: dict[str, Any]) -> dict[str, Any]:
        dob: date | None = attrs.pop("dob", None)
        age: int | None = attrs.get("age")

        if dob is not None:
            today = date.today()
            if dob > today:
                raise serializers.ValidationError({"dob": "Date of birth cannot be in the future."})
            computed_age = today.year - dob.year - (
                (today.month, today.day) < (dob.month, dob.day)
            )
            if computed_age < 18 or computed_age > 110:
                raise serializers.ValidationError(
                    {"dob": "Proposer age calculated from DOB must be between 18 and 110."}
                )
            if age is None:
                attrs["age"] = computed_age
            dob_note = f"Proposer DOB: {dob.isoformat()}"
            existing_family = (attrs.get("family_details") or "").strip()
            if dob_note not in existing_family:
                attrs["family_details"] = (
                    f"{dob_note} | {existing_family}" if existing_family else dob_note
                )[:600]
        elif age is None:
            raise serializers.ValidationError(
                {"age": "Provide either your age (18–110) or date of birth."}
            )

        return attrs

    def validate_phone(self, value: str) -> str:
        digits = re.sub(r"[\s\-().+]", "", value)
        if digits.startswith("91") and len(digits) == 12:
            digits = digits[2:]
        elif digits.startswith("0") and len(digits) == 11:
            digits = digits[1:]

        if not re.fullmatch(r"[6-9]\d{9}", digits):
            raise serializers.ValidationError(
                "Enter a valid 10-digit Indian mobile number starting with 6–9."
            )
        return f"+91{digits}"

    def validate_dpdp_consent(self, value: bool) -> bool:
        if value is not True:
            raise serializers.ValidationError(
                "Explicit DPDP consent is required before sharing your details."
            )
        return True


class AnalyticsEventSerializer(serializers.Serializer):
    """Input payload for POST /api/events/."""

    event_name = serializers.ChoiceField(choices=ALLOWED_FUNNEL_EVENTS)
    session_id = serializers.UUIDField(required=False, allow_null=True)
    metadata = serializers.DictField(required=False, default=dict)
