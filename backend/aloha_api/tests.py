"""Unit and integration tests for ALOHA Phase 1 & Phase 3 backend API."""
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
import uuid

from django.core import mail
from django.core.cache import cache
from django.test import SimpleTestCase, override_settings
from rest_framework.test import APIClient

from aloha_api.rag import COMPLIANCE_CONFIRMATION_TEXT


class HealthCheckTests(SimpleTestCase):
    def setUp(self) -> None:
        cache.clear()
        self.client = APIClient()

    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="")
    def test_health_endpoint_ok_when_supabase_unconfigured(self) -> None:
        response = self.client.get("/api/health/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            {
                "status": "ok",
                "service": "aloha-backend",
                "supabase_configured": False,
            },
        )

    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="")
    def test_health_endpoint_check_db_returns_503_when_unconfigured(self) -> None:
        response = self.client.get("/api/health/?check_db=true")
        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json()["database"], "unconfigured")


class ProductEndpointTests(SimpleTestCase):
    def setUp(self) -> None:
        cache.clear()
        self.client = APIClient()

    def test_list_products_returns_eight_verified_products(self) -> None:
        response = self.client.get("/api/products/")
        self.assertEqual(response.status_code, 200)
        products = response.json()["products"]
        self.assertEqual(len(products), 8)
        self.assertEqual(products[0]["slug"], "arogya-sanjeevani")
        self.assertEqual(products[0]["uin"], "NIAHLIP25044V022425")
        self.assertTrue(len(products[0]["honest_tradeoffs"]) >= 1)
        self.assertTrue(len(products[0]["facts"]) >= 15)
        slugs = {p["slug"] for p in products}
        self.assertIn("yuva-bharat-health-policy", slugs)
        self.assertIn("new-india-mediclaim-policy", slugs)
        self.assertIn("new-india-floater-mediclaim", slugs)

    def test_product_detail_returns_single_product_or_404(self) -> None:
        ok_res = self.client.get("/api/products/arogya-sanjeevani/")
        self.assertEqual(ok_res.status_code, 200)
        self.assertEqual(ok_res.json()["product"]["name"], "Arogya Sanjeevani Policy")

        missing_res = self.client.get("/api/products/nonexistent-plan/")
        self.assertEqual(missing_res.status_code, 404)


class ChatEndpointTests(SimpleTestCase):
    def setUp(self) -> None:
        cache.clear()
        self.client = APIClient()

    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="", ANTHROPIC_API_KEY="")
    def test_chat_rejects_blank_message(self) -> None:
        response = self.client.post("/api/chat/", {"message": "   "}, format="json")
        self.assertEqual(response.status_code, 400)

    @override_settings(
        SUPABASE_URL="https://example.supabase.co",
        SUPABASE_SERVICE_ROLE_KEY="test-key",
        ANTHROPIC_API_KEY="",
        EMBEDDING_API_KEY="",
    )
    @patch("aloha_api.store.get_supabase_client")
    def test_chat_persists_session_and_returns_grounded_response(
        self,
        mock_client_factory: MagicMock,
    ) -> None:
        session_uuid = str(uuid.uuid4())
        mock_client = MagicMock()

        def table_router(table_name: str) -> MagicMock:
            tbl = MagicMock()
            if table_name == "chat_sessions":
                tbl.insert.return_value.execute.return_value = SimpleNamespace(
                    data=[
                        {
                            "id": 11,
                            "public_id": session_uuid,
                            "step_reached": 1,
                            "recommended_products": [],
                            "user_profile": {},
                            "converted_to_lead": False,
                        }
                    ]
                )
                tbl.update.return_value.eq.return_value.execute.return_value = SimpleNamespace(
                    data=[{"id": 11}]
                )
            elif table_name == "chat_messages":
                tbl.select.return_value.eq.return_value.order.return_value.limit.return_value.execute.return_value = SimpleNamespace(
                    data=[]
                )
                tbl.insert.return_value.execute.return_value = SimpleNamespace(data=[{}])
            elif table_name == "analytics_events":
                tbl.select.return_value.eq.return_value.limit.return_value.execute.return_value = SimpleNamespace(
                    data=[{"id": 11}]
                )
                tbl.insert.return_value.execute.return_value = SimpleNamespace(
                    data=[{"id": 99, "event_name": "session_started", "created_at": "2026-12-11T00:00:00Z"}]
                )
            return tbl

        mock_client.table.side_effect = table_router
        mock_client_factory.return_value = mock_client

        res = self.client.post(
            "/api/chat/",
            {"message": "What is the room rent limit in Arogya Sanjeevani?"},
            format="json",
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertEqual(body["session_id"], session_uuid)
        self.assertIn("₹5,000/day", body["reply"])
        self.assertIsNotNone(body["tradeoff_note"])
        self.assertIn("arogya-sanjeevani", body["recommended_products"])


class LeadCaptureAndNotificationTests(SimpleTestCase):
    def setUp(self) -> None:
        cache.clear()
        self.client = APIClient()

    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="")
    def test_lead_requires_dpdp_consent_and_valid_indian_mobile(self) -> None:
        no_consent = self.client.post(
            "/api/leads/",
            {
                "name": "Ravi Menon",
                "phone": "9876543210",
                "age": 42,
                "city": "Kochi",
                "product_interest": "arogya-sanjeevani",
                "dpdp_consent": False,
            },
            format="json",
        )
        self.assertEqual(no_consent.status_code, 400)
        self.assertIn("dpdp_consent", no_consent.json())

        bad_phone = self.client.post(
            "/api/leads/",
            {
                "name": "Ravi Menon",
                "phone": "12345",
                "age": 42,
                "city": "Kochi",
                "product_interest": "arogya-sanjeevani",
                "dpdp_consent": True,
            },
            format="json",
        )
        self.assertEqual(bad_phone.status_code, 400)
        self.assertIn("phone", bad_phone.json())

    @override_settings(
        SUPABASE_URL="https://example.supabase.co",
        SUPABASE_SERVICE_ROLE_KEY="test-key",
        PARTNER_WEBHOOK_URL="https://partner.example.com/webhook",
        PARTNER_NOTIFY_EMAIL="",
        EMAIL_HOST="",
    )
    @patch("aloha_api.notifications.httpx.post")
    @patch("aloha_api.store.get_supabase_client")
    def test_lead_creation_saves_and_notifies_partner_webhook(
        self,
        mock_client_factory: MagicMock,
        mock_httpx_post: MagicMock,
    ) -> None:
        mock_httpx_post.return_value = SimpleNamespace(
            raise_for_status=lambda: None,
            status_code=200,
        )
        mock_client = MagicMock()
        mock_client.table.return_value.select.return_value.eq.return_value.limit.return_value.execute.return_value = SimpleNamespace(
            data=[{"id": 15}]
        )
        mock_client.table.return_value.insert.return_value.execute.return_value = SimpleNamespace(
            data=[
                {
                    "id": 501,
                    "session_id": 15,
                    "name": "Ravi Menon",
                    "phone": "+919876543210",
                    "age": 42,
                    "city": "Kochi",
                    "product_interest": "arogya-sanjeevani",
                    "family_details": "Self, Spouse, Parents (66 & 62)",
                    "status": "new",
                    "created_at": "2026-12-11T10:00:00Z",
                }
            ]
        )
        mock_client_factory.return_value = mock_client

        session_uuid = str(uuid.uuid4())
        response = self.client.post(
            "/api/leads/",
            {
                "name": "Ravi Menon",
                "phone": "+91 98765-43210",
                "age": 42,
                "city": "Kochi",
                "product_interest": "arogya-sanjeevani",
                "family_details": "Self, Spouse, Parents (66 & 62)",
                "session_id": session_uuid,
                "dpdp_consent": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        data = response.json()
        self.assertEqual(data["lead_id"], 501)
        self.assertTrue(data["partner_notified"])
        self.assertEqual(data["confirmation"], COMPLIANCE_CONFIRMATION_TEXT)
        mock_httpx_post.assert_called_once()
        posted_json = mock_httpx_post.call_args.kwargs["json"]
        self.assertEqual(posted_json["phone"], "+919876543210")
        self.assertEqual(posted_json["family_details"], "Self, Spouse, Parents (66 & 62)")

    @override_settings(
        SUPABASE_URL="",
        SUPABASE_SERVICE_ROLE_KEY="",
        PARTNER_WEBHOOK_URL="https://partner.example.com/webhook",
        PARTNER_NOTIFY_EMAIL="",
        EMAIL_HOST="",
    )
    @patch("aloha_api.notifications.httpx.post", side_effect=RuntimeError("timeout"))
    def test_lead_capture_does_not_fail_when_partner_webhook_errors(
        self,
        mock_httpx_post: MagicMock,
    ) -> None:
        response = self.client.post(
            "/api/leads/",
            {
                "name": "Anitha Nair",
                "phone": "9876543211",
                "age": 61,
                "city": "Thrissur",
                "product_interest": "sixty-plus-mediclaim",
                "dpdp_consent": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        self.assertFalse(response.json()["partner_notified"])
        self.assertEqual(response.json()["confirmation"], COMPLIANCE_CONFIRMATION_TEXT)
        # Retried twice
        self.assertEqual(mock_httpx_post.call_count, 2)

    @override_settings(
        SUPABASE_URL="",
        SUPABASE_SERVICE_ROLE_KEY="",
        PARTNER_WEBHOOK_URL="",
        PARTNER_NOTIFY_EMAIL="partner@example.com",
        EMAIL_HOST="smtp.example.com",
        EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
    )
    def test_lead_notification_sends_email_when_smtp_configured(self) -> None:
        response = self.client.post(
            "/api/leads/",
            {
                "name": "Meera Pillai",
                "phone": "9847012345",
                "age": 38,
                "city": "Kozhikode",
                "product_interest": "premier-mediclaim",
                "dpdp_consent": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.json()["partner_notified"])
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn("Meera Pillai", mail.outbox[0].body)
        self.assertIn("+919847012345", mail.outbox[0].body)

    @override_settings(
        SUPABASE_URL="",
        SUPABASE_SERVICE_ROLE_KEY="",
        PARTNER_WEBHOOK_URL="https://partner.example.com/webhook",
        PARTNER_NOTIFY_EMAIL="",
        EMAIL_HOST="",
    )
    @patch("aloha_api.notifications.httpx.post")
    def test_lead_capture_computes_age_from_dob_and_preserves_family_dobs(
        self,
        mock_httpx_post: MagicMock,
    ) -> None:
        mock_httpx_post.return_value = SimpleNamespace(
            raise_for_status=lambda: None,
            status_code=200,
        )
        res = self.client.post(
            "/api/leads/",
            {
                "name": "Suresh Kumar",
                "phone": "9847123456",
                "dob": "1964-05-15",
                "city": "Ernakulam",
                "product_interest": "new-india-mediclaim-policy",
                "family_details": "Self (DOB 1964-05-15), Spouse (DOB 1968-09-20)",
                "dpdp_consent": True,
            },
            format="json",
        )
        self.assertEqual(res.status_code, 201)
        posted = mock_httpx_post.call_args.kwargs["json"]
        self.assertGreaterEqual(posted["age"], 60)
        self.assertIn("Proposer DOB: 1964-05-15", posted["family_details"])
        self.assertIn("Spouse (DOB 1968-09-20)", posted["family_details"])


class AnalyticsEventEndpointTests(SimpleTestCase):
    def setUp(self) -> None:
        cache.clear()
        self.client = APIClient()

    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="")
    def test_events_endpoint_accepts_valid_funnel_event_and_rejects_unknown(self) -> None:
        ok = self.client.post(
            "/api/events/",
            {"event_name": "tradeoff_viewed", "metadata": {"product": "arogya-sanjeevani"}},
            format="json",
        )
        self.assertEqual(ok.status_code, 201)
        self.assertEqual(ok.json()["event_name"], "tradeoff_viewed")

        bad = self.client.post(
            "/api/events/",
            {"event_name": "unknown_event"},
            format="json",
        )
        self.assertEqual(bad.status_code, 400)


class MetricsAndEndToEndFunnelTests(SimpleTestCase):
    def setUp(self) -> None:
        cache.clear()
        self.client = APIClient()

    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="")
    def test_metrics_endpoint_returns_zero_defaults_when_unconfigured(self) -> None:
        res = self.client.get("/api/metrics/")
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertFalse(body["supabase_configured"])
        self.assertIn("total_sessions", body["funnel"])
        self.assertIn("take_plan_rate_pct", body["funnel"])

    @override_settings(
        SUPABASE_URL="",
        SUPABASE_SERVICE_ROLE_KEY="",
        ANTHROPIC_API_KEY="",
        EMBEDDING_API_KEY="",
        PARTNER_WEBHOOK_URL="",
        PARTNER_NOTIFY_EMAIL="",
        EMAIL_HOST="",
    )
    def test_end_to_end_chat_to_tradeoff_to_lead_handoff(self) -> None:
        # 1. Start session asking about Arogya Sanjeevani room rent
        chat_res = self.client.post(
            "/api/chat/",
            {"message": "What is the room rent limit in Arogya Sanjeevani?"},
            format="json",
        )
        self.assertEqual(chat_res.status_code, 200)
        chat_data = chat_res.json()
        session_id = chat_data["session_id"]
        self.assertIn("₹5,000/day", chat_data["reply"])
        self.assertIn("arogya-sanjeevani", chat_data["recommended_products"])
        self.assertIsNotNone(chat_data["tradeoff_note"])

        # 2. Record tradeoff_viewed and take_plan_clicked events
        ev1 = self.client.post(
            "/api/events/",
            {"event_name": "tradeoff_viewed", "session_id": session_id},
            format="json",
        )
        self.assertEqual(ev1.status_code, 201)

        # 3. Trigger "Take this plan" in chat
        handoff_res = self.client.post(
            "/api/chat/",
            {"message": "Take this plan", "session_id": session_id},
            format="json",
        )
        self.assertEqual(handoff_res.status_code, 200)
        self.assertTrue(handoff_res.json()["ready_for_handoff"])

        # 4. Submit lead with family details & DPDP consent
        lead_res = self.client.post(
            "/api/leads/",
            {
                "name": "Karthik Varma",
                "phone": "9847098470",
                "age": 34,
                "city": "Thiruvananthapuram",
                "product_interest": "arogya-sanjeevani",
                "family_details": "Covering: Self, Spouse, Parents | Notes: Parents (63 & 59)",
                "session_id": session_id,
                "dpdp_consent": True,
            },
            format="json",
        )
        self.assertEqual(lead_res.status_code, 201)
        self.assertEqual(
            lead_res.json()["confirmation"],
            COMPLIANCE_CONFIRMATION_TEXT,
        )
