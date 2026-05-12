"""
Temporary in-memory workout store.
Phase 2: Replace with a real database.
"""

from __future__ import annotations

from typing import TypedDict
from datetime import date
from uuid import uuid4


class WorkoutRecord(TypedDict):
    id: str
    owner_username: str
    name: str
    workout_type: str
    workout_date: date
    control_type: str


workouts_db: dict[str, WorkoutRecord] = {}


def new_workout_id() -> str:
    return str(uuid4())