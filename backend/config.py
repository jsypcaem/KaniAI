"""Configuration and constants for KaniAI backend"""
from enum import Enum
from typing import Dict, List
from pydantic_settings import BaseSettings


class ESILevel(int, Enum):
    """ESI Triage Levels"""
    IMMEDIATE = 1
    EMERGENT = 2
    URGENT = 3
    LESS_URGENT = 4
    NON_URGENT = 5


class Department(str, Enum):
    """Hospital Departments"""
    EMERGENCY = "EMERGENCY"
    CARDIOLOGY = "CARDIOLOGY"
    GENERAL = "GENERAL"
    NEUROLOGY = "NEUROLOGY"
    PEDIATRICS = "PEDIATRICS"
    OB_GYN = "OB_GYN"
    ENT = "ENT"
    ORTHOPEDICS = "ORTHOPEDICS"


class Settings(BaseSettings):
    """Application settings from environment variables"""

    # API Configuration
    API_TITLE: str = "KaniAI India Backend"
    API_VERSION: str = "1.0.0"
    DEBUG: bool = False
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001"]

    # Database
    DATABASE_URL: str = "sqlite:///./kaniai.db"

    # AI/ML Configuration
    OPENAI_API_KEY: str = ""
    WHISPER_MODEL: str = "base"  # Options: tiny, base, small, medium, large
    USE_MOCK_LLM: bool = True  # Use mock LLM instead of OpenAI

    # ABDM Configuration
    ABDM_BASE_URL: str = "https://sandbox.abdm.gov.in"
    USE_MOCK_ABDM: bool = True  # Use mock data instead of real ABDM

    # External Services
    BHASHINI_API_KEY: str = ""
    USE_MOCK_TRANSLATION: bool = True

    # Federated Learning
    FL_SERVER_URL: str = "http://localhost:8080"
    USE_MOCK_FL: bool = True

    # Queue Settings
    QUEUE_MAX_WAIT_TIME: int = 120  # minutes
    AVERAGE_TRIAGE_TIME: int = 5  # minutes

    class Config:
        env_file = ".env"


settings = Settings()


# ESI Color Mapping
ESI_COLORS = {
    ESILevel.IMMEDIATE: "#DC2626",      # Red
    ESILevel.EMERGENT: "#F97316",       # Orange
    ESILevel.URGENT: "#EAB308",         # Yellow
    ESILevel.LESS_URGENT: "#22C55E",    # Green
    ESILevel.NON_URGENT: "#3B82F6",     # Blue
}


# ESI Names
ESI_NAMES = {
    ESILevel.IMMEDIATE: "Immediate",
    ESILevel.EMERGENT: "Emergent",
    ESILevel.URGENT: "Urgent",
    ESILevel.LESS_URGENT: "Less Urgent",
    ESILevel.NON_URGENT: "Non-Urgent",
}


# Department Mappings
DEPARTMENT_MAP: Dict[str, Department] = {
    "chest pain": Department.CARDIOLOGY,
    "cardiac": Department.CARDIOLOGY,
    "heart": Department.CARDIOLOGY,
    "difficulty breathing": Department.EMERGENCY,
    "unconscious": Department.EMERGENCY,
    "bleeding": Department.EMERGENCY,
    "trauma": Department.EMERGENCY,
    "fever": Department.GENERAL,
    "cough": Department.GENERAL,
    "headache": Department.NEUROLOGY,
    "neurological": Department.NEUROLOGY,
    "dizziness": Department.NEUROLOGY,
    "pregnancy": Department.OB_GYN,
    "labor": Department.OB_GYN,
    "fracture": Department.ORTHOPEDICS,
    "injury": Department.ORTHOPEDICS,
}


# Supported Languages (ISO 639-1 codes)
SUPPORTED_LANGUAGES = [
    "en",  # English
    "hi",  # Hindi
    "ta",  # Tamil
    "te",  # Telugu
    "kn",  # Kannada
    "ml",  # Malayalam
    "bn",  # Bengali
    "mr",  # Marathi
    "gu",  # Gujarati
    "pa",  # Punjabi
    "or",  # Odia
    "as",  # Assamese
]


# Vital Signs Normal Ranges
VITAL_RANGES = {
    "systolic_bp": {"min": 90, "max": 140, "unit": "mmHg"},
    "diastolic_bp": {"min": 60, "max": 90, "unit": "mmHg"},
    "heart_rate": {"min": 60, "max": 100, "unit": "bpm"},
    "temperature": {"min": 36.5, "max": 37.5, "unit": "°C"},
    "respiratory_rate": {"min": 12, "max": 20, "unit": "/min"},
    "oxygen_saturation": {"min": 95, "max": 100, "unit": "%"},
}


# Red Flag Indicators
RED_FLAGS = {
    "chest pain": "Potential cardiac emergency",
    "difficulty breathing": "Respiratory distress",
    "unconscious": "Loss of consciousness",
    "severe bleeding": "Uncontrolled hemorrhage",
    "severe allergic reaction": "Anaphylaxis risk",
    "severe abdominal pain": "Acute abdomen",
    "neurological deficit": "Potential stroke",
}
