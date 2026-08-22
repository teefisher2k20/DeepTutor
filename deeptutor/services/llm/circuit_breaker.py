"""
Provider Circuit Breaker for DeepTutor LLM Services
===================================================

Tracks health and error rate across LLM providers. Temporarily trips open
to bypass degraded or quota-exhausted endpoints, allowing zero-friction fallback.
"""

from __future__ import annotations

from enum import Enum
import logging
import time
from typing import Any

from .exceptions import (
    LLMAPIError,
    LLMAuthenticationError,
    LLMRateLimitError,
    LLMTimeoutError,
    ProviderQuotaExceededError,
)

logger = logging.getLogger(__name__)


class CircuitState(str, Enum):
    CLOSED = "CLOSED"      # Normal operation
    OPEN = "OPEN"          # Tripped; bypassing provider
    HALF_OPEN = "HALF_OPEN" # Cooldown elapsed; testing single request


class ProviderCircuitBreaker:
    """
    Manages circuit breaker state per LLM provider.
    """

    def __init__(
        self,
        failure_threshold: int = 3,
        cooldown_seconds: float = 60.0,
    ) -> None:
        self.failure_threshold = failure_threshold
        self.cooldown_seconds = cooldown_seconds
        self._states: dict[str, CircuitState] = {}
        self._failure_counts: dict[str, int] = {}
        self._last_failure_time: dict[str, float] = {}

    def get_state(self, provider_name: str) -> CircuitState:
        """Get the current circuit state for a provider."""
        state = self._states.get(provider_name, CircuitState.CLOSED)

        if state == CircuitState.OPEN:
            last_fail = self._last_failure_time.get(provider_name, 0.0)
            if time.monotonic() - last_fail >= self.cooldown_seconds:
                logger.info(
                    "Circuit breaker for provider '%s' transitioned to HALF_OPEN after %.1fs cooldown.",
                    provider_name,
                    self.cooldown_seconds,
                )
                state = CircuitState.HALF_OPEN
                self._states[provider_name] = state

        return state

    def should_attempt(self, provider_name: str) -> bool:
        """Check if provider should be attempted based on circuit state."""
        state = self.get_state(provider_name)
        return state in (CircuitState.CLOSED, CircuitState.HALF_OPEN)

    def record_success(self, provider_name: str) -> None:
        """Record a successful API call for a provider."""
        state = self.get_state(provider_name)
        if state in (CircuitState.OPEN, CircuitState.HALF_OPEN):
            logger.info(
                "Circuit breaker for provider '%s' reset to CLOSED following successful request.",
                provider_name,
            )
        self._states[provider_name] = CircuitState.CLOSED
        self._failure_counts[provider_name] = 0

    def record_failure(self, provider_name: str, exc: Exception) -> None:
        """Record a failed API call and update state if threshold reached."""
        if not self._is_fallback_eligible_error(exc):
            return

        now = time.monotonic()
        self._last_failure_time[provider_name] = now
        count = self._failure_counts.get(provider_name, 0) + 1
        self._failure_counts[provider_name] = count

        # Immediate trip for quota (402) or auth (401) errors; count threshold for others
        status_code = getattr(exc, "status_code", None)
        is_hard_error = status_code in (401, 402) or isinstance(
            exc, (ProviderQuotaExceededError, LLMAuthenticationError)
        )

        if is_hard_error or count >= self.failure_threshold:
            self._states[provider_name] = CircuitState.OPEN
            logger.warning(
                "Circuit breaker TRIPPED to OPEN for provider '%s' (failures: %d, error: %s). Cooldown: %.1fs",
                provider_name,
                count,
                exc,
                self.cooldown_seconds,
            )

    @staticmethod
    def _is_fallback_eligible_error(exc: Exception) -> bool:
        """Check if an exception warrants tripping circuit or falling back."""
        if isinstance(
            exc,
            (
                LLMRateLimitError,
                ProviderQuotaExceededError,
                LLMAuthenticationError,
                LLMTimeoutError,
            ),
        ):
            return True
        if isinstance(exc, LLMAPIError):
            status = exc.status_code
            if status is not None and (status in (401, 402, 408, 429, 500, 502, 503, 504)):
                return True
        # Connection/network errors
        exc_str = str(exc).lower()
        return any(kw in exc_str for kw in ("connection refused", "timeout", "network", "connect error", "server error"))

    def reset(self, provider_name: str | None = None) -> None:
        """Reset state for a specific provider or all providers."""
        if provider_name:
            self._states.pop(provider_name, None)
            self._failure_counts.pop(provider_name, None)
            self._last_failure_time.pop(provider_name, None)
        else:
            self._states.clear()
            self._failure_counts.clear()
            self._last_failure_time.clear()


_global_circuit_breaker: ProviderCircuitBreaker | None = None


def get_circuit_breaker() -> ProviderCircuitBreaker:
    """Get singleton ProviderCircuitBreaker instance."""
    global _global_circuit_breaker
    if _global_circuit_breaker is None:
        _global_circuit_breaker = ProviderCircuitBreaker()
    return _global_circuit_breaker


__all__ = [
    "CircuitState",
    "ProviderCircuitBreaker",
    "get_circuit_breaker",
]
