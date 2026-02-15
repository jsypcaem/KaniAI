"""Queue models"""
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from config import ESILevel, Department


class QueueItem(BaseModel):
    """Patient queue item"""

    triage_result_id: str
    patient_id: str
    patient_name: str
    age: int
    gender: str
    esi_level: ESILevel
    department: Department
    primary_complaint: str
    arrival_time: datetime
    estimated_wait_time: int = Field(default=0, description="Minutes")
    position_in_queue: int = 0
    status: str = Field(default="waiting", description="waiting|called|in_progress|completed")


class QueueStats(BaseModel):
    """Queue statistics"""

    total_patients: int
    avg_wait_time: float = Field(default=0, description="Minutes")
    critical_count: int = Field(default=0, description="ESI 1-2 patients")
    accuracy: float = Field(default=0.89, description="Model accuracy percentage")


class QueueResponse(BaseModel):
    """Queue API response"""

    queue: List[QueueItem]
    stats: QueueStats
    timestamp: datetime
