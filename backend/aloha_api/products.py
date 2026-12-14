"""Structured policy catalog derived directly from data/policies/ markdown sheets."""
from __future__ import annotations

from typing import Any

from .knowledge import load_all_policy_chunks

PRODUCT_DISPLAY_ORDER = (
    "arogya-sanjeevani",
    "yuva-bharat-health-policy",
    "new-india-mediclaim-policy",
    "new-india-floater-mediclaim",
    "top-up-mediclaim",
    "premier-mediclaim",
    "sixty-plus-mediclaim",
    "paripoorna-ayush-bima",
)


def list_products() -> list[dict[str, Any]]:
    """Return all verified Phase 1 products with structured fact sheets and tradeoffs."""
    grouped: dict[str, dict[str, Any]] = {}

    for chunk in load_all_policy_chunks():
        slug = chunk.product_slug
        if slug not in grouped:
            grouped[slug] = {
                "slug": slug,
                "name": chunk.product_name,
                "uin": chunk.uin,
                "tier": chunk.metadata.get("tier", "standard"),
                "verified_source": chunk.metadata.get("verified_source", ""),
                "overview": "",
                "honest_tradeoffs": [],
                "honest_tradeoff_summary": "",
                "facts": [],
            }

        entry = grouped[slug]
        section_lower = chunk.section_title.lower()
        if section_lower == "overview & eligibility":
            prefix = f"{chunk.product_name} ({chunk.section_title}): "
            entry["overview"] = chunk.content.removeprefix(prefix).strip()
        elif section_lower == "honest tradeoffs":
            prefix = f"{chunk.product_name} ({chunk.section_title}): "
            raw_text = chunk.content.removeprefix(prefix).strip()
            bullets = [
                line.lstrip("- ").strip()
                for line in raw_text.splitlines()
                if line.strip()
            ]
            entry["honest_tradeoffs"] = bullets
            entry["honest_tradeoff_summary"] = " ".join(bullets)
        elif "attribute" in chunk.metadata:
            attr = str(chunk.metadata["attribute"])
            marker = f"— {attr}: "
            detail = chunk.content.split(marker, 1)[1].strip() if marker in chunk.content else chunk.content
            entry["facts"].append({"attribute": attr, "detail": detail})

    ordered: list[dict[str, Any]] = []
    for slug in PRODUCT_DISPLAY_ORDER:
        if slug in grouped:
            ordered.append(grouped.pop(slug))
    ordered.extend(grouped.values())
    return ordered


def get_product(slug: str) -> dict[str, Any] | None:
    """Return a single verified Phase 1 product by slug, or None."""
    for product in list_products():
        if product["slug"] == slug:
            return product
    return None
