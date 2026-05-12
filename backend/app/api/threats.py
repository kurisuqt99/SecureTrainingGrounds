from fastapi import APIRouter, Depends
from typing import List

from app.core.security import get_current_user
from app.api.workouts import _require_owner_or_404
from app.db.threat_store import threats_db, new_threat_id
from app.schemas.threat import ThreatCreate, ThreatOut

router = APIRouter()

@router.post("/workouts/{workout_id}/threats", response_model=ThreatOut)
def create_threat(workout_id: str, payload: ThreatCreate, current_user: dict = Depends(get_current_user)):
    # Ownership check (returns 404 if not owner)
    _require_owner_or_404(workout_id, current_user["username"])

    threat_id = new_threat_id()
    threats_db[threat_id] = {
        "id": threat_id,
        "workout_id": workout_id,
        "owner_username": current_user["username"],
        "stride_category": payload.stride_category,
        "description": payload.description,
    }
    t = threats_db[threat_id]
    return {"id": t["id"], "workout_id": t["workout_id"], "stride_category": t["stride_category"], "description": t["description"]}


@router.get("/workouts/{workout_id}/threats", response_model=List[ThreatOut])
def list_threats(workout_id: str, current_user: dict = Depends(get_current_user)):
    _require_owner_or_404(workout_id, current_user["username"])
    return [
        {"id": t["id"], "workout_id": t["workout_id"], "stride_category": t["stride_category"], "description": t["description"]}
        for t in threats_db.values()
        if t["workout_id"] == workout_id and t["owner_username"] == current_user["username"]
    ]