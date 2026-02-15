"""Edge Deployment and ONNX Model API Endpoints"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from pydantic import BaseModel
from typing import List, Dict
import numpy as np

from database import get_db
from services.onnx_models import ONNXModelManager, EdgeDeploymentManager

router = APIRouter(prefix="/api/edge", tags=["edge-deployment"])

# Initialize edge services
model_manager = ONNXModelManager()
deployment_manager = EdgeDeploymentManager()


class InferenceRequest(BaseModel):
    """ONNX inference request"""
    features: List[float]
    model_name: str = "esi_classifier_v2"


class BatchInferenceRequest(BaseModel):
    """Batch inference request"""
    patients: List[Dict]


class VitalSignsInput(BaseModel):
    """Vital signs for anomaly detection"""
    systolic_bp: int
    diastolic_bp: int
    heart_rate: int
    temperature: float
    respiratory_rate: int
    oxygen_saturation: int


@router.get("/models")
async def list_onnx_models(db: Session = Depends(get_db)):
    """List all available ONNX models for edge deployment"""

    return {
        "models": model_manager.list_models(),
        "active_model": model_manager.active_model,
        "deployment_status": "ready",
    }


@router.get("/models/{model_name}")
async def get_model_info(model_name: str, db: Session = Depends(get_db)):
    """Get information about specific ONNX model"""

    info = model_manager.get_model_info(model_name)

    if "error" in info:
        raise HTTPException(status_code=404, detail=info["error"])

    return info


@router.post("/inference/esi")
async def run_esi_inference(request: InferenceRequest, db: Session = Depends(get_db)):
    """Run ESI classification inference"""

    try:
        features = np.array(request.features, dtype=np.float32)

        result = model_manager.infer_esi_level(features)

        return {
            "inference": result,
            "inference_device": "cpu",
            "execution_backend": "onnxruntime",
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/inference/embedding")
async def generate_symptom_embedding(
    symptom: str, db: Session = Depends(get_db)
):
    """Generate symptom text embedding"""

    result = model_manager.infer_symptom_embedding(symptom)

    return result


@router.post("/inference/vitals")
async def detect_vital_anomalies(
    vitals: VitalSignsInput, db: Session = Depends(get_db)
):
    """Detect anomalies in vital signs"""

    vitals_dict = vitals.dict()
    result = model_manager.detect_vital_anomalies(vitals_dict)

    return result


@router.post("/inference/batch")
async def run_batch_inference(
    request: BatchInferenceRequest, db: Session = Depends(get_db)
):
    """Run batch inference on multiple patients"""

    result = model_manager.batch_infer(request.patients)

    return result


@router.get("/models/performance")
async def get_model_performance(db: Session = Depends(get_db)):
    """Get performance metrics for active model"""

    return model_manager.get_model_performance()


@router.get("/deployment/status")
async def get_deployment_status(db: Session = Depends(get_db)):
    """Get overall edge deployment status"""

    return deployment_manager.get_deployment_status()


@router.get("/phc/{phc_id}/status")
async def get_phc_status(phc_id: str, db: Session = Depends(get_db)):
    """Get specific PHC deployment status"""

    status = deployment_manager.get_deployment_status()

    if phc_id not in status["phcs"]:
        raise HTTPException(status_code=404, detail=f"PHC {phc_id} not found")

    return {
        "phc": status["phcs"][phc_id],
        "timestamp": datetime.utcnow().isoformat(),
    }


@router.post("/phc/{phc_id}/sync")
async def sync_phc_data(phc_id: str, db: Session = Depends(get_db)):
    """Trigger data sync with central server"""

    result = deployment_manager.sync_phc_data(phc_id)

    if "error" in result:
        raise HTTPException(status_code=404, detail=result["error"])

    return result


@router.post("/phc/{phc_id}/model-update")
async def push_model_to_phc(phc_id: str, model_name: str, db: Session = Depends(get_db)):
    """Push model update to PHC"""

    result = deployment_manager.push_model_update(phc_id, model_name)

    if "error" in result:
        raise HTTPException(status_code=404, detail=result["error"])

    return result


@router.get("/phc/{phc_id}/queue")
async def get_offline_queue(phc_id: str, db: Session = Depends(get_db)):
    """Get patient queue for offline PHC"""

    result = deployment_manager.get_offline_queue(phc_id)

    return result


@router.get("/system/requirements")
async def get_system_requirements(db: Session = Depends(get_db)):
    """Get system requirements for edge deployment"""

    return {
        "minimum_specs": {
            "ram_mb": 512,
            "storage_gb": 2,
            "processor": "ARM Cortex-A7 or equivalent",
            "internet": "Optional (works offline)",
        },
        "recommended_specs": {
            "ram_mb": 2048,
            "storage_gb": 8,
            "processor": "ARM Cortex-A53 or better",
            "internet": "WiFi/4G for sync",
        },
        "supported_devices": [
            "Raspberry Pi 4",
            "Odroid XU4",
            "Android devices (8.0+)",
            "Linux tablets",
        ],
        "installation_time_minutes": 15,
        "cold_start_time_seconds": 8,
    }


@router.post("/health-check")
async def edge_health_check(db: Session = Depends(get_db)):
    """Health check for edge deployments"""

    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "models_available": len(model_manager.models),
        "active_model": model_manager.active_model,
        "phcs_monitored": len(deployment_manager.deployed_phcs),
        "inference_latency_ms": model_manager.models[model_manager.active_model]["latency_ms"],
    }


@router.get("/storage-info")
async def get_storage_info(db: Session = Depends(get_db)):
    """Get storage requirements and usage info"""

    return {
        "models_total_size_mb": sum(m["file_size_mb"] for m in model_manager.models.values()),
        "models_compressed_mb": sum(
            m["file_size_mb"] * 0.7 for m in model_manager.models.values()
        ),
        "database_per_patient_mb": 0.5,
        "software_base_mb": 50,
        "total_minimum_required_mb": 500,
        "total_recommended_mb": 2000,
    }


@router.get("/bandwidth-estimates")
async def get_bandwidth_estimates(db: Session = Depends(get_db)):
    """Get bandwidth requirements for sync operations"""

    return {
        "initial_deployment_mb": 4 * 3.8,  # All models
        "weekly_update_mb": 2.0,
        "daily_queue_sync_mb": 0.5,
        "patient_data_per_record_kb": 10,
        "recommended_upload_kbps": 256,
        "recommended_download_kbps": 512,
        "sync_frequency_hours": 12,
    }
