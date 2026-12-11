"""API views for ALOHA Phase 1."""
from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from .supabase_client import get_supabase_client, is_supabase_configured


class HealthCheckView(APIView):
    """Health check endpoint reporting service and optional Supabase connectivity."""

    def get(self, request: Request) -> Response:
        supabase_configured = is_supabase_configured()
        payload: dict[str, object] = {
            "status": "ok",
            "service": "aloha-backend",
            "supabase_configured": supabase_configured,
        }

        if request.query_params.get("check_db") == "true":
            if not supabase_configured:
                payload["database"] = "unconfigured"
                return Response(payload, status=status.HTTP_503_SERVICE_UNAVAILABLE)
            try:
                client = get_supabase_client()
                client.table("policy_chunks").select("id", count="exact").limit(1).execute()
                payload["database"] = "connected"
            except Exception as exc:
                payload["database"] = "error"
                payload["detail"] = str(exc)
                return Response(payload, status=status.HTTP_503_SERVICE_UNAVAILABLE)

        return Response(payload, status=status.HTTP_200_OK)
