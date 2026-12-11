"""DRF serializers for ALOHA Phase 3 API endpoints."""
import re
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
    """Minimal 4-field + explicit DPDP consent payload for partner handoff."""

    name = serializers.CharField(min_length=2, max_length=120, trim_whitespace=True)
    phone = serializers.CharField(max_length=20, trim_whitespace=True)
    age = serializers.IntegerField(min_value=18, max_value=110)
    city = serializers.CharField(min_length=2, max_length=120, trim_whitespace=True)
    product_interest = serializers.CharField(
        min_length=2, max_length=120, trim_whitespace=True
    )
    family_details = serializers.CharField(
        required=False, allow_blank=True, max_length=300, default=""
    )
    session_id = serializers.UUIDField(required=False, allow_null=True)
    dpdp_consent = serializers.BooleanField()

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
