from fastapi import APIRouter, Depends
from typing import List

from app.core.security import get_current_user
from app.api.workouts import _require_owner_or_404
from app.db.mitigation_store import mitigations_db, new_mitigation_id
from app.schemas.mitigation import MitigationCreate, MitigationOut

router = APIRouter()

@router.post("/workouts/{workout_id}/mitigations", response_model=MitigationOut)
def create_mitigation(workout_id: str, payload: MitigationCreate, current_user: dict = Depends(get_current_user)):
    _require_owner_or_404(workout_id, current_user["username"])

    mitigation_id = new_mitigation_id()
    mitigations_db[mitigation_id] = {
        "id": mitigation_id,
        "workout_id": workout_id,
        "owner_username": current_user["username"],
        "description": payload.description,
        "control_type": payload.control_type,
    }
    m = mitigations_db[mitigation_id]
    return {
        "id": m["id"], 
        "workout_id": m["workout_id"], 
        "description": m["description"],
        "control_type": m["control_type"],
        }


@router.get("/workouts/{workout_id}/mitigations", response_model=List[MitigationOut])
def list_mitigations(workout_id: str, current_user: dict = Depends(get_current_user)):
    _require_owner_or_404(workout_id, current_user["username"])
    return [
        {"id": m["id"], 
         "workout_id": m["workout_id"], 
         "description": m["description"],
         "control_type": m["control_type"], 
    }
        for m in mitigations_db.values()
        if m["workout_id"] == workout_id and m["owner_username"] == current_user["username"]
    ]