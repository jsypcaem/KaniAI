"""Patient data models"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class PatientCreate(BaseModel):
    """Patient creation request"""

    abha_id: Optional[str] = Field(None, description="ABHA Health ID")
    name: str = Field(..., min_length=1, max_length=100)
    age: int = Field(..., ge=0, le=120)
    gender: str = Field(..., pattern="^(M|F|O)$")
    phone: Optional[str] = Field(None, regex="^[0-9]{10}$")
    email: Optional[str] = None


class Patient(PatientCreate):
    """Patient database model"""

    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class PatientResponse(BaseModel):
    """Patient API response"""

    id: str
    abha_id: Optional[str]
    name: str
    age: int
    gender: str
    phone: Optional[str]
    created_at: datetime
