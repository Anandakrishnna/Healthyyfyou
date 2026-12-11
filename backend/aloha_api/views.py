"""REST API views for ALOHA Phase 3."""
import logging

from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .notifications import notify_partner_of_lead
from .products import get_product, list_products
from .rag import COMPLIANCE_CONFIRMATION_TEXT, ConversationState, run_mitram_turn
from .serializers import (
    AnalyticsEventSerializer,
    ChatRequestSerializer,
    LeadCaptureSerializer,
)
from .store import (
    create_lead_record,
    fetch_chat_history,
    fetch_funnel_metrics,
    get_or_create_chat_session,
    mark_lead_partner_notified,
    persist_chat_turn,
    record_analytics_event,
)
from .supabase_client import get_supabase_client, is_supabase_configured

logger = logging.getLogger("aloha_api")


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


class ProductListView(APIView):
    """GET /api/products/ — return verified Phase 1 products and tradeoffs."""

    def get(self, _request: Request) -> Response:
        return Response({"products": list_products()}, status=status.HTTP_200_OK)


class ProductDetailView(APIView):
    """GET /api/products/<slug>/ — return one verified product's fact sheet."""

    def get(self, _request: Request, slug: str) -> Response:
        product = get_product(slug)
        if product is None:
            return Response(
                {"error": "Product not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response({"product": product}, status=status.HTTP_200_OK)


class ChatView(APIView):
    """POST /api/chat/ — manage MitramAI RAG session and return grounded guidance."""

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "chat"

    def post(self, request: Request) -> Response:
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user_message = serializer.validated_data["message"]
        session_uuid = serializer.validated_data.get("session_id")
        session_uuid_str = str(session_uuid) if session_uuid else None

        is_new_session = session_uuid_str is None
        session = get_or_create_chat_session(session_uuid_str)
        session_pk = session.get("id")
        public_id = str(session.get("public_id"))

        if is_new_session:
            record_analytics_event(
                event_name="session_started",
                session_public_id=public_id,
            )

        history = fetch_chat_history(session_pk)
        prior_state = ConversationState.from_dict(session.get("user_profile"))

        turn = run_mitram_turn(
            user_message,
            state=prior_state,
            history=history,
        )

        chunk_ids = [
            chunk.chunk_id
            for chunk in turn.retrieved_chunks
            if chunk.chunk_id is not None
        ]

        persist_chat_turn(
            session_id=session_pk,
            user_message=user_message,
            assistant_reply=turn.reply,
            retrieved_chunk_ids=chunk_ids,
            step_reached=turn.state.step,
            recommended_products=turn.recommended_products,
            state_dict=turn.state.to_dict(),
        )

        if turn.tradeoff_note:
            record_analytics_event(
                event_name="tradeoff_viewed",
                session_public_id=public_id,
                metadata={"products": turn.recommended_products},
            )
        if turn.ready_for_handoff:
            record_analytics_event(
                event_name="take_plan_clicked",
                session_public_id=public_id,
                metadata={"products": turn.recommended_products},
            )

        return Response(
            {
                "session_id": public_id,
                "reply": turn.reply,
                "step": turn.state.step,
                "recommended_products": turn.recommended_products,
                "tradeoff_note": turn.tradeoff_note,
                "ready_for_handoff": turn.ready_for_handoff,
                "guardrail_triggered": turn.guardrail_triggered,
                "state": turn.state.to_dict(),
            },
            status=status.HTTP_200_OK,
        )


class LeadCaptureView(APIView):
    """POST /api/leads/ — validate DPDP consent, persist lead, and notify partner."""

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "leads"

    def post(self, request: Request) -> Response:
        serializer = LeadCaptureSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        session_uuid = data.get("session_id")
        session_uuid_str = str(session_uuid) if session_uuid else None

        lead = create_lead_record(
            name=data["name"],
            phone=data["phone"],
            age=data["age"],
            city=data["city"],
            product_interest=data["product_interest"],
            family_details=data.get("family_details", "").strip(),
            session_public_id=session_uuid_str,
        )

        notification = notify_partner_of_lead(lead)
        if notification.sent and notification.notified_at:
            mark_lead_partner_notified(lead.get("id"), notification.notified_at)

        record_analytics_event(
            event_name="lead_submitted",
            session_public_id=session_uuid_str,
            metadata={
                "product_interest": data["product_interest"],
                "partner_notified": notification.sent,
            },
        )

        logger.info(
            "Lead captured (id=%s, product=%s, partner_notified=%s)",
            lead.get("id"),
            data["product_interest"],
            notification.sent,
        )

        return Response(
            {
                "lead_id": lead.get("id"),
                "status": lead.get("status", "new"),
                "partner_notified": notification.sent,
                "confirmation": COMPLIANCE_CONFIRMATION_TEXT,
            },
            status=status.HTTP_201_CREATED,
        )


class AnalyticsEventView(APIView):
    """POST /api/events/ — record Phase 1 funnel analytics events."""

    def post(self, request: Request) -> Response:
        serializer = AnalyticsEventSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        session_uuid = data.get("session_id")
        event = record_analytics_event(
            event_name=data["event_name"],
            session_public_id=str(session_uuid) if session_uuid else None,
            metadata=data.get("metadata") or {},
        )
        return Response(
            {
                "event_id": event.get("id"),
                "event_name": event["event_name"],
                "created_at": event.get("created_at"),
            },
            status=status.HTTP_201_CREATED,
        )


class MetricsSummaryView(APIView):
    """GET /api/metrics/ — return Section 10 funnel & tradeoff-conversion KPIs."""

    def get(self, _request: Request) -> Response:
        return Response(fetch_funnel_metrics(), status=status.HTTP_200_OK)
