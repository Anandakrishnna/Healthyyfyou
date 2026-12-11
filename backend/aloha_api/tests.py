"""Tests for ALOHA Phase 1 backend skeleton."""
from django.test import SimpleTestCase, override_settings
from rest_framework.test import APIClient


class HealthCheckTests(SimpleTestCase):
    def setUp(self) -> None:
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
