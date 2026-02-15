"""
API Client for Frontend-Backend Integration
Provides client library for frontend to call backend APIs
"""

import httpx
import asyncio
import json
from typing import Dict, Optional, List, AsyncGenerator
from pydantic import BaseModel
import logging
from datetime import datetime

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class TriageAPIClient:
    """Client for KaniAI Triage API."""

    def __init__(self, base_url: str = "http://localhost:8000"):
        self.base_url = base_url
        self.client = httpx.AsyncClient(base_url=base_url, timeout=30.0)

    async def health_check(self) -> Dict:
        """Check API health."""
        try:
            response = await self.client.get("/api/health")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"Health check failed: {str(e)}")
            return {"status": "error", "error": str(e)}

    async def create_triage(self, triage_request: Dict) -> Dict:
        """Create triage assessment."""
        try:
            response = await self.client.post(
                "/api/triage",
                json=triage_request
            )
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            logger.error(f"Triage error: {e.response.text}")
            return {"error": e.response.text}
        except Exception as e:
            logger.error(f"Request failed: {str(e)}")
            return {"error": str(e)}

    async def get_queue(self) -> Dict:
        """Get current patient queue."""
        try:
            response = await self.client.get("/api/queue")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"Queue fetch failed: {str(e)}")
            return {"queue": [], "error": str(e)}

    async def call_patient(self, triage_id: str) -> Dict:
        """Mark patient as called."""
        try:
            response = await self.client.post(f"/api/queue/{triage_id}/call")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"Call patient failed: {str(e)}")
            return {"error": str(e)}

    async def mark_patient_seen(self, triage_id: str) -> Dict:
        """Mark patient as seen."""
        try:
            response = await self.client.post(f"/api/queue/{triage_id}/seen")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"Mark seen failed: {str(e)}")
            return {"error": str(e)}

    async def get_fairness_metrics(self) -> Dict:
        """Get fairness analysis metrics."""
        try:
            response = await self.client.get("/api/fairness-metrics")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"Fairness metrics failed: {str(e)}")
            return {"error": str(e)}

    async def get_fl_status(self) -> Dict:
        """Get federated learning status."""
        try:
            response = await self.client.get("/api/fl/status")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"FL status failed: {str(e)}")
            return {"error": str(e)}

    async def stream_queue_updates(self) -> AsyncGenerator[Dict, None]:
        """Stream real-time queue updates via WebSocket."""
        try:
            async with self.client.stream("GET", "/ws/queue") as response:
                async for line in response.aiter_lines():
                    if line:
                        yield json.loads(line)
        except Exception as e:
            logger.error(f"Queue stream failed: {str(e)}")

    async def close(self):
        """Close client connection."""
        await self.client.aclose()


# ==================== Example Usage ====================

async def demo_triage_flow():
    """Demonstrate complete triage flow."""
    print("\n" + "=" * 70)
    print("🏥 KANIÁI TRIAGE API - DEMO FLOW")
    print("=" * 70 + "\n")

    client = TriageAPIClient()

    try:
        # 1. Check API health
        print("✅ Checking API health...")
        health = await client.health_check()
        print(f"   Status: {health.get('status', 'unknown')}")
        print(f"   Models loaded: {health.get('models_loaded', False)}\n")

        # 2. Create triage request
        print("👨‍⚕️  Creating triage assessment...")
        triage_request = {
            "patient": {
                "abha_id": "91-1234-5678-9012",
                "name": "Rajesh Kumar",
                "age": 58,
                "gender": "M",
                "phone": "+91-9876543210",
                "medical_history": ["diabetes", "hypertension"],
                "medications": ["metformin", "enalapril"],
                "allergies": []
            },
            "vitals": {
                "heart_rate": 105,
                "systolic_bp": 135,
                "diastolic_bp": 85,
                "temperature": 37.2,
                "oxygen_saturation": 94,
                "respiratory_rate": 22
            },
            "symptoms": ["chest pain", "shortness of breath"],
            "pain_severity": 7
        }

        result = await client.create_triage(triage_request)

        if "error" not in result:
            print(f"   Triage ID: {result.get('triage_id')}")
            print(f"   ESI Level: {result.get('esi_level')}")
            print(f"   Confidence: {result.get('confidence'):.2%}")
            print(f"   Department: {result.get('department')}")
            print(f"   Wait Time: {result.get('estimated_wait_minutes')} minutes")
            print(f"   Red Flags: {', '.join(result.get('red_flags', []))}\n")

            # 3. Get queue
            print("📋 Fetching patient queue...")
            queue = await client.get_queue()
            print(f"   Total patients: {queue.get('total_patients', 0)}")
            for patient in queue.get('queue', [])[:3]:
                print(f"   - {patient.get('patient_id')}: ESI {patient.get('esi_level')}\n")

            # 4. Get fairness metrics
            print("⚖️  Fetching fairness metrics...")
            fairness = await client.get_fairness_metrics()
            print(f"   Equity Score: {fairness.get('equity_score', 0)}")
            print(f"   Gender Distribution: {fairness.get('gender_distribution', {})}\n")

            # 5. Get FL status
            print("🔄 Fetching federated learning status...")
            fl_status = await client.get_fl_status()
            print(f"   Current Round: {fl_status.get('current_round')}")
            print(f"   Connected Hospitals: {fl_status.get('connected_hospitals')}")
            print(f"   Accuracy: {fl_status.get('current_accuracy'):.2%}\n")

        else:
            print(f"   Error: {result.get('error')}\n")

    except Exception as e:
        print(f"❌ Demo failed: {str(e)}\n")

    finally:
        await client.close()

    print("=" * 70 + "\n")


# ==================== Frontend Integration Helper ====================

class FrontendIntegrationHelper:
    """Helper class for frontend integration."""

    @staticmethod
    def format_triage_response_for_frontend(api_response: Dict) -> Dict:
        """Format API response for frontend display."""
        return {
            "status": "success" if "error" not in api_response else "error",
            "triage": {
                "id": api_response.get("triage_id"),
                "patientId": api_response.get("patient_id"),
                "esiLevel": api_response.get("esi_level"),
                "confidence": api_response.get("confidence"),
                "department": api_response.get("department"),
                "estimatedWait": api_response.get("estimated_wait_minutes"),
                "redFlags": api_response.get("red_flags", []),
                "patientSummary": api_response.get("patient_summary"),
                "clinicianReport": api_response.get("clinician_report"),
                "timestamp": api_response.get("timestamp")
            },
            "explanation": {
                "reasoningChain": api_response.get("reasoning_chain", []),
                "shapExplanation": api_response.get("shap_explanation", {})
            }
        }

    @staticmethod
    def build_triage_request_from_form(form_data: Dict) -> Dict:
        """Build API request from frontend form data."""
        return {
            "patient": {
                "abha_id": form_data.get("abhaId", ""),
                "name": form_data.get("name", ""),
                "age": form_data.get("age", 0),
                "gender": form_data.get("gender", ""),
                "phone": form_data.get("phone", ""),
                "medical_history": form_data.get("medicalHistory", []),
                "medications": form_data.get("medications", []),
                "allergies": form_data.get("allergies", [])
            },
            "vitals": {
                "heart_rate": form_data.get("vitals", {}).get("heartRate", 0),
                "systolic_bp": form_data.get("vitals", {}).get("systolicBp", 0),
                "diastolic_bp": form_data.get("vitals", {}).get("diastolicBp", 0),
                "temperature": form_data.get("vitals", {}).get("temperature", 0),
                "oxygen_saturation": form_data.get("vitals", {}).get("oxygenSaturation", 0),
                "respiratory_rate": form_data.get("vitals", {}).get("respiratoryRate", 0)
            },
            "symptoms": form_data.get("symptoms", []),
            "pain_severity": form_data.get("painSeverity", 0)
        }


if __name__ == "__main__":
    print("🚀 KaniAI Triage API Client")
    print("Running demonstration...\n")

    # Run demo
    asyncio.run(demo_triage_flow())
