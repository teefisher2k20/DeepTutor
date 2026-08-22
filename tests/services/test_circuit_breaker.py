"""
Unit tests for ProviderCircuitBreaker and model fallback logic.
"""

import pytest
import time
from unittest.mock import AsyncMock, patch

from deeptutor.services.llm.circuit_breaker import (
    CircuitState,
    ProviderCircuitBreaker,
    get_circuit_breaker,
)
from deeptutor.services.llm.exceptions import (
    LLMRateLimitError,
    ProviderQuotaExceededError,
    LLMAPIError,
)
from deeptutor.services.provider_registry import get_fallback_chain, PROVIDERS


def test_circuit_breaker_state_transitions():
    cb = ProviderCircuitBreaker(failure_threshold=2, cooldown_seconds=0.1)

    # Initial state CLOSED
    assert cb.get_state("openai") == CircuitState.CLOSED
    assert cb.should_attempt("openai") is True

    # 1st failure
    cb.record_failure("openai", LLMRateLimitError("Rate limited"))
    assert cb.get_state("openai") == CircuitState.CLOSED

    # 2nd failure -> TRIPS OPEN
    cb.record_failure("openai", LLMRateLimitError("Rate limited"))
    assert cb.get_state("openai") == CircuitState.OPEN
    assert cb.should_attempt("openai") is False

    # Wait for cooldown -> HALF_OPEN
    time.sleep(0.15)
    assert cb.get_state("openai") == CircuitState.HALF_OPEN
    assert cb.should_attempt("openai") is True

    # Success in HALF_OPEN -> CLOSED
    cb.record_success("openai")
    assert cb.get_state("openai") == CircuitState.CLOSED


def test_hard_error_immediate_trip():
    cb = ProviderCircuitBreaker(failure_threshold=5, cooldown_seconds=60)
    assert cb.get_state("anthropic") == CircuitState.CLOSED

    # Quota error trips immediately
    cb.record_failure("anthropic", ProviderQuotaExceededError("Quota exhausted"))
    assert cb.get_state("anthropic") == CircuitState.OPEN


def test_fallback_chain_generation(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "sk-test")
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-ant-test")

    chain = get_fallback_chain(primary_provider_name="openai")
    provider_names = [spec.name for spec in chain]

    # Primary excluded
    assert "openai" not in provider_names
    # Active cloud provider included
    assert "anthropic" in provider_names
    # Local providers included
    assert "ollama" in provider_names
    assert "vllm" in provider_names


@pytest.mark.asyncio
async def test_complete_fallback_recovery(monkeypatch):
    cb = get_circuit_breaker()
    cb.reset()

    monkeypatch.setenv("OPENAI_API_KEY", "sk-openai")
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-anthropic")

    from deeptutor.services.llm import complete

    # Mock get_runtime_provider to fail on openai, succeed on anthropic
    mock_primary_provider = AsyncMock()
    mock_primary_provider.chat_with_retry.side_effect = LLMRateLimitError("429 Too Many Requests")

    mock_fallback_response = AsyncMock()
    mock_fallback_response.finish_reason = "stop"
    mock_fallback_response.content = "Response from fallback provider"

    mock_fallback_provider = AsyncMock()
    mock_fallback_provider.chat_with_retry.return_value = mock_fallback_response

    def mock_get_runtime_provider(config):
        if config.provider_name == "openai":
            return mock_primary_provider
        return mock_fallback_provider

    with patch("deeptutor.services.llm.factory.get_runtime_provider", side_effect=mock_get_runtime_provider):
        result = await complete("Hello", binding="openai")
        assert result == "Response from fallback provider"
