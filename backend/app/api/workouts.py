from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from uuid import uuid4 

from app.core.security import get_current_user
from app.db.workout_store import workouts_db, new_workout_id
from app.schemas.workout import WorkoutCreate, WorkoutOut, WorkoutUpdate

router = APIRouter()


def _require_owner_or_404(workout_id: str, current_username: str):
    """
    Security choice: return 404 for non-owners to avoid confirming resource existence.
    """
    workout = workouts_db.get(workout_id)
    if not workout or workout["owner_username"] != current_username:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    return workout


@router.post("", response_model=WorkoutOut, status_code=status.HTTP_201_CREATED)
def create_workout(payload: WorkoutCreate, current_user: dict = Depends(get_current_user)):
    workout_id = new_workout_id()
    workouts_db[workout_id] = {
        "id": workout_id,
        "owner_username": current_user["username"],
        "name": payload.name,
        "workout_type": payload.workout_type,
        "workout_date": payload.workout_date,
    }
    w = workouts_db[workout_id]
    return {"id": w["id"], "name": w["name"], "workout_type": w["workout_type"], "workout_date": w["workout_date"]}


@router.get("", response_model=List[WorkoutOut])
def list_my_workouts(current_user: dict = Depends(get_current_user)):
    username = current_user["username"]
    results = []
    for w in workouts_db.values():
        if w["owner_username"] == username:
            results.append(
                {"id": w["id"], "name": w["name"], "workout_type": w["workout_type"], "workout_date": w["workout_date"]}
            )
    return results


@router.get("/{workout_id}", response_model=WorkoutOut)
def get_workout(workout_id: str, current_user: dict = Depends(get_current_user)):
    w = _require_owner_or_404(workout_id, current_user["username"])
    return {"id": w["id"], "name": w["name"], "workout_type": w["workout_type"], "workout_date": w["workout_date"]}


@router.put("/{workout_id}", response_model=WorkoutOut)
def update_workout(workout_id: str, payload: WorkoutUpdate, current_user: dict = Depends(get_current_user)):
    w = _require_owner_or_404(workout_id, current_user["username"])

    if payload.name is not None:
        w["name"] = payload.name
    if payload.workout_type is not None:
        w["workout_type"] = payload.workout_type
    if payload.workout_date is not None:
        w["workout_date"] = payload.workout_date

    return {"id": w["id"], "name": w["name"], "workout_type": w["workout_type"], "workout_date": w["workout_date"]}


@router.delete("/{workout_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_workout(workout_id: str, current_user: dict = Depends(get_current_user)):
    _ = _require_owner_or_404(workout_id, current_user["username"])
    del workouts_db[workout_id]
    return None