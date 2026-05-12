from pydantic import BaseModel, Field

# Keep this as strings in Phase 1; we’ll make it an Enum in Phase 2
ALLOWED_STRIDE = {"SPOOFING", "TAMPERING", "REPUDIATION", "INFO_DISCLOSURE", "DOS", "EOP"}

class ThreatCreate(BaseModel):
    stride_category: str = Field(min_length=3, max_length=30)
    description: str = Field(min_length=3, max_length=500)

class ThreatOut(BaseModel):
    id: str
    workout_id: str
    stride_category: str
    description: str