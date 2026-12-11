"""Supabase client helper for ALOHA backend."""
from functools import lru_cache
from django.conf import settings
from supabase import Client, create_client


class SupabaseNotConfiguredError(RuntimeError):
    """Raised when SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing."""


def is_supabase_configured() -> bool:
    """Return True when required Supabase server credentials are set."""
    return bool(settings.SUPABASE_URL and settings.SUPABASE_SERVICE_ROLE_KEY)


@lru_cache(maxsize=1)
def get_supabase_client() -> Client:
    """Return a cached Supabase service-role client for server-side operations."""
    if not is_supabase_configured():
        raise SupabaseNotConfiguredError(
            "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be configured."
        )
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
