"""
Temporary in-memory mitigation store.
Phase 2: Replace with a real database.
"""

from __future__ import annotations
from typing import TypedDict
from uuid import uuid4

class MitigationRecord(TypedDict):
    id: str
    workout_id: str
    owner_username: str
    description: str
    control_type: str

mitigations_db: dict[str, MitigationRecord] = {}

def new_mitigation_id() -> str:
    return str(uuid4())