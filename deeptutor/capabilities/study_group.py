"""
Multi-Agent Peer Learning Circle ("Virtual Study Group") Capability
===================================================================

Spins up a multi-agent study group with distinct personas:
- The Intuitive Explainer (analogy & intuitive mental models)
- The Formal Mathematician (mathematical rigor & proofs)
- The Skeptic (probes edge cases & logical assumptions)

Dialogue events are streamed into the active response turn.
"""

from __future__ import annotations

import logging
from typing import Any

from deeptutor.capabilities._shared import emit_capability_result
from deeptutor.capabilities.request_contracts import (
    get_capability_request_schema,
    validate_study_group_request_config,
)
from deeptutor.core.agentic.usage import UsageTracker
from deeptutor.core.capability_protocol import BaseCapability, CapabilityManifest
from deeptutor.core.context import UnifiedContext
from deeptutor.core.stream_bus import StreamBus
from deeptutor.services.llm import complete, get_llm_config

logger = logging.getLogger(__name__)

PERSONA_PROMPTS = {
    "intuitive_explainer": (
        "You are 'The Intuitive Explainer' in a virtual study group. "
        "Your role is to explain concepts using clear real-world analogies, visual mental models, "
        "and accessible, intuitive language."
    ),
    "formal_mathematician": (
        "You are 'The Formal Mathematician' in a virtual study group. "
        "Your role is to provide precise definitions, formal notation, mathematical proofs, "
        "and rigorous logical structuring."
    ),
    "skeptic": (
        "You are 'The Skeptic' in a virtual study group. "
        "Your role is to probe edge cases, challenge underlying assumptions, point out potential pitfalls, "
        "and ask critical clarifying questions."
    ),
}


class StudyGroupCapability(BaseCapability):
    manifest = CapabilityManifest(
        name="study_group",
        description=(
            "Multi-agent collaborative study group: spins up intuitive, formal, and skeptic "
            "personas to debate problem-solving strategies and give rounded learning insights."
        ),
        stages=["discussion_intuitive", "discussion_formal", "discussion_skeptic", "synthesis"],
        tools_used=[],
        cli_aliases=["study_group", "group"],
        request_schema=get_capability_request_schema("study_group"),
    )

    async def run(self, context: UnifiedContext, stream: StreamBus) -> None:
        config = validate_study_group_request_config(context.config_overrides)
        llm_config = get_llm_config()
        usage = UsageTracker(model=getattr(llm_config, "model", None))

        user_input = context.user_message or "Explain the concept."
        full_transcript: list[str] = []

        # 1. Intuitive Explainer turn
        async with stream.stage("discussion_intuitive", source="study_group"):
            await stream.progress(
                "The Intuitive Explainer is speaking...",
                source="study_group",
                stage="discussion_intuitive",
            )
            intuitive_prompt = f"Problem/Topic: {user_input}\n\nProvide an intuitive, analogy-rich breakdown."
            intuitive_resp = await complete(
                prompt=intuitive_prompt,
                system_prompt=PERSONA_PROMPTS["intuitive_explainer"],
            )
            entry_intuitive = f"💡 **Intuitive Explainer:**\n{intuitive_resp}"
            full_transcript.append(entry_intuitive)
            await stream.content(
                f"\n\n{entry_intuitive}\n\n",
                source="study_group",
                stage="discussion_intuitive",
            )

        # 2. Formal Mathematician turn
        async with stream.stage("discussion_formal", source="study_group"):
            await stream.progress(
                "The Formal Mathematician is speaking...",
                source="study_group",
                stage="discussion_formal",
            )
            formal_prompt = (
                f"Problem/Topic: {user_input}\n\n"
                f"Previous Intuitive Explanation:\n{intuitive_resp}\n\n"
                "Formulate a mathematically rigorous definition and step-by-step proof/derivation."
            )
            formal_resp = await complete(
                prompt=formal_prompt,
                system_prompt=PERSONA_PROMPTS["formal_mathematician"],
            )
            entry_formal = f"📐 **Formal Mathematician:**\n{formal_resp}"
            full_transcript.append(entry_formal)
            await stream.content(
                f"\n\n{entry_formal}\n\n",
                source="study_group",
                stage="discussion_formal",
            )

        # 3. The Skeptic turn
        async with stream.stage("discussion_skeptic", source="study_group"):
            await stream.progress(
                "The Skeptic is speaking...",
                source="study_group",
                stage="discussion_skeptic",
            )
            skeptic_prompt = (
                f"Problem/Topic: {user_input}\n\n"
                f"Intuitive Explanation:\n{intuitive_resp}\n\n"
                f"Formal Derivation:\n{formal_resp}\n\n"
                "Identify edge cases, potential traps, or implicit assumptions."
            )
            skeptic_resp = await complete(
                prompt=skeptic_prompt,
                system_prompt=PERSONA_PROMPTS["skeptic"],
            )
            entry_skeptic = f"🔍 **The Skeptic:**\n{skeptic_resp}"
            full_transcript.append(entry_skeptic)
            await stream.content(
                f"\n\n{entry_skeptic}\n\n",
                source="study_group",
                stage="discussion_skeptic",
            )

        # 4. Final synthesis turn
        async with stream.stage("synthesis", source="study_group"):
            synthesis_text = "\n\n---\n### 🤝 Study Group Summary\n" + "\n\n".join(full_transcript)
            await emit_capability_result(
                stream,
                {
                    "response": synthesis_text,
                    "transcript": full_transcript,
                },
                source="study_group",
                usage=usage,
            )
