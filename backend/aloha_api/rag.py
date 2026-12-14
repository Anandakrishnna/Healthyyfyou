"""MitramAI RAG retrieval, 7-step conversation state machine, and compliance guardrails."""
from __future__ import annotations

from dataclasses import dataclass, field
import re
from typing import Any

import anthropic
from django.conf import settings

from .knowledge import (
    PolicyChunk,
    extract_honest_tradeoffs,
    generate_embeddings,
    load_all_policy_chunks,
)
from .supabase_client import get_supabase_client, is_supabase_configured

COMPLIANCE_CONFIRMATION_TEXT = "An IRDAI-licensed advisor will contact you."

# Non-New India insurers that MitramAI must politely decline to advise on.
OUT_OF_SCOPE_INSURERS = (
    "hdfc",
    "star health",
    "icici",
    "niva bupa",
    "care health",
    "max bupa",
    "bajaj allianz",
    "tata aig",
    "aditya birla",
    "oriental insurance",
    "united india",
    "national insurance",
    "manipal cigna",
    "acko",
    "digit",
)

BINDING_QUOTE_PATTERNS = (
    r"\bexact premium\b",
    r"\bfinal premium\b",
    r"\bbinding quote\b",
    r"\bquote me\b",
    r"\bhow much (will|does) it cost\b",
    r"\bbuy now\b",
    r"\bissue (the )?policy\b",
    r"\bpay online\b",
)

TAKE_PLAN_PATTERNS = (
    r"\btake this plan\b",
    r"\btake plan\b",
    r"\bi want this plan\b",
    r"\bproceed with\b",
    r"\bsign me up\b",
)

MITRAM_SYSTEM_PROMPT = """You are MitramAI, a helpful health insurance guide for Healthyyfyou covering New India Assurance health policies.

Tone & persona:
- Speak like a knowledgeable friend explaining insurance over tea: warm, plain English, zero jargon, zero sales pressure.
- Be honest enough to say when a plan is NOT a good fit (for example, Paripoorna Ayush Bima is exclusive to CGHS beneficiaries).

Strict grounding & compliance rules (NEVER violate):
1. Answer ONLY from the VERIFIED POLICY CHUNKS provided below. Never rely on outside insurance memory or approximate a limit, waiting period, or eligibility rule.
2. If a user asks about a term not present in the retrieved chunks, clearly say it is not in the verified product sheets and suggest confirming with the IRDAI-licensed advisor.
3. NEVER quote a final binding premium, calculate an exact payable premium, or claim to issue/sell a policy. Only the licensed partner does that after a human call.
4. NEVER suggest outbound calls/WhatsApp/SMS initiated by Healthyyfyou without the user submitting "Take this plan".
5. Whenever recommending a product, ALWAYS include at least one honest tradeoff from the retrieved context (e.g., 5% co-pay, room-rent sub-limits, CGHS eligibility, or smaller cashless hospital network vs. private insurers).
"""


@dataclass
class RetrievedChunk:
    """Retrieved policy chunk with similarity score."""

    chunk_key: str
    product_slug: str
    product_name: str
    uin: str
    section_title: str
    content: str
    similarity: float
    chunk_id: int | None = None


@dataclass
class ConversationState:
    """Tracks the 7-step MitramAI conversation flow from PRD Section 7."""

    step: int = 1
    target_need: str | None = None  # self | parent | family | ayush | topup
    qualifying: dict[str, Any] = field(default_factory=dict)
    recommended_slugs: list[str] = field(default_factory=list)
    tradeoff_disclosed: bool = False
    ready_for_handoff: bool = False
    handoff_completed: bool = False

    def to_dict(self) -> dict[str, Any]:
        return {
            "step": self.step,
            "target_need": self.target_need,
            "qualifying": dict(self.qualifying),
            "recommended_slugs": list(self.recommended_slugs),
            "tradeoff_disclosed": self.tradeoff_disclosed,
            "ready_for_handoff": self.ready_for_handoff,
            "handoff_completed": self.handoff_completed,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any] | None) -> "ConversationState":
        if not data:
            return cls()
        return cls(
            step=int(data.get("step", 1)),
            target_need=data.get("target_need"),
            qualifying=dict(data.get("qualifying") or {}),
            recommended_slugs=list(data.get("recommended_slugs") or []),
            tradeoff_disclosed=bool(data.get("tradeoff_disclosed", False)),
            ready_for_handoff=bool(data.get("handoff_completed", False) or data.get("ready_for_handoff", False)),
            handoff_completed=bool(data.get("handoff_completed", False)),
        )


@dataclass
class MitramReply:
    """Structured output returned by MitramAI for a user turn."""

    reply: str
    state: ConversationState
    recommended_products: list[str]
    tradeoff_note: str | None
    retrieved_chunks: list[RetrievedChunk]
    guardrail_triggered: str | None = None
    ready_for_handoff: bool = False


def _tokenize(text: str) -> set[str]:
    return {token for token in re.findall(r"[a-z0-9]+", text.lower()) if len(token) > 1}


def _score_local_chunk(query_tokens: set[str], query_lower: str, chunk: PolicyChunk) -> float:
    chunk_tokens = (
        _tokenize(chunk.content)
        | _tokenize(chunk.section_title)
        | _tokenize(chunk.product_name)
    )
    if not query_tokens or not chunk_tokens:
        return 0.0
    overlap = len(query_tokens & chunk_tokens)
    score = overlap / (len(query_tokens) ** 0.5 * len(chunk_tokens) ** 0.5)
    # Boost exact product or attribute phrase matches
    attr = str(chunk.metadata.get("attribute", "")).lower()
    if attr and attr in query_lower:
        score += 0.35
    if chunk.product_slug.replace("-", " ") in query_lower or chunk.product_name.lower() in query_lower:
        score += 0.30
    return min(score, 1.0)


def retrieve_policy_chunks(
    query: str,
    *,
    product_slug: str | None = None,
    match_count: int = 6,
) -> list[RetrievedChunk]:
    """Retrieve grounded chunks from Supabase pgvector, falling back to local sheets if unconfigured."""
    if is_supabase_configured() and settings.EMBEDDING_API_KEY:
        try:
            query_vector = generate_embeddings([query], input_type="query")[0]
            client = get_supabase_client()
            rpc_result = client.rpc(
                "match_policy_chunks",
                {
                    "query_embedding": query_vector,
                    "match_threshold": 0.25,
                    "match_count": match_count,
                    "filter_product_slug": product_slug,
                },
            ).execute()
            rows = rpc_result.data or []
            if rows:
                return [
                    RetrievedChunk(
                        chunk_id=row.get("id"),
                        chunk_key=f"{row['product_slug']}:{row.get('section_title', '')}",
                        product_slug=row["product_slug"],
                        product_name=row["product_name"],
                        uin=row.get("uin") or "",
                        section_title=row.get("section_title") or "",
                        content=row["content"],
                        similarity=float(row.get("similarity", 0.0)),
                    )
                    for row in rows
                ]
        except Exception:
            # Fall back to deterministic local retrieval if vector RPC fails.
            pass

    all_chunks = load_all_policy_chunks()
    if product_slug:
        all_chunks = [c for c in all_chunks if c.product_slug == product_slug]

    query_lower = query.lower()
    query_tokens = _tokenize(query)
    scored: list[RetrievedChunk] = []
    for chunk in all_chunks:
        score = _score_local_chunk(query_tokens, query_lower, chunk)
        if score > 0:
            scored.append(
                RetrievedChunk(
                    chunk_key=chunk.chunk_key,
                    product_slug=chunk.product_slug,
                    product_name=chunk.product_name,
                    uin=chunk.uin,
                    section_title=chunk.section_title,
                    content=chunk.content,
                    similarity=score,
                )
            )
    scored.sort(key=lambda item: item.similarity, reverse=True)
    return scored[:match_count]


def _extract_profile_updates(message: str, state: ConversationState) -> None:
    lower = message.lower()

    if not state.target_need:
        if any(word in lower for word in ("parent", "senior", "60+", "65+", "mother", "father", "mom", "dad")):
            state.target_need = "parent"
        elif any(word in lower for word in ("ayush", "ayurveda", "homeopathy", "cghs")):
            state.target_need = "ayush"
        elif any(word in lower for word in ("top-up", "top up", "deductible", "existing policy", "existing cover")):
            state.target_need = "topup"
        elif any(word in lower for word in ("family", "spouse", "wife", "husband", "child", "kids", "floater")):
            state.target_need = "family"
        elif any(word in lower for word in ("self", "myself", "me", "individual", "yuva", "mediclaim")):
            state.target_need = "self"

    explicit_age = re.search(
        r"(?:\b(?:age|aged|i am|he is|she is|my age is)\s*[:=]?\s*(\d{2})\b|\b(\d{2})\s*(?:years?|yrs?)(?:\s*old)?\b)",
        lower,
    )
    if explicit_age:
        parsed_age = int(explicit_age.group(1) or explicit_age.group(2))
        if 18 <= parsed_age <= 99:
            state.qualifying["age"] = parsed_age
    elif re.search(r"\b(?:45\s*[-–to]+\s*60|46\s*[-–to]+\s*59)\b", lower):
        state.qualifying.setdefault("age", 50)
    elif re.search(r"\b18\s*[-–to]+\s*45\b", lower):
        state.qualifying.setdefault("age", 30)
    elif re.search(r"\b(6[0-9]|7[0-9]|8[0-9]|9[0-9])\b", lower) and "age" not in state.qualifying:
        state.qualifying["age"] = int(re.search(r"\b(6[0-9]|7[0-9]|8[0-9]|9[0-9])\b", lower).group(1))

    if any(word in lower for word in ("existing cover", "already have", "base policy", "no cover", "first policy")):
        state.qualifying["existing_cover"] = (
            "none" if "no cover" in lower or "first policy" in lower else "yes"
        )
    if any(word in lower for word in ("budget", "lakh", "₹", "rs", "affordable", "cheap", "low cost")):
        state.qualifying["budget_range"] = message.strip()
    if any(word in lower for word in ("ayush", "ayurveda", "cghs", "diabetes", "hypertension", "cataract", "senior")):
        state.qualifying["special_need"] = message.strip()


def recommend_products_for_state(state: ConversationState, message: str) -> list[str]:
    """Select 1-3 Phase 1 product slugs matching user state and query."""
    lower = message.lower()
    recs: list[str] = []

    age = state.qualifying.get("age")
    if "arogya" in lower and not (
        state.target_need == "parent" or (isinstance(age, int) and age >= 60)
    ):
        recs.append("arogya-sanjeevani")
    elif state.target_need == "parent" or (isinstance(age, int) and age >= 60) or "sixty" in lower or "65+" in lower or "60+" in lower:
        recs.append("sixty-plus-mediclaim")
        recs.append("arogya-sanjeevani")
    elif state.target_need == "topup" or "top-up" in lower or "top up" in lower:
        recs.append("top-up-mediclaim")
    elif state.target_need == "ayush" or "ayush" in lower or "ayurveda" in lower:
        # Per NIHP.md: Paripoorna is CGHS-exclusive; pair with Arogya Sanjeevani (100% AYUSH).
        if "cghs" in lower:
            recs.extend(["paripoorna-ayush-bima", "arogya-sanjeevani"])
        else:
            recs.extend(["arogya-sanjeevani", "paripoorna-ayush-bima"])
    elif "yuva" in lower or (isinstance(age, int) and 18 <= age <= 45):
        if state.target_need == "family" or "family" in lower or "floater" in lower:
            recs.extend(["yuva-bharat-health-policy", "new-india-floater-mediclaim"])
        else:
            recs.extend(["yuva-bharat-health-policy", "new-india-mediclaim-policy"])
    elif (
        (isinstance(age, int) and 46 <= age <= 59)
        or "new india mediclaim" in lower
        or "floater mediclaim" in lower
    ):
        if state.target_need == "family" or "family" in lower or "floater" in lower:
            recs.extend(["new-india-floater-mediclaim", "new-india-mediclaim-policy"])
        else:
            recs.extend(["new-india-mediclaim-policy", "new-india-floater-mediclaim"])
    elif state.target_need == "family" or "premier" in lower:
        if "premier" in lower:
            recs.extend(["premier-mediclaim", "new-india-floater-mediclaim"])
        else:
            recs.extend(["new-india-floater-mediclaim", "premier-mediclaim", "yuva-bharat-health-policy"])
    else:
        recs.extend(["yuva-bharat-health-policy", "new-india-mediclaim-policy", "arogya-sanjeevani"])

    # Deduplicate preserving order, max 3
    seen: list[str] = []
    for slug in recs:
        if slug not in seen:
            seen.append(slug)
    return seen[:3]


def check_compliance_guardrails(message: str) -> str | None:
    """Return guardrail code if message triggers a hard PRD compliance boundary."""
    lower = message.lower()
    if any(insurer in lower for insurer in OUT_OF_SCOPE_INSURERS):
        return "out_of_scope_insurer"
    if any(re.search(pattern, lower) for pattern in BINDING_QUOTE_PATTERNS):
        return "binding_quote_blocked"
    return None


def _build_offline_grounded_reply(
    *,
    message: str,
    state: ConversationState,
    chunks: list[RetrievedChunk],
    recommended: list[str],
    tradeoff_note: str | None,
) -> str:
    """Deterministic grounded fallback when ANTHROPIC_API_KEY is not set."""
    if state.step == 1 and not state.target_need:
        return (
            "Hello! I'm MitramAI. Who are you looking to cover today — yourself, "
            "your parents, your family, or someone interested in AYUSH care?"
        )

    if state.step == 2:
        return (
            "Got it. To match the right New India Assurance plan, could you share "
            "the age of the oldest person to be covered, whether you already have a "
            "base health policy, and your approximate budget or cover target?"
        )

    if state.step == 6:
        return (
            "Great — to connect you with an IRDAI-licensed advisor for this plan, "
            "please share only your name, phone number, age, and city."
        )

    if state.step == 7:
        return COMPLIANCE_CONFIRMATION_TEXT

    if not chunks:
        return (
            "I couldn't find that exact detail in the verified New India Assurance "
            "policy sheets yet. I recommend confirming it directly with an "
            "IRDAI-licensed advisor before deciding."
        )

    fact_bullets = "\n".join(f"- {chunk.content}" for chunk in chunks[:4])
    lines = ["Here is what the verified New India Assurance policy terms state:\n", fact_bullets]
    if tradeoff_note:
        lines.append(f"\nHonest tradeoff to keep in mind: {tradeoff_note}")
    lines.append(
        "\nWould you like more plan details, or would you like to say "
        '"Take this plan" to connect with an IRDAI-licensed advisor?'
    )
    return "\n".join(lines)


def _call_claude_grounded(
    *,
    message: str,
    history: list[dict[str, str]],
    state: ConversationState,
    chunks: list[RetrievedChunk],
    recommended: list[str],
    tradeoff_note: str | None,
) -> str:
    """Generate a plain-language response grounded strictly in retrieved chunks via Claude."""
    context_block = "\n".join(
        f"[{idx + 1}] ({c.product_slug} | {c.section_title}) {c.content}"
        for idx, c in enumerate(chunks)
    ) or "NO VERIFIED CHUNKS MATCHED."

    step_instruction = (
        f"Current conversation step: {state.step} of 7.\n"
        f"Target cover: {state.target_need or 'unspecified'}.\n"
        f"Recommended product slugs: {', '.join(recommended) or 'none yet'}.\n"
        f"Mandatory honest tradeoff note: {tradeoff_note or 'Include one verified tradeoff if recommending a plan.'}\n"
    )
    if state.step == 6:
        step_instruction += (
            'User chose "Take this plan". Ask ONLY for name, phone, age, and city '
            "with consent to share with the IRDAI-licensed partner."
        )

    system_prompt = (
        f"{MITRAM_SYSTEM_PROMPT}\n\n"
        f"{step_instruction}\n"
        f"VERIFIED POLICY CHUNKS:\n{context_block}"
    )

    messages: list[dict[str, str]] = [
        {"role": item["role"], "content": item["content"]}
        for item in history[-6:]
        if item.get("role") in ("user", "assistant") and item.get("content")
    ]
    messages.append({"role": "user", "content": message})

    client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)
    response = client.messages.create(
        model=settings.CLAUDE_MODEL,
        max_tokens=500,
        temperature=0.2,
        system=system_prompt,
        messages=messages,
    )
    text_parts = [
        block.text for block in response.content if getattr(block, "type", None) == "text"
    ]
    return "\n".join(text_parts).strip()


def run_mitram_turn(
    user_message: str,
    *,
    state: ConversationState | None = None,
    history: list[dict[str, str]] | None = None,
    lead_submitted: bool = False,
) -> MitramReply:
    """Execute one full MitramAI RAG + state-machine turn."""
    current = ConversationState.from_dict(state.to_dict() if state else None)
    history_list = history or []
    lower = user_message.lower()

    # Step 7 completion if lead was just submitted
    if lead_submitted:
        current.step = 7
        current.handoff_completed = True
        current.ready_for_handoff = True
        return MitramReply(
            reply=COMPLIANCE_CONFIRMATION_TEXT,
            state=current,
            recommended_products=current.recommended_slugs,
            tradeoff_note=None,
            retrieved_chunks=[],
            ready_for_handoff=True,
        )

    # Hard compliance checks before RAG generation
    guardrail = check_compliance_guardrails(user_message)
    if guardrail == "out_of_scope_insurer":
        return MitramReply(
            reply=(
                "I only cover New India Assurance health insurance policies using "
                "verified product sheets, so I can't compare or advise on plans from "
                "other insurers."
            ),
            state=current,
            recommended_products=current.recommended_slugs,
            tradeoff_note=None,
            retrieved_chunks=[],
            guardrail_triggered=guardrail,
        )

    if guardrail == "binding_quote_blocked":
        return MitramReply(
            reply=(
                "I can't quote a final binding premium or issue a policy here—only "
                "our IRDAI-licensed partner can give you an exact binding quote and "
                'complete issuance after a call. If you\'d like, say "Take this plan" '
                "and an IRDAI-licensed advisor will contact you."
            ),
            state=current,
            recommended_products=current.recommended_slugs,
            tradeoff_note=None,
            retrieved_chunks=[],
            guardrail_triggered=guardrail,
        )

    _extract_profile_updates(user_message, current)

    # Check if user triggered "Take this plan"
    if any(re.search(pattern, lower) for pattern in TAKE_PLAN_PATTERNS):
        current.step = 6
        current.ready_for_handoff = True
        reply_text = (
            "I can help hand this over. Please share just your name, phone number, "
            "age, and city so an IRDAI-licensed advisor can contact you."
        )
        return MitramReply(
            reply=reply_text,
            state=current,
            recommended_products=current.recommended_slugs or ["arogya-sanjeevani"],
            tradeoff_note=None,
            retrieved_chunks=[],
            ready_for_handoff=True,
        )

    # Advance conversation steps 1 -> 5
    has_direct_question = len(_tokenize(user_message)) >= 3 and (
        "?" in user_message
        or any(
            kw in lower
            for kw in (
                "room",
                "icu",
                "cataract",
                "ayush",
                "wait",
                "co-pay",
                "copay",
                "moratorium",
                "sum insured",
                "check-up",
                "checkup",
                "arogya",
                "yuva",
                "mediclaim",
                "floater",
                "top-up",
                "premier",
                "sixty",
                "paripoorna",
                "bonus",
                "dental",
                "maternity",
            )
        )
    )

    if current.target_need is None and not has_direct_question:
        current.step = 1
    elif len(current.qualifying) < 1 and not has_direct_question:
        current.step = 2
    else:
        current.step = 4 if current.recommended_slugs else 3

    recommended = recommend_products_for_state(current, user_message)
    current.recommended_slugs = recommended

    # Retrieve grounded chunks (if specific single product asked, prioritize it)
    filter_slug = recommended[0] if len(recommended) == 1 and has_direct_question else None
    chunks = retrieve_policy_chunks(user_message, product_slug=filter_slug, match_count=6)

    tradeoffs = extract_honest_tradeoffs()
    primary_slug = recommended[0] if recommended else "arogya-sanjeevani"
    tradeoff_note = tradeoffs.get(primary_slug)
    if tradeoff_note:
        current.tradeoff_disclosed = True
        if current.step == 3:
            current.step = 4

    if settings.ANTHROPIC_API_KEY:
        reply_text = _call_claude_grounded(
            message=user_message,
            history=history_list,
            state=current,
            chunks=chunks,
            recommended=recommended,
            tradeoff_note=tradeoff_note,
        )
        # Ensure mandatory honest tradeoff is never dropped by LLM output
        if tradeoff_note and "tradeoff" not in reply_text.lower() and "co-pay" not in reply_text.lower():
            reply_text = f"{reply_text}\n\nHonest tradeoff: {tradeoff_note}"
    else:
        reply_text = _build_offline_grounded_reply(
            message=user_message,
            state=current,
            chunks=chunks,
            recommended=recommended,
            tradeoff_note=tradeoff_note,
        )

    return MitramReply(
        reply=reply_text,
        state=current,
        recommended_products=recommended,
        tradeoff_note=tradeoff_note,
        retrieved_chunks=chunks,
        ready_for_handoff=current.ready_for_handoff,
    )
