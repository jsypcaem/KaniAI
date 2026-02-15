"""ABDM (India Health ID) integration client"""
from typing import Dict, Optional, List
from datetime import datetime
import random
from config import settings


class ABDMClient:
    """Client for ABDM health ID and records integration"""

    def __init__(self):
        """Initialize ABDM client"""
        self.base_url = settings.ABDM_BASE_URL
        self.use_mock = settings.USE_MOCK_ABDM
        self.mock_patients = self._init_mock_data()

    def lookup_abha_id(self, abha_id: str) -> Dict:
        """
        Lookup patient by ABHA ID

        Returns: {
            "verified": bool,
            "patient": {...},
            "requires_otp": bool,
            "transaction_id": str
        }
        """

        if self.use_mock:
            return self._mock_lookup(abha_id)

        # Real ABDM API call would go here
        # For now, mock implementation
        return self._mock_lookup(abha_id)

    def verify_otp(self, transaction_id: str, otp: str) -> Dict:
        """
        Verify OTP for ABHA ID

        Returns: {"success": bool, "token": str}
        """

        if self.use_mock:
            # Mock OTP always succeeds
            return {
                "success": True,
                "token": f"token_{transaction_id}_{random.randint(1000, 9999)}",
            }

        # Real ABDM API call would go here
        return {"success": True, "token": f"token_{transaction_id}"}

    def get_patient_records(
        self, abha_id: str, token: str
    ) -> Dict:
        """
        Fetch patient health records from ABDM

        Returns: {
            "conditions": [...],
            "medications": [...],
            "allergies": [...],
            "recent_visits": [...]
        }
        """

        if self.use_mock:
            return self._mock_get_records(abha_id)

        # Real ABDM API call would go here
        return self._mock_get_records(abha_id)

    def _mock_lookup(self, abha_id: str) -> Dict:
        """Mock ABHA lookup"""

        # Check if ABHA ID exists in mock data
        for patient in self.mock_patients:
            if patient["abha_id"] == abha_id:
                return {
                    "verified": True,
                    "patient": {
                        "id": patient["id"],
                        "name": patient["name"],
                        "age": patient["age"],
                        "gender": patient["gender"],
                        "phone": patient.get("phone"),
                        "abha_id": abha_id,
                    },
                    "requires_otp": True,
                    "transaction_id": f"txn_{random.randint(100000, 999999)}",
                }

        # Unknown ABHA ID
        return {
            "verified": False,
            "patient": None,
            "requires_otp": False,
            "message": "ABHA ID not found",
        }

    def _mock_get_records(self, abha_id: str) -> Dict:
        """Mock health records retrieval"""

        # Find patient in mock data
        patient = None
        for p in self.mock_patients:
            if p["abha_id"] == abha_id:
                patient = p
                break

        if not patient:
            return {
                "conditions": [],
                "medications": [],
                "allergies": [],
                "recent_visits": [],
            }

        return {
            "conditions": patient.get("conditions", []),
            "medications": patient.get("medications", []),
            "allergies": patient.get("allergies", []),
            "recent_visits": patient.get("recent_visits", []),
            "last_updated": datetime.utcnow().isoformat(),
        }

    def _init_mock_data(self) -> List[Dict]:
        """Initialize mock patient data for ABDM"""

        return [
            {
                "id": "P001",
                "abha_id": "91-1234-5678-9001",
                "name": "Rajesh Kumar",
                "age": 58,
                "gender": "M",
                "phone": "9876543210",
                "conditions": ["Type 2 Diabetes", "Hypertension", "Hyperlipidemia"],
                "medications": [
                    "Metformin 500mg BD",
                    "Amlodipine 5mg OD",
                    "Atorvastatin 20mg OD",
                ],
                "allergies": [],
                "recent_visits": [
                    {
                        "date": "2026-02-01",
                        "hospital": "Max Healthcare",
                        "chief_complaint": "Routine checkup",
                    }
                ],
            },
            {
                "id": "P002",
                "abha_id": "91-1234-5678-9002",
                "name": "Priya Singh",
                "age": 45,
                "gender": "F",
                "phone": "9876543211",
                "conditions": ["Asthma"],
                "medications": ["Salbutamol inhaler"],
                "allergies": ["Penicillin"],
                "recent_visits": [
                    {
                        "date": "2026-01-15",
                        "hospital": "Apollo Hospitals",
                        "chief_complaint": "Asthma exacerbation",
                    }
                ],
            },
            {
                "id": "P003",
                "abha_id": "91-1234-5678-9003",
                "name": "Amit Patel",
                "age": 72,
                "gender": "M",
                "phone": "9876543212",
                "conditions": [
                    "Coronary Artery Disease",
                    "Atrial Fibrillation",
                    "CKD Stage 2",
                ],
                "medications": [
                    "Aspirin 75mg OD",
                    "Warfarin 5mg OD",
                    "Bisoprolol 5mg OD",
                    "Furosemide 40mg OD",
                ],
                "allergies": ["Cephalosporins"],
                "recent_visits": [
                    {
                        "date": "2026-02-05",
                        "hospital": "AIIMS Delhi",
                        "chief_complaint": "Chest pain, palpitations",
                    }
                ],
            },
        ]
