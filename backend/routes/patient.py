"""Patient detail endpoints"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime
from typing import Optional

from database import get_db, PatientDB, TriageResultDB
from models.patient import PatientResponse
from models.triage import TriageResponse, TriageResult
from services.queue_manager import QueueManager

router = APIRouter(prefix="/api/patient", tags=["patient"])
queue_manager = QueueManager()


class PatientStatusUpdate(BaseModel):
    """Update patient queue status"""

    status: str  # waiting, called, in_progress, completed


class PatientDetailResponse(BaseModel):
    """Complete patient detail with triage results"""

    patient: PatientResponse
    triage: Optional[TriageResult] = None
    queue_info: Optional[dict] = None
    timestamp: datetime


@router.get("/{patient_id}", response_model=PatientDetailResponse)
async def get_patient_detail(patient_id: str, db: Session = Depends(get_db)):
    """
    Get patient details with latest triage results
    """

    # Get patient
    patient = db.query(PatientDB).filter(PatientDB.id == patient_id).first()

    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    # Get latest triage result
    triage = (
        db.query(TriageResultDB)
        .filter(TriageResultDB.patient_id == patient_id)
        .order_by(TriageResultDB.created_at.desc())
        .first()
    )

    # Get queue position
    queue_info = None
    if triage:
        queue_info = queue_manager.get_patient_queue_position(db, patient_id)

    triage_result = None
    if triage:
        triage_result = TriageResult(
            esi_level=triage.esi_level,
            esi_level_confidence=triage.esi_level_confidence,
            department=triage.department,
            red_flags=triage.red_flags,
            recommendations=triage.recommendations,
            reasoning_chain=triage.reasoning_chain,
            shap_values=triage.shap_values,
        )

    return PatientDetailResponse(
        patient=PatientResponse(
            id=patient.id,
            abha_id=patient.abha_id,
            name=patient.name,
            age=patient.age,
            gender=patient.gender,
            phone=patient.phone,
            created_at=patient.created_at,
        ),
        triage=triage_result,
        queue_info=queue_info,
        timestamp=datetime.utcnow(),
    )


@router.post("/{patient_id}/status")
async def update_patient_status(
    patient_id: str,
    update: PatientStatusUpdate,
    db: Session = Depends(get_db),
):
    """
    Update patient queue status

    Status values: waiting, called, in_progress, completed
    """

    # Find patient's queue item
    from database import QueueItemDB

    queue_item = (
        db.query(QueueItemDB)
        .filter(QueueItemDB.patient_id == patient_id)
        .first()
    )

    if not queue_item:
        raise HTTPException(status_code=404, detail="Patient not in queue")

    # Update status
    result = queue_manager.update_patient_status(db, patient_id, update.status)

    if not result:
        raise HTTPException(status_code=500, detail="Failed to update patient status")

    return {
        "success": True,
        "status": update.status,
        "timestamp": datetime.utcnow().isoformat(),
    }


class RetriageRequest(BaseModel):
    """Request to re-run triage"""

    reason: Optional[str] = None


@router.post("/{patient_id}/retriage", response_model=dict)
async def retriage_patient(
    patient_id: str,
    request: RetriageRequest,
    db: Session = Depends(get_db),
):
    """
    Re-run triage for patient (when condition changes)

    In production, this would re-collect vitals/symptoms and re-run triage engine.
    For this MVP, we return the latest result.
    """

    # Get latest triage result
    triage = (
        db.query(TriageResultDB)
        .filter(TriageResultDB.patient_id == patient_id)
        .order_by(TriageResultDB.created_at.desc())
        .first()
    )

    if not triage:
        raise HTTPException(status_code=404, detail="No previous triage found")

    return {
        "success": True,
        "message": f"Retriage initiated for reason: {request.reason}",
        "previous_esi": triage.esi_level,
        "timestamp": datetime.utcnow().isoformat(),
    }
