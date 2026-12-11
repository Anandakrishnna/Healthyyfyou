"""Ingest verified policy sheets from data/policies/ into Supabase pgvector."""
from __future__ import annotations

import argparse
import os
from pathlib import Path
import sys


def _bootstrap_django() -> None:
    backend_dir = Path(__file__).resolve().parent.parent
    if str(backend_dir) not in sys.path:
        sys.path.insert(0, str(backend_dir))
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "aloha_project.settings")
    import django

    django.setup()


def ingest_policies(*, dry_run: bool = False, batch_size: int = 20) -> int:
    """Parse all policy sheets and upsert embeddings into Supabase policy_chunks."""
    from aloha_api.knowledge import generate_embeddings, load_all_policy_chunks
    from aloha_api.supabase_client import get_supabase_client

    chunks = load_all_policy_chunks()
    if not chunks:
        print("No policy markdown files found in data/policies/.")
        return 0

    print(f"Parsed {len(chunks)} chunks from data/policies/.")
    if dry_run:
        for chunk in chunks[:10]:
            print(f"  [dry-run] {chunk.chunk_key} -> {chunk.content[:90]}")
        if len(chunks) > 10:
            print(f"  ... and {len(chunks) - 10} more chunks.")
        return len(chunks)

    client = get_supabase_client()
    total_upserted = 0

    for start in range(0, len(chunks), batch_size):
        batch = chunks[start : start + batch_size]
        vectors = generate_embeddings(
            [item.content for item in batch],
            input_type="document",
        )
        rows = [
            {
                "chunk_key": chunk.chunk_key,
                "product_slug": chunk.product_slug,
                "product_name": chunk.product_name,
                "uin": chunk.uin,
                "section_title": chunk.section_title,
                "content": chunk.content,
                "metadata": chunk.metadata,
                "embedding": vector,
            }
            for chunk, vector in zip(batch, vectors, strict=True)
        ]
        client.table("policy_chunks").upsert(rows, on_conflict="chunk_key").execute()
        total_upserted += len(rows)

    print(f"Upserted {total_upserted} policy chunks into Supabase.")
    return total_upserted


def main() -> None:
    parser = argparse.ArgumentParser(description="Ingest ALOHA policy chunks.")
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Parse and validate policy chunks without calling embedding APIs or Supabase.",
    )
    args = parser.parse_args()

    _bootstrap_django()
    ingest_policies(dry_run=args.dry_run)


if __name__ == "__main__":
    main()
