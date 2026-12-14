"""Phase 2 RAG accuracy, ingestion, state machine, and compliance guardrail tests."""
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

from django.test import SimpleTestCase, override_settings

from aloha_api.knowledge import (
    extract_honest_tradeoffs,
    load_all_policy_chunks,
    parse_policy_markdown,
)
from aloha_api.rag import (
    COMPLIANCE_CONFIRMATION_TEXT,
    ConversationState,
    retrieve_policy_chunks,
    run_mitram_turn,
)
from scripts.ingest_policies import ingest_policies


class PolicyKnowledgeBaseTests(SimpleTestCase):
    def test_all_eight_phase1_policies_parse_without_empty_chunks(self) -> None:
        chunks = load_all_policy_chunks()
        slugs = {chunk.product_slug for chunk in chunks}
        self.assertEqual(
            slugs,
            {
                "arogya-sanjeevani",
                "yuva-bharat-health-policy",
                "new-india-mediclaim-policy",
                "new-india-floater-mediclaim",
                "top-up-mediclaim",
                "premier-mediclaim",
                "sixty-plus-mediclaim",
                "paripoorna-ayush-bima",
            },
        )
        self.assertGreaterEqual(len(chunks), 70)

    def test_arogya_sanjeevani_section5_facts_intact(self) -> None:
        chunks = load_all_policy_chunks()
        arogya_text = "\n".join(
            c.content for c in chunks if c.product_slug == "arogya-sanjeevani"
        )
        expected_facts = [
            "NIAHLIP25044V022425",
            "₹50,000 to ₹10,00,000, in multiples of ₹50,000",
            "Individual or Floater",
            "Relaxed to age 60 if ≥3 persons covered and at least one member is under 35",
            "Up to 2% of sum insured, max ₹5,000/day",
            "Up to 5% of sum insured, max ₹10,000/day",
            "Spouse, children, parents, and parents-in-law",
            "Up to 25% of sum insured, max ₹40,000",
            "100% of sum insured",
            "HIV, Mental Illness, Genetic disorders",
            "5% per claim-free year, up to 50% max",
            "Covered up to 50% of sum insured",
            "Covered if due to disease or injury",
            "30 days before admission",
            "60 days after discharge",
            "5% loading for pre-existing hypertension, diabetes, BMI >32",
            "5% on every claim",
            "36 months",
            "5 years",
            "No multiple policies from New India Assurance allowed on the same life",
            "Installment facility available",
        ]
        for fact in expected_facts:
            self.assertIn(fact, arogya_text)

    def test_honest_tradeoffs_exist_for_every_product(self) -> None:
        tradeoffs = extract_honest_tradeoffs()
        for slug in (
            "arogya-sanjeevani",
            "yuva-bharat-health-policy",
            "new-india-mediclaim-policy",
            "new-india-floater-mediclaim",
            "top-up-mediclaim",
            "premier-mediclaim",
            "sixty-plus-mediclaim",
            "paripoorna-ayush-bima",
        ):
            self.assertIn(slug, tradeoffs)
            self.assertTrue(len(tradeoffs[slug]) > 20)

    def test_ingest_dry_run_counts_all_chunks(self) -> None:
        count = ingest_policies(dry_run=True)
        self.assertGreaterEqual(count, 70)


class RagRetrievalAndGuardrailTests(SimpleTestCase):
    @override_settings(SUPABASE_URL="", SUPABASE_SERVICE_ROLE_KEY="", EMBEDDING_API_KEY="")
    def test_local_retrieval_matches_arogya_room_rent_and_cataract(self) -> None:
        room_chunks = retrieve_policy_chunks(
            "What is the room rent limit in Arogya Sanjeevani?",
            product_slug="arogya-sanjeevani",
        )
        self.assertTrue(any("₹5,000/day" in c.content for c in room_chunks))

        cataract_chunks = retrieve_policy_chunks(
            "cataract surgery limit in Arogya Sanjeevani",
            product_slug="arogya-sanjeevani",
        )
        self.assertTrue(any("₹40,000" in c.content for c in cataract_chunks))

    @override_settings(
        SUPABASE_URL="https://example.supabase.co",
        SUPABASE_SERVICE_ROLE_KEY="test-key",
        EMBEDDING_API_KEY="test-embed-key",
    )
    @patch("aloha_api.rag.get_supabase_client")
    @patch("aloha_api.rag.generate_embeddings", return_value=[[0.1] * 1024])
    def test_supabase_pgvector_rpc_path_used_when_configured(
        self,
        _mock_embed: MagicMock,
        mock_client_factory: MagicMock,
    ) -> None:
        mock_client = MagicMock()
        mock_client.rpc.return_value.execute.return_value = SimpleNamespace(
            data=[
                {
                    "id": 7,
                    "product_slug": "arogya-sanjeevani",
                    "product_name": "Arogya Sanjeevani Policy",
                    "uin": "NIAHLIP25044V022425",
                    "section_title": "Verified Policy Terms",
                    "content": "Arogya Sanjeevani Policy — Room rent: Up to 2% of sum insured, max ₹5,000/day",
                    "similarity": 0.91,
                }
            ]
        )
        mock_client_factory.return_value = mock_client

        results = retrieve_policy_chunks("room rent cap")
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0].chunk_id, 7)
        self.assertIn("₹5,000/day", results[0].content)
        mock_client.rpc.assert_called_once()

    @override_settings(ANTHROPIC_API_KEY="")
    def test_out_of_scope_insurer_refused(self) -> None:
        result = run_mitram_turn("Is Star Health or HDFC Ergo better than New India?")
        self.assertEqual(result.guardrail_triggered, "out_of_scope_insurer")
        self.assertIn("New India Assurance", result.reply)

    @override_settings(ANTHROPIC_API_KEY="")
    def test_binding_premium_request_blocked(self) -> None:
        result = run_mitram_turn("Quote me the exact premium so I can buy now")
        self.assertEqual(result.guardrail_triggered, "binding_quote_blocked")
        self.assertIn("IRDAI-licensed", result.reply)

    @override_settings(ANTHROPIC_API_KEY="")
    def test_seven_step_state_progression_and_mandatory_tradeoff(self) -> None:
        # Step 1: Greeting
        turn1 = run_mitram_turn("Hi")
        self.assertEqual(turn1.state.step, 1)

        # Step 2: User picks parent -> qualifying questions
        turn2 = run_mitram_turn("Looking for my parents", state=turn1.state)
        self.assertEqual(turn2.state.target_need, "parent")
        self.assertEqual(turn2.state.step, 2)

        # Step 3/4: Provide age & budget -> recommends Sixty Plus / Arogya + mandatory tradeoff
        turn3 = run_mitram_turn(
            "Age 64, no cover yet, looking for senior citizen cover",
            state=turn2.state,
        )
        self.assertIn("sixty-plus-mediclaim", turn3.recommended_products)
        self.assertIsNotNone(turn3.tradeoff_note)
        self.assertTrue(turn3.state.tradeoff_disclosed)

        # Step 6: "Take this plan" triggers 4-field capture
        turn4 = run_mitram_turn("Take this plan", state=turn3.state)
        self.assertEqual(turn4.state.step, 6)
        self.assertTrue(turn4.ready_for_handoff)
        self.assertIn("name, phone number, age, and city", turn4.reply)

        # Step 7: Lead submitted -> exact compliance confirmation
        turn5 = run_mitram_turn("", state=turn4.state, lead_submitted=True)
        self.assertEqual(turn5.state.step, 7)
        self.assertEqual(turn5.reply, COMPLIANCE_CONFIRMATION_TEXT)

    @override_settings(ANTHROPIC_API_KEY="test-anthropic-key")
    @patch("aloha_api.rag.anthropic.Anthropic")
    def test_claude_grounded_call_invoked_with_retrieved_chunks(
        self,
        mock_anthropic_cls: MagicMock,
    ) -> None:
        mock_instance = MagicMock()
        mock_instance.messages.create.return_value = SimpleNamespace(
            content=[
                SimpleNamespace(
                    type="text",
                    text="Room rent in Arogya Sanjeevani is up to 2% of sum insured, max ₹5,000/day.",
                )
            ]
        )
        mock_anthropic_cls.return_value = mock_instance

        reply = run_mitram_turn(
            "What is the room rent limit in Arogya Sanjeevani?",
            state=ConversationState(step=3, target_need="self"),
        )
        self.assertIn("₹5,000/day", reply.reply)
        self.assertIn("Honest tradeoff", reply.reply)
        call_kwargs = mock_instance.messages.create.call_args.kwargs
        self.assertIn("VERIFIED POLICY CHUNKS:", call_kwargs["system"])
        self.assertIn("₹5,000/day", call_kwargs["system"])

    @override_settings(ANTHROPIC_API_KEY="")
    def test_age_bracket_routing_for_yuva_bharat_and_mediclaim(self) -> None:
        young_reply = run_mitram_turn(
            "I am 29 years old looking for an individual plan",
            state=ConversationState(step=2, target_need="self"),
        )
        self.assertIn("yuva-bharat-health-policy", young_reply.recommended_products)
        self.assertIsNotNone(young_reply.tradeoff_note)

        mid_individual = run_mitram_turn(
            "My age is 52 looking for individual cover",
            state=ConversationState(step=2, target_need="self"),
        )
        self.assertIn("new-india-mediclaim-policy", mid_individual.recommended_products)

        mid_family = run_mitram_turn(
            "My age is 50 looking for family floater cover",
            state=ConversationState(step=2, target_need="family"),
        )
        self.assertIn("new-india-floater-mediclaim", mid_family.recommended_products)
