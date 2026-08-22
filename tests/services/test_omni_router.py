"""Tests for Omni Open-Source Free Model Router."""

import pytest
from deeptutor.services.llm.omni_router import OmniOpenSourceRouter, get_omni_router


def test_omni_router_math_intent_routing():
    router = OmniOpenSourceRouter()
    spec = router.route(prompt="Prove that sqrt(2) is irrational using a mathematical proof.")
    assert spec is not None
    assert spec.model in ("deepseek-ai/DeepSeek-R1", "Qwen/Qwen2.5-72B-Instruct", "qwen2.5:7b")


def test_omni_router_coding_intent_routing():
    router = OmniOpenSourceRouter()
    spec = router.route(prompt="Write a Python script to filter and sort a list of dictionaries.", task_hint="code_execution")
    assert spec is not None
    assert "Coder" in spec.model or "Qwen2.5" in spec.model or "qwen" in spec.model


def test_omni_router_general_tutoring_routing():
    router = OmniOpenSourceRouter()
    spec = router.route(prompt="Explain the difference between photosynthesis and respiration.")
    assert spec is not None
    assert spec.provider_name in ("zhipu", "siliconflow", "huggingface", "modelscope", "ollama")


def test_omni_router_fallback_sequence():
    router = get_omni_router()
    sequence = router.get_fallback_sequence(failed_model="glm-4-flash")
    assert all(item.model != "glm-4-flash" for item in sequence)
    assert len(sequence) >= 1
