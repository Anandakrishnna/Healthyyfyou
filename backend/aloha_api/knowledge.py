"""Policy knowledge loader, parser, and embedding client for ALOHA."""
from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
import re
from typing import Any

import httpx
from django.conf import settings


@dataclass(frozen=True)
class PolicyChunk:
    """Single semantic unit parsed from an authoritative policy markdown sheet."""

    chunk_key: str
    product_slug: str
    product_name: str
    uin: str
    section_title: str
    content: str
    metadata: dict[str, Any] = field(default_factory=dict)


def get_policies_dir() -> Path:
    """Resolve the repository's data/policies directory."""
    return Path(settings.BASE_DIR).parent / "data" / "policies"


def _slugify(value: str) -> str:
    cleaned = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return cleaned or "section"


def _parse_frontmatter(raw: str) -> tuple[dict[str, str], str]:
    """Extract simple key: value YAML frontmatter and return (meta, body)."""
    lines = raw.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}, raw

    meta: dict[str, str] = {}
    end_idx = None
    for idx in range(1, len(lines)):
        line = lines[idx].strip()
        if line == "---":
            end_idx = idx
            break
        if ":" in line:
            key, val = line.split(":", 1)
            meta[key.strip()] = val.strip()

    if end_idx is None:
        return {}, raw
    return meta, "\n".join(lines[end_idx + 1 :])


def parse_policy_markdown(file_path: Path) -> list[PolicyChunk]:
    """Parse a structured policy Markdown file into intact semantic chunks."""
    raw = file_path.read_text(encoding="utf-8")
    meta, body = _parse_frontmatter(raw)

    product_slug = meta.get("product_slug") or file_path.stem
    product_name = meta.get("product_name") or product_slug.replace("-", " ").title()
    uin = meta.get("uin", "")
    tier = meta.get("tier", "standard")
    verified_source = meta.get("verified_source", "")

    chunks: list[PolicyChunk] = []
    current_section = "Overview"
    section_lines: list[str] = []

    def flush_prose_section(title: str, lines: list[str]) -> None:
        text = "\n".join(line.strip() for line in lines if line.strip()).strip()
        if not text:
            return
        # Skip markdown table rows here; they are chunked row-by-row below.
        prose_only = "\n".join(
            line for line in text.splitlines() if not line.startswith("|")
        ).strip()
        if not prose_only:
            return
        chunks.append(
            PolicyChunk(
                chunk_key=f"{product_slug}:{_slugify(title)}",
                product_slug=product_slug,
                product_name=product_name,
                uin=uin,
                section_title=title,
                content=f"{product_name} ({title}): {prose_only}",
                metadata={
                    "product_slug": product_slug,
                    "product_name": product_name,
                    "uin": uin,
                    "tier": tier,
                    "section": title,
                    "verified_source": verified_source,
                },
            )
        )

    for raw_line in body.splitlines():
        stripped = raw_line.strip()
        if stripped.startswith("# ") and not stripped.startswith("## "):
            continue
        if stripped.startswith("## "):
            flush_prose_section(current_section, section_lines)
            current_section = stripped[3:].strip()
            section_lines = []
            continue

        # Preserve every attribute-value table row as its own atomic chunk.
        if stripped.startswith("|") and stripped.endswith("|"):
            cells = [cell.strip() for cell in stripped.strip("|").split("|")]
            if (
                len(cells) >= 2
                and cells[0].lower() != "attribute"
                and not set(cells[0]).issubset({"-", ":"})
            ):
                attribute, detail = cells[0], cells[1]
                chunks.append(
                    PolicyChunk(
                        chunk_key=f"{product_slug}:term:{_slugify(attribute)}",
                        product_slug=product_slug,
                        product_name=product_name,
                        uin=uin,
                        section_title=current_section,
                        content=(
                            f"{product_name}"
                            f"{f' (UIN: {uin})' if uin and 'UNVERIFIED' not in uin else ''}"
                            f" — {attribute}: {detail}"
                        ),
                        metadata={
                            "product_slug": product_slug,
                            "product_name": product_name,
                            "uin": uin,
                            "tier": tier,
                            "section": current_section,
                            "attribute": attribute,
                            "verified_source": verified_source,
                        },
                    )
                )
            continue

        section_lines.append(raw_line)

    flush_prose_section(current_section, section_lines)
    return chunks


def load_all_policy_chunks(policies_dir: Path | None = None) -> list[PolicyChunk]:
    """Load and parse all Markdown policy sheets in data/policies/."""
    target_dir = policies_dir or get_policies_dir()
    if not target_dir.exists():
        return []
    chunks: list[PolicyChunk] = []
    for md_file in sorted(target_dir.glob("*.md")):
        chunks.extend(parse_policy_markdown(md_file))
    return chunks


def extract_honest_tradeoffs(policies_dir: Path | None = None) -> dict[str, str]:
    """Return a mapping of product_slug -> verified Honest Tradeoffs text."""
    tradeoffs: dict[str, str] = {}
    for chunk in load_all_policy_chunks(policies_dir):
        if chunk.section_title.lower() == "honest tradeoffs":
            prefix = f"{chunk.product_name} ({chunk.section_title}): "
            tradeoffs[chunk.product_slug] = chunk.content.removeprefix(prefix).strip()
    return tradeoffs


def generate_embeddings(
    texts: list[str],
    *,
    input_type: str = "document",
) -> list[list[float]]:
    """Generate 1024-d embeddings via configured provider (Voyage AI or OpenAI)."""
    if not texts:
        return []
    api_key = settings.EMBEDDING_API_KEY
    if not api_key:
        raise RuntimeError("EMBEDDING_API_KEY is not configured.")

    provider = (settings.EMBEDDING_PROVIDER or "voyage").lower().strip()
    model = settings.EMBEDDING_MODEL
    dimensions = settings.EMBEDDING_DIMENSIONS

    if provider == "voyage":
        response = httpx.post(
            "https://api.voyageai.com/v1/embeddings",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": model or "voyage-3",
                "input": texts,
                "input_type": input_type,
                "output_dimension": dimensions,
            },
            timeout=30.0,
        )
        response.raise_for_status()
        data = response.json()["data"]
        return [item["embedding"] for item in sorted(data, key=lambda x: x["index"])]

    if provider == "openai":
        response = httpx.post(
            "https://api.openai.com/v1/embeddings",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": model or "text-embedding-3-small",
                "input": texts,
                "dimensions": dimensions,
            },
            timeout=30.0,
        )
        response.raise_for_status()
        data = response.json()["data"]
        return [item["embedding"] for item in sorted(data, key=lambda x: x["index"])]

    raise ValueError(f"Unsupported EMBEDDING_PROVIDER: {provider}")
