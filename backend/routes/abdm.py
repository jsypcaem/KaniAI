"""ABDM (Health ID) integration endpoints"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List

from services.abdm_client import ABDMClient

router = APIRouter(prefix="/api/abdm", tags=["abdm"])
abdm_client = ABDMClient()


class ABHALookupRequest(BaseModel):
    """Request to lookup ABHA ID"""

    abha_id: str


class OTPVerifyRequest(BaseModel):
    """Request to verify OTP"""

    transaction_id: str
    otp: str


class ABHARecordsRequest(BaseModel):
    """Request to fetch patient records"""

    abha_id: str
    token: str


class ABHALookupResponse(BaseModel):
    """Response from ABHA lookup"""

    verified: bool
    patient: Optional[dict] = None
    requires_otp: bool
    transaction_id: Optional[str] = None
    message: Optional[str] = None


class OTPVerifyResponse(BaseModel):
    """Response from OTP verification"""

    success: bool
    token: Optional[str] = None


class ABHARecordsResponse(BaseModel):
    """ABHA health records response"""

    conditions: List[str] = []
    medications: List[str] = []
    allergies: List[str] = []
    recent_visits: List[dict] = []
    last_updated: Optional[str] = None


@router.post("/lookup", response_model=ABHALookupResponse)
async def lookup_abha_id(request: ABHALookupRequest):
    """
    Lookup patient by ABHA ID

    Request: {"abha_id": "91-1234-5678-9012"}
    Response: {
        "verified": true,
        "patient": {...},
        "requires_otp": true,
        "transaction_id": "..."
    }
    """

    try:
        result = abdm_client.lookup_abha_id(request.abha_id)

        return ABHALookupResponse(
            verified=result.get("verified", False),
            patient=result.get("patient"),
            requires_otp=result.get("requires_otp", False),
            transaction_id=result.get("transaction_id"),
            message=result.get("message"),
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"ABDM lookup failed: {str(e)}")


@router.post("/otp-verify", response_model=OTPVerifyResponse)
async def verify_otp(request: OTPVerifyRequest):
    """
    Verify OTP for ABHA ID

    Request: {"transaction_id": "...", "otp": "123456"}
    Response: {"success": true, "token": "..."}
    """

    try:
        result = abdm_client.verify_otp(request.transaction_id, request.otp)

        return OTPVerifyResponse(
            success=result.get("success", False),
            token=result.get("token"),
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OTP verification failed: {str(e)}")


@router.post("/records", response_model=ABHARecordsResponse)
async def get_patient_records(request: ABHARecordsRequest):
    """
    Fetch patient health records from ABDM

    Request: {"abha_id": "...", "token": "..."}
    Response: {
        "conditions": [...],
        "medications": [...],
        "allergies": [...],
        "recent_visits": [...]
    }
    """

    try:
        records = abdm_client.get_patient_records(request.abha_id, request.token)

        return ABHARecordsResponse(
            conditions=records.get("conditions", []),
            medications=records.get("medications", []),
            allergies=records.get("allergies", []),
            recent_visits=records.get("recent_visits", []),
            last_updated=records.get("last_updated"),
        )

    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Failed to fetch health records: {str(e)}"
        )
