"""URL routing for aloha_api."""
from django.urls import path
from .views import (
    AnalyticsEventView,
    ChatView,
    HealthCheckView,
    LeadCaptureView,
    MetricsSummaryView,
    ProductDetailView,
    ProductListView,
)

urlpatterns = [
    path("health/", HealthCheckView.as_view(), name="health-check"),
    path("products/", ProductListView.as_view(), name="product-list"),
    path("products/<slug:slug>/", ProductDetailView.as_view(), name="product-detail"),
    path("chat/", ChatView.as_view(), name="chat"),
    path("leads/", LeadCaptureView.as_view(), name="lead-capture"),
    path("events/", AnalyticsEventView.as_view(), name="analytics-event"),
    path("metrics/", MetricsSummaryView.as_view(), name="metrics-summary"),
]
