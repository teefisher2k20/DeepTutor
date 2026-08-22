"""Unit tests for Adaptive Memory Calibration Engine (FSRS-4.5)."""

from datetime import datetime, timedelta, timezone
from deeptutor.services.memory.calibration import (
    ConceptRetentionState,
    MemoryCalibrationEngine,
)


def test_retention_decay():
    state = ConceptRetentionState(
        concept_id="concept-1",
        title="Fourier Transform",
        surface="chat",
        stability=10.0,
        last_review_ts=datetime.now(timezone.utc).isoformat(),
    )
    # Right after review, retention is ~1.0
    assert state.retention_probability() > 0.99

    # After 10 days with S=10, decay formula gives ~0.84
    future_10d = datetime.now(timezone.utc) + timedelta(days=10)
    r_10d = state.retention_probability(now=future_10d)
    assert 0.75 < r_10d < 0.95


def test_update_after_review():
    engine = MemoryCalibrationEngine()
    state = ConceptRetentionState(
        concept_id="concept-2",
        title="Linear Algebra Eigenvalues",
        surface="quiz",
        stability=2.0,
        difficulty=5.0,
    )
    # Good rating (3) increases stability
    engine.update_after_review(state, rating=3)
    s_good = state.stability
    assert s_good > 2.0
    assert state.repetition_count == 1

    # Again rating (1) decreases stability
    engine.update_after_review(state, rating=1)
    assert state.stability < s_good


def test_get_due_concepts():
    engine = MemoryCalibrationEngine()
    now = datetime.now(timezone.utc)
    old_time = (now - timedelta(days=30)).isoformat()

    c1 = ConceptRetentionState(
        concept_id="c1",
        title="Due Concept",
        surface="chat",
        stability=2.0,
        last_review_ts=old_time,
    )
    c2 = ConceptRetentionState(
        concept_id="c2",
        title="Recent Concept",
        surface="chat",
        stability=30.0,
        last_review_ts=now.isoformat(),
    )

    due = engine.get_due_concepts([c1, c2], threshold=0.70, now=now)
    assert len(due) == 1
    assert due[0].concept_id == "c1"
