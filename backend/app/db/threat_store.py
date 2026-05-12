"""
Temporary in-memory threat store.
Phase 2: Replace with a real database.
"""

from __future__ import annotations
from typing import TypedDict
from uuid import uuid4

class ThreatRecord(TypedDict):
    id: str
    workout_id: str
    owner_username: str
    stride_category: str
    description: str

threats_db: dict[str, ThreatRecord] = {}

def new_threat_id() -> str:
    return str(uuid4())