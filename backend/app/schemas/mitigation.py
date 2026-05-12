from pydantic import BaseModel, Field
from typing import Literal

CONTROL_TYPES = Literal["Preventive", "Detective", "Corrective", "Deterrent"]

class MitigationCreate(BaseModel):
    description: str = Field(min_length=3, max_length=500)
    control_type: CONTROL_TYPES = "Preventive"

class MitigationOut(BaseModel):
    id: str
    workout_id: str
    description: str
    control_type: str