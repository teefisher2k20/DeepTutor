"""Adaptive Memory Calibration Engine (FSRS-4.5 Spaced Repetition).

Implements retention probability calculation, concept stability updating,
and automatic review scheduling integrated with DeepTutor's 3-Layer Memory.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
import json
import math
from pathlib import Path
from typing import Any

FACTOR: float = 0.19  # FSRS decay factor constant


@dataclass
class ConceptRetentionState:
    concept_id: str
    title: str
    surface: str  # e.g., "chat", "notebook", "quiz", "kb"
    stability: float = 1.0  # Stability S (days to 90% retention)
    difficulty: float = 5.0  # Difficulty D (1.0 to 10.0)
    repetition_count: int = 0
    last_review_ts: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    due_ts: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )

    def retention_probability(self, now: datetime | None = None) -> float:
        """Calculate retention probability R(t) using FSRS retention decay formula."""
        if now is None:
            now = datetime.now(timezone.utc)
        try:
            last = datetime.fromisoformat(self.last_review_ts)
        except (TypeError, ValueError):
            last = now
        elapsed_days = max(0.0, (now - last).total_seconds() / 86400.0)
        if self.stability <= 0:
            return 0.0
        return (1.0 + FACTOR * (elapsed_days / self.stability)) ** (-1.0)


class MemoryCalibrationEngine:
    """Manages concept retention states and calculates spaced repetition schedules."""

    def __init__(self, storage_file: Path | None = None):
        self.storage_file = storage_file

    def calculate_retention(self, stability: float, elapsed_days: float) -> float:
        """Return R(t) retention probability for given stability and elapsed time in days."""
        if stability <= 0:
            return 0.0
        return (1.0 + FACTOR * (elapsed_days / stability)) ** (-1.0)

    def update_after_review(
        self, state: ConceptRetentionState, rating: int
    ) -> ConceptRetentionState:
        """Update stability and difficulty based on user performance rating (1=Again, 2=Hard, 3=Good, 4=Easy)."""
        now = datetime.now(timezone.utc)
        rating = max(1, min(4, rating))

        # Update difficulty D (clamp between 1.0 and 10.0)
        d_delta = 0.5 * (3 - rating)
        new_d = max(1.0, min(10.0, state.difficulty + d_delta))

        # Update stability S based on rating
        old_s = max(0.1, state.stability)
        if rating == 1:  # Again
            new_s = max(0.1, old_s * 0.4)
        elif rating == 2:  # Hard
            new_s = old_s * 1.2
        elif rating == 3:  # Good
            new_s = old_s * (1.0 + 2.0 / math.log1p(new_d))
        else:  # Easy
            new_s = old_s * (1.0 + 3.5 / math.log1p(new_d))

        state.stability = round(new_s, 2)
        state.difficulty = round(new_d, 2)
        state.repetition_count += 1
        state.last_review_ts = now.isoformat()

        # Target 90% retention interval
        interval_days = max(1.0, state.stability * ((0.9 ** -1.0 - 1.0) / FACTOR))
        due_dt = datetime.fromtimestamp(
            now.timestamp() + interval_days * 86400.0, timezone.utc
        )
        state.due_ts = due_dt.isoformat()
        return state

    def get_due_concepts(
        self,
        concepts: list[ConceptRetentionState],
        threshold: float = 0.70,
        now: datetime | None = None,
    ) -> list[ConceptRetentionState]:
        """Return concepts whose retention probability has decayed below the threshold."""
        if now is None:
            now = datetime.now(timezone.utc)
        due_list = []
        for concept in concepts:
            if concept.retention_probability(now) <= threshold:
                due_list.append(concept)
        return sorted(due_list, key=lambda c: c.retention_probability(now))


__all__ = ["ConceptRetentionState", "MemoryCalibrationEngine", "FACTOR"]
