"""DRF serializers for ALOHA endpoints (expanded in Phases 2 and 3)."""
from rest_framework import serializers


class LeadCaptureSerializer(serializers.Serializer):
    """Minimal 4-field + consent payload for partner handoff."""

    name = serializers.CharField(max_length=120)
    phone = serializers.CharField(max_length=20)
    age = serializers.IntegerField(min_value=18, max_value=110)
    city = serializers.CharField(max_length=120)
    product_interest = serializers.CharField(max_length=120)
    session_id = serializers.UUIDField(required=False, allow_null=True)
    dpdp_consent = serializers.BooleanField()
