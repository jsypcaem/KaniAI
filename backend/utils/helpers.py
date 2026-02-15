"""Helper utilities"""
import uuid
from datetime import datetime
from typing import Dict, List, Optional
from config import ESILevel, DEPARTMENT_MAP, Department, RED_FLAGS


def generate_id() -> str:
    """Generate unique ID"""
    return str(uuid.uuid4())[:12]


def get_red_flags(symptoms: List[str], vitals: Dict) -> List[str]:
    """Identify red flags from symptoms and vitals"""
    flags = []

    # Check symptoms for red flags
    for symptom in symptoms:
        symptom_lower = symptom.lower()
        for flag_key, flag_desc in RED_FLAGS.items():
            if flag_key in symptom_lower:
                if flag_desc not in flags:
                    flags.append(flag_desc)

    # Check vitals for abnormalities
    if vitals.get("systolic_bp", 0) > 180 or vitals.get("systolic_bp", 999) < 80:
        flags.append("Abnormal blood pressure")

    if vitals.get("heart_rate", 0) > 120 or vitals.get("heart_rate", 999) < 40:
        flags.append("Abnormal heart rate")

    if vitals.get("temperature", 0) > 39 or vitals.get("temperature", 99) < 36:
        flags.append("Abnormal temperature")

    if vitals.get("oxygen_saturation", 100) < 90:
        flags.append("Low oxygen saturation")

    return list(set(flags))  # Remove duplicates


def infer_department(symptoms: List[str], esi_level: ESILevel) -> Department:
    """Infer department from symptoms and ESI level"""

    # Check for specific symptoms
    symptom_str = " ".join(symptoms).lower()

    for keyword, dept in DEPARTMENT_MAP.items():
        if keyword in symptom_str:
            return dept

    # Default based on ESI level
    if esi_level == ESILevel.IMMEDIATE:
        return Department.EMERGENCY
    elif esi_level == ESILevel.EMERGENT:
        return Department.CARDIOLOGY  # Default for emergent cases
    else:
        return Department.GENERAL


def calculate_esi_level_from_vitals(vitals: Dict) -> ESILevel:
    """Calculate preliminary ESI level based on vital signs"""

    # Critical vitals = ESI 1
    if (
        vitals.get("systolic_bp", 100) > 200
        or vitals.get("heart_rate", 100) > 140
        or vitals.get("oxygen_saturation", 100) < 85
        or vitals.get("temperature", 37) > 40
    ):
        return ESILevel.IMMEDIATE

    # Abnormal vitals = ESI 2
    if (
        vitals.get("systolic_bp", 100) > 160
        or vitals.get("heart_rate", 100) > 120
        or vitals.get("oxygen_saturation", 100) < 90
    ):
        return ESILevel.EMERGENT

    # Default to ESI 3
    return ESILevel.URGENT


def calculate_wait_time(esi_level: ESILevel, queue_size: int) -> int:
    """Estimate wait time based on ESI level and queue size"""

    # Base wait times per ESI level
    base_wait = {
        ESILevel.IMMEDIATE: 0,
        ESILevel.EMERGENT: 5,
        ESILevel.URGENT: 15,
        ESILevel.LESS_URGENT: 45,
        ESILevel.NON_URGENT: 90,
    }

    # Add queue time (5 minutes per patient, adjusted by ESI level)
    queue_multiplier = {
        ESILevel.IMMEDIATE: 0,  # No queue wait
        ESILevel.EMERGENT: 0.5,  # Half queue time
        ESILevel.URGENT: 1.0,  # Full queue time
        ESILevel.LESS_URGENT: 1.5,
        ESILevel.NON_URGENT: 2.0,
    }

    queue_wait = (queue_size * 5) * queue_multiplier.get(esi_level, 1.0)

    return int(base_wait.get(esi_level, 30) + queue_wait)


def format_timestamp(dt: datetime) -> str:
    """Format datetime to ISO string"""
    return dt.isoformat()
