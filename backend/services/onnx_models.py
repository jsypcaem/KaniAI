"""ONNX Edge Models - Offline capability for rural deployment"""
from typing import Dict, List, Tuple, Any
import numpy as np
from datetime import datetime


class ONNXModelManager:
    """Manages ONNX models for edge deployment"""

    def __init__(self):
        """Initialize ONNX model manager"""
        self.models: Dict[str, Dict] = self._init_models()
        self.active_model = "esi_classifier_v2"
        self.inference_cache = {}

    def _init_models(self) -> Dict:
        """Initialize available ONNX models"""
        return {
            "esi_classifier_v1": {
                "name": "ESI Classifier v1",
                "file_size_mb": 2.4,
                "features": 8,
                "accuracy": 0.83,
                "latency_ms": 45,
                "deployed_to_phc": False,
                "download_url": "https://models.kaniai.in/esi_classifier_v1.onnx",
            },
            "esi_classifier_v2": {
                "name": "ESI Classifier v2",
                "file_size_mb": 3.8,
                "features": 16,
                "accuracy": 0.91,
                "latency_ms": 52,
                "deployed_to_phc": True,
                "download_url": "https://models.kaniai.in/esi_classifier_v2.onnx",
            },
            "symptom_embedder": {
                "name": "Symptom Text Embedder",
                "file_size_mb": 1.2,
                "features": 384,
                "accuracy": 0.94,
                "latency_ms": 28,
                "deployed_to_phc": True,
                "download_url": "https://models.kaniai.in/symptom_embedder.onnx",
            },
            "vital_anomaly_detector": {
                "name": "Vital Signs Anomaly Detector",
                "file_size_mb": 0.8,
                "features": 6,
                "accuracy": 0.97,
                "latency_ms": 12,
                "deployed_to_phc": True,
                "download_url": "https://models.kaniai.in/vital_anomaly_detector.onnx",
            },
        }

    def get_model_info(self, model_name: str) -> Dict:
        """Get information about a specific model"""
        return self.models.get(model_name, {"error": f"Model {model_name} not found"})

    def list_models(self) -> List[Dict]:
        """List all available ONNX models"""
        return [
            {
                "name": name,
                **info
            }
            for name, info in self.models.items()
        ]

    def infer_esi_level(self, features: np.ndarray) -> Dict:
        """Run inference using ESI classifier"""
        # Mock ONNX inference - would use onnxruntime in production
        # Input: 16 features
        # Output: ESI level (1-5) + confidence

        # Normalize features
        features_normalized = self._normalize_features(features)

        # Mock model inference
        esi_scores = self._mock_onnx_inference(features_normalized)

        esi_level = int(np.argmax(esi_scores)) + 1
        confidence = float(np.max(esi_scores))

        return {
            "model": self.active_model,
            "esi_level": esi_level,
            "confidence": confidence,
            "esi_scores": {
                "esi_1": float(esi_scores[0]),
                "esi_2": float(esi_scores[1]),
                "esi_3": float(esi_scores[2]),
                "esi_4": float(esi_scores[3]),
                "esi_5": float(esi_scores[4]),
            },
            "latency_ms": self.models[self.active_model]["latency_ms"],
            "inference_time": datetime.utcnow().isoformat(),
        }

    def infer_symptom_embedding(self, symptom_text: str) -> Dict:
        """Generate symptom text embedding"""
        # Mock embedding - would use actual ONNX model
        embedding = np.random.randn(384).astype(np.float32)

        return {
            "model": "symptom_embedder",
            "symptom": symptom_text,
            "embedding_dim": 384,
            "embedding": embedding.tolist()[:10] + ["..."],  # Show first 10 dims
            "latency_ms": self.models["symptom_embedder"]["latency_ms"],
        }

    def detect_vital_anomalies(self, vitals: Dict) -> Dict:
        """Detect anomalies in vital signs"""
        # Features: [systolic_bp, diastolic_bp, hr, temp, rr, spo2]
        vital_features = np.array([
            vitals.get("systolic_bp", 120),
            vitals.get("diastolic_bp", 80),
            vitals.get("heart_rate", 80),
            vitals.get("temperature", 37),
            vitals.get("respiratory_rate", 16),
            vitals.get("oxygen_saturation", 98),
        ], dtype=np.float32)

        # Mock anomaly detection
        anomaly_score = self._mock_anomaly_score(vital_features)

        is_anomaly = anomaly_score > 0.5
        anomalies_detected = []

        if vitals.get("systolic_bp", 120) > 180:
            anomalies_detected.append("High systolic blood pressure")
        if vitals.get("heart_rate", 80) > 120:
            anomalies_detected.append("Tachycardia")
        if vitals.get("temperature", 37) > 39:
            anomalies_detected.append("High fever")
        if vitals.get("oxygen_saturation", 98) < 90:
            anomalies_detected.append("Low oxygen saturation")

        return {
            "model": "vital_anomaly_detector",
            "is_anomaly": is_anomaly,
            "anomaly_score": float(anomaly_score),
            "anomalies": anomalies_detected,
            "normal_range_violations": len(anomalies_detected),
            "latency_ms": self.models["vital_anomaly_detector"]["latency_ms"],
        }

    def batch_infer(self, batch_data: List[Dict]) -> List[Dict]:
        """Run batch inference on multiple patients"""
        results = []

        for patient_data in batch_data:
            features = np.array([
                patient_data.get("age", 45),
                patient_data.get("systolic_bp", 120),
                patient_data.get("diastolic_bp", 80),
                patient_data.get("heart_rate", 80),
                patient_data.get("temperature", 37),
                patient_data.get("respiratory_rate", 16),
                patient_data.get("oxygen_saturation", 98),
                patient_data.get("symptom_severity", 5),
                patient_data.get("symptom_embedding_0", 0.5),
                patient_data.get("symptom_embedding_1", 0.3),
                patient_data.get("previous_esi", 3),
                patient_data.get("comorbidity_count", 1),
                patient_data.get("red_flag_score", 0.2),
                patient_data.get("vital_anomaly_score", 0.1),
                patient_data.get("heart_rate_variability", 0.05),
                patient_data.get("bp_variability", 0.08),
            ], dtype=np.float32)

            result = self.infer_esi_level(features)
            result["patient_id"] = patient_data.get("patient_id")
            results.append(result)

        return {
            "batch_size": len(batch_data),
            "results": results,
            "total_latency_ms": len(batch_data) * 52,  # Approximate
            "inference_timestamp": datetime.utcnow().isoformat(),
        }

    def get_model_performance(self) -> Dict:
        """Get performance metrics for active model"""
        model_info = self.models[self.active_model]

        return {
            "active_model": self.active_model,
            "accuracy": model_info["accuracy"],
            "latency_ms": model_info["latency_ms"],
            "memory_mb": model_info["file_size_mb"],
            "features_required": model_info["features"],
            "throughput_per_minute": int(60000 / model_info["latency_ms"]),
            "model_size_compressed": f"{model_info['file_size_mb'] * 0.7:.1f} MB",
            "suitable_for_edge": True,
            "performance_report_date": datetime.utcnow().isoformat(),
        }

    @staticmethod
    def _normalize_features(features: np.ndarray) -> np.ndarray:
        """Normalize features for model input"""
        # Z-score normalization
        mean = np.mean(features)
        std = np.std(features)
        return (features - mean) / (std + 1e-8)

    @staticmethod
    def _mock_onnx_inference(features: np.ndarray) -> np.ndarray:
        """Mock ONNX model inference"""
        # Simulate softmax output for 5 ESI classes
        logits = np.random.randn(5)
        scores = np.exp(logits) / np.sum(np.exp(logits))
        return scores

    @staticmethod
    def _mock_anomaly_score(vitals: np.ndarray) -> float:
        """Mock anomaly detection score"""
        # Simple heuristic: deviation from normal ranges
        normal_ranges = {
            0: (90, 140),    # systolic BP
            1: (60, 90),     # diastolic BP
            2: (60, 100),    # heart rate
            3: (36.5, 37.5), # temperature
            4: (12, 20),     # respiratory rate
            5: (95, 100),    # SpO2
        }

        deviations = []
        for i, (vital, (low, high)) in enumerate(normal_ranges.items()):
            if vitals[i] < low or vitals[i] > high:
                deviations.append(abs(vitals[i] - (low + high) / 2) / ((high - low) / 2))

        return np.mean(deviations) if deviations else 0.0


class EdgeDeploymentManager:
    """Manages edge deployment of models to PHCs"""

    def __init__(self):
        """Initialize edge deployment manager"""
        self.deployed_phcs: Dict[str, Dict] = self._init_phcs()

    def _init_phcs(self) -> Dict:
        """Initialize PHC deployment status"""
        return {
            "phc_mp_001": {
                "name": "PHC Manpur, Madhya Pradesh",
                "state": "Madhya Pradesh",
                "district": "Indore",
                "is_online": False,
                "models_deployed": ["esi_classifier_v2", "vital_anomaly_detector"],
                "last_sync": "2026-02-10T08:30:00Z",
                "database_size_mb": 45,
                "pending_updates": 1,
            },
            "phc_raj_001": {
                "name": "PHC Rajpura, Rajasthan",
                "state": "Rajasthan",
                "district": "Jalore",
                "is_online": False,
                "models_deployed": ["esi_classifier_v2"],
                "last_sync": "2026-02-12T14:20:00Z",
                "database_size_mb": 28,
                "pending_updates": 2,
            },
            "phc_bihar_001": {
                "name": "PHC Gaya, Bihar",
                "state": "Bihar",
                "district": "Gaya",
                "is_online": False,
                "models_deployed": ["vital_anomaly_detector"],
                "last_sync": "2026-02-05T10:15:00Z",
                "database_size_mb": 32,
                "pending_updates": 3,
            },
        }

    def get_deployment_status(self) -> Dict:
        """Get overall edge deployment status"""
        total_phcs = len(self.deployed_phcs)
        online_phcs = sum(1 for phc in self.deployed_phcs.values() if phc["is_online"])
        total_pending = sum(
            phc["pending_updates"] for phc in self.deployed_phcs.values()
        )

        return {
            "total_phcs_deployed": total_phcs,
            "online_phcs": online_phcs,
            "offline_phcs": total_phcs - online_phcs,
            "total_pending_updates": total_pending,
            "average_database_size_mb": np.mean(
                [phc["database_size_mb"] for phc in self.deployed_phcs.values()]
            ),
            "phcs": self.deployed_phcs,
        }

    def sync_phc_data(self, phc_id: str) -> Dict:
        """Sync PHC with central server"""
        if phc_id not in self.deployed_phcs:
            return {"error": f"PHC {phc_id} not found"}

        phc = self.deployed_phcs[phc_id]

        return {
            "phc_id": phc_id,
            "phc_name": phc["name"],
            "sync_status": "completed",
            "records_synced": np.random.randint(10, 100),
            "models_updated": phc["pending_updates"],
            "data_transferred_mb": phc["database_size_mb"],
            "sync_duration_seconds": np.random.randint(30, 180),
            "next_sync_scheduled": datetime.utcnow().isoformat(),
        }

    def push_model_update(self, phc_id: str, model_name: str) -> Dict:
        """Push model update to specific PHC"""
        if phc_id not in self.deployed_phcs:
            return {"error": f"PHC {phc_id} not found"}

        return {
            "phc_id": phc_id,
            "model": model_name,
            "update_status": "queued",
            "expected_delivery_time": "next_sync",
            "bandwidth_required_mb": 3.8,
            "notification_sent": True,
        }

    def get_offline_queue(self, phc_id: str) -> Dict:
        """Get patient triage queue for offline PHC"""
        return {
            "phc_id": phc_id,
            "queue_status": "local_database",
            "patients_waiting": np.random.randint(2, 8),
            "last_synced_records": np.random.randint(5, 20),
            "pending_cloud_sync": np.random.randint(1, 5),
            "database_size_mb": self.deployed_phcs[phc_id]["database_size_mb"],
            "storage_available_mb": 500,
        }
