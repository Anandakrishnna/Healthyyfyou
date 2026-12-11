"""Root URL configuration for ALOHA backend."""
from django.urls import include, path

urlpatterns = [
    path("api/", include("aloha_api.urls")),
]
