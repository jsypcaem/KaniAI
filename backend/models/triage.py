"""Triage request/response models"""
from datetime import datetime
from typing import Dict, List, Optional
from pydantic import BaseModel, Field
from config import ESILevel, Department


class VitalSigns(BaseModel):
    """Vital signs input"""

    systolic_bp: int = Field(..., ge=40, le=250, description="Systolic BP in mmHg")
    diastolic_bp: int = Field(..., ge=20, le=150, description="Diastolic BP in mmHg")
    heart_rate: int = Field(..., ge=20, le=200, description="Heart rate in bpm")
    temperature: float = Field(..., ge=35.0, le=42.0, description="Temperature in °C")
    respiratory_rate: int = Field(..., ge=8, le=40, description="Respiratory rate per minute")
    oxygen_saturation: int = Field(..., ge=70, le=100, description="SpO2 in %")


class Symptom(BaseModel):
    """Symptom representation"""

    name: str
    severity: int = Field(..., ge=1, le=10, description="1-10 severity scale")
    duration_minutes: int = Field(default=0)


class TriageInput(BaseModel):
    """Triage submission input"""

    # Patient identification
    abha_id: Optional[str] = None
    name: str
    age: int
    gender: str
    phone: Optional[str] = None

    # Clinical data
    symptoms: List[Symptom]
    vitals: VitalSigns
    language: str = Field(default="en", description="ISO 639-1 language code")
    pre_existing_conditions: Optional[List[str]] = None

    # Voice data (optional, for voice submissions)
    transcription: Optional[str] = None
    transcription_language: Optional[str] = None
    transcription_confidence: Optional[float] = None


class ReasoningStep(BaseModel):
    """Single step in multi-agent reasoning chain"""

    agent: str = Field(..., description="Agent name")
    icon: str = Field(..., description="Emoji icon for agent")
    role: str = Field(..., description="Agent role/title")
    conclusion: str = Field(..., description="Main finding from agent")
    details: List[str] = Field(default_factory=list, description="Evidence bullets")
    confidence: float = Field(..., ge=0.0, le=1.0)


class SHAPValues(BaseModel):
    """SHAP explanation values"""

    factor: str
    importance: float = Field(..., ge=-1.0, le=1.0)


class TriageResult(BaseModel):
    """Complete triage result"""

    esi_level: ESILevel
    esi_level_confidence: float = Field(..., ge=0.0, le=1.0)
    department: Department
    red_flags: List[str] = Field(default_factory=list)
    recommendations: List[str] = Field(default_factory=list)
    reasoning_chain: List[ReasoningStep]
    shap_values: List[SHAPValues]


class TriageResponse(BaseModel):
    """Complete triage response to frontend"""

    patient_id: str
    timestamp: datetime
    transcription: Optional[Dict] = None
    triage: TriageResult
    estimated_wait_time: int = Field(default=0, description="Minutes")

    class Config:
        from_attributes = True
