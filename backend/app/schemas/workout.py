from datetime import date
from pydantic import BaseModel, Field


class WorkoutCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    workout_type: str = Field(min_length=1, max_length=50)
    workout_date: date


class WorkoutUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    workout_type: str | None = Field(default=None, min_length=1, max_length=50)
    workout_date: date | None = None


class WorkoutOut(BaseModel):
    id: str
    name: str
    workout_type: str
    workout_date: date