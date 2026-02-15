<p align="center"><img src="../frontend/public/logo_name.png" alt="KaniAI" width="280"/></p>

<p align="center"><strong>Backend - Multi-Agent Triage Engine</strong></p>

<p align="center">
<img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python"/>
<img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI"/>
<img src="https://img.shields.io/badge/CrewAI-4A154B?style=for-the-badge&logo=ai&logoColor=white" alt="CrewAI"/>
<img src="https://img.shields.io/badge/XGBoost-FF6600?style=for-the-badge&logo=xgboost&logoColor=white" alt="XGBoost"/>
<img src="https://img.shields.io/badge/SHAP-4B0082?style=for-the-badge" alt="SHAP"/>
<img src="https://img.shields.io/badge/Whisper-74AA9C?style=for-the-badge&logo=openai&logoColor=white" alt="Whisper"/>
<img src="https://img.shields.io/badge/Bhashini-FF9933?style=for-the-badge" alt="Bhashini"/>
<img src="https://img.shields.io/badge/Flower-00C7B7?style=for-the-badge&logo=flower&logoColor=white" alt="Flower"/>
<img src="https://img.shields.io/badge/SQLAlchemy-D71F00?style=for-the-badge&logo=sqlalchemy&logoColor=white" alt="SQLAlchemy"/>
<img src="https://img.shields.io/badge/WebSocket-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="WebSocket"/>
</p>

---

## Overview

KaniAI's backend is a multi-agent AI triage engine built on FastAPI, designed to classify patient urgency using the Emergency Severity Index (ESI) framework. The system combines a 4-agent CrewAI sequential pipeline with XGBoost classification, SHAP-based explainability, multilingual voice processing, and ABDM integration — all served through async REST and WebSocket endpoints.

The engine supports federated learning across hospital nodes using the Flower framework, ensuring patient data never leaves individual facilities while continuously improving model accuracy.

---

## Architecture

### Multi-Agent Pipeline

```
Patient Input (Voice/Text)
        │
        ▼
┌─────────────────────┐
│  Intake Processor    │  Extracts symptoms, vitals, demographics
│  Agent               │  from voice transcription or text input
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│  Clinical Analyzer   │  Cross-references symptoms with medical
│  Agent               │  knowledge base, identifies red flags
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│  ESI Classifier      │  XGBoost model prediction with SHAP
│  Agent               │  explainability for ESI level assignment
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│  Recommendation      │  Generates department routing, wait time
│  Engine Agent        │  estimates, and clinical recommendations
└─────────┴───────────┘
          │
          ▼
   Triage Result + SHAP Explanation
```

### Service Layer

| Service | File | Responsibility |
|---------|------|----------------|
| Triage Engine | `services/triage_engine.py` | Orchestrates the multi-agent pipeline and ESI classification |
| Voice Engine | `services/voice_engine.py` | Whisper transcription + Bhashini translation pipeline |
| Queue Manager | `services/queue_manager.py` | ESI-prioritized queue with WebSocket broadcast |
| ABDM Client | `services/abdm_client.py` | ABHA verification and health record retrieval |
| Federated Learning | `services/federated_learning.py` | Flower client/server management and model aggregation |
| ONNX Models | `services/onnx_models.py` | ONNX runtime inference for edge deployment |

---

## API Endpoints

### Triage

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/triage/voice` | Submit voice recording for AI triage (multipart/form-data) |
| `POST` | `/api/triage/text` | Submit text symptoms for AI triage (application/json) |

### Queue Management

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/queue` | Retrieve current queue sorted by ESI priority |
| `WS` | `/ws/queue` | Real-time queue updates via WebSocket |

### ABDM Integration

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/abdm/lookup` | Look up patient by ABHA ID |
| `POST` | `/api/abdm/otp-verify` | Verify patient identity via OTP |
| `POST` | `/api/abdm/records` | Retrieve patient health records from ABDM |

### Patient Management

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/patient/{id}` | Get patient details and triage history |
| `POST` | `/api/patient/{id}/status` | Update patient status in queue |
| `POST` | `/api/patient/{id}/retriage` | Initiate re-triage for existing patient |

### Admin

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/admin/metrics` | Hospital-wide analytics and performance data |
| `GET` | `/api/admin/fl-status` | Federated learning training status |
| `GET` | `/api/admin/health` | System health check |

### Edge Deployment

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/edge/status` | Edge node status and model version |
| `POST` | `/api/edge/sync` | Synchronize model updates from federated server |

---

## Key Request/Response Examples

### Voice Triage

```bash
curl -X POST http://localhost:8000/api/triage/voice \
  -F "audio=@patient_recording.wav" \
  -F "language=hi"
```

```json
{
  "triage_result": {
    "id": "tr-2024-001",
    "patient_id": "p-001",
    "esi_level": 2,
    "esi_level_confidence": 0.89,
    "department": "CARDIOLOGY",
    "symptoms": ["chest pain", "shortness of breath", "sweating"],
    "red_flags": ["chest pain", "difficulty breathing"],
    "reasoning_chain": [
      {"agent": "Intake Processor", "output": "Extracted 3 symptoms from Hindi voice input"},
      {"agent": "Clinical Analyzer", "output": "2 red flags identified — cardiac emergency indicators"},
      {"agent": "ESI Classifier", "output": "ESI-2 assigned with 89% confidence"},
      {"agent": "Recommendation Engine", "output": "Route to Cardiology, immediate attention required"}
    ],
    "shap_values": {
      "heart_rate": 0.23,
      "systolic_bp": 0.18,
      "chest_pain": 0.31,
      "age": 0.08,
      "oxygen_saturation": -0.12
    },
    "recommendations": ["Immediate ECG", "Cardiac enzyme panel", "Continuous monitoring"]
  },
  "transcription": {
    "original_text": "मुझे सीने में दर्द हो रहा है और सांस लेने में तकलीफ है",
    "translated_text": "I am having chest pain and difficulty breathing",
    "detected_language": "hi",
    "confidence": 0.94
  }
}
```

### Text Triage

```bash
curl -X POST http://localhost:8000/api/triage/text \
  -H "Content-Type: application/json" \
  -d '{
    "patient_id": "p-002",
    "symptoms": ["high fever", "severe headache", "body ache"],
    "vitals": {
      "temperature": 39.2,
      "heart_rate": 110,
      "systolic_bp": 130,
      "diastolic_bp": 85,
      "respiratory_rate": 22,
      "oxygen_saturation": 96
    }
  }'
```

### Queue

```bash
curl http://localhost:8000/api/queue
```

```json
{
  "queue": [
    {
      "id": "q-001",
      "patient_name": "Rajesh Kumar",
      "esi_level": 1,
      "department": "EMERGENCY",
      "primary_complaint": "Severe chest pain",
      "position_in_queue": 1,
      "estimated_wait_time": 0,
      "status": "in_progress"
    }
  ],
  "total": 12,
  "departments": ["EMERGENCY", "CARDIOLOGY", "GENERAL", "NEUROLOGY"]
}
```

---

## Multi-Agent Pipeline

| Agent | Role | Tools | Output |
|-------|------|-------|--------|
| **Intake Processor** | Extract structured data from raw patient input | Voice transcription, NLP parsing, demographic extraction | Structured symptom list, vitals, patient profile |
| **Clinical Analyzer** | Medical knowledge cross-referencing | Red flag detection, symptom correlation, medical history analysis | Risk assessment, red flags, pre-existing condition impact |
| **ESI Classifier** | ESI level assignment with explainability | XGBoost model, SHAP TreeExplainer, confidence scoring | ESI level (1-5), confidence score, SHAP feature importance |
| **Recommendation Engine** | Clinical routing and care recommendations | Department mapping, wait time estimation, care protocol lookup | Department assignment, recommendations, estimated wait time |

---

## Explainability Engine

The SHAP (SHapley Additive exPlanations) integration provides transparency for every triage decision:

- **SHAP TreeExplainer** optimized for XGBoost generates per-feature importance scores
- **Waterfall plots** show how each clinical feature pushes the prediction toward higher or lower ESI levels
- **Feature importance ranking** identifies the top contributing factors (vital signs, symptoms, demographics)
- **Natural-language reasoning chains** translate SHAP values into clinician-readable explanations

---

## Voice and Multilingual Pipeline

```
Audio Input (any Indian language)
      │
      ▼
┌──────────────┐
│   Whisper     │  Speech-to-text with language detection
│   large-v3   │  Supports 12+ Indian languages
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Bhashini    │  Government of India translation API
│   API         │  Translates to English for clinical processing
└──────┬───────┘
       │
       ▼
  Structured English text → Multi-Agent Pipeline
```

**Supported Languages:** English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, Assamese

---

## ABDM Integration

```
Patient provides ABHA ID
      │
      ▼
POST /api/abdm/lookup  →  Verify ABHA ID with ABDM gateway
      │
      ▼
POST /api/abdm/otp-verify  →  Patient confirms identity via OTP
      │
      ▼
POST /api/abdm/records  →  Fetch linked health records
      │
      ▼
Health records fed into Clinical Analyzer agent
```

Integration with India's Ayushman Bharat Digital Mission enables:
- ABHA ID-based patient identification
- OTP-based consent and identity verification
- Retrieval of historical health records for context-aware triage

---

## Federated Learning

KaniAI uses the Flower framework for federated learning across hospital nodes:

- **Architecture:** Central aggregation server + hospital-level clients
- **Algorithm:** FedAvg (Federated Averaging) with configurable rounds
- **Privacy:** Patient data never leaves the hospital node. Only model weight updates are transmitted
- **Differential Privacy:** Noise injection during gradient computation prevents model inversion attacks
- **Sync:** Automatic model synchronization when connectivity is available

---

## Database

SQLite database with the following schema:

| Table | Key Columns | Purpose |
|-------|-------------|---------|
| `patients` | id, abha_id, name, age, gender, phone | Patient demographics and identification |
| `triage_results` | id, patient_id, esi_level, symptoms, vitals, reasoning_chain, shap_values | Complete triage records with AI explanations |
| `queue_items` | id, patient_id, esi_level, department, status, position_in_queue | Real-time queue state and tracking |
| `audit_logs` | id, patient_id, action, actor, details | Compliance audit trail for all operations |

---

## Getting Started

**Prerequisites:** Python 3.10+

**1. Install dependencies:**

```bash
cd backend
pip install -r requirements.txt
```

**2. Configure environment variables:**

```bash
cp .env.example .env
# Edit .env with your configuration
```

**3. Start the server:**

```bash
python main.py
```

The API will be available at `http://localhost:8000` with interactive docs at `http://localhost:8000/docs`.

**4. Docker deployment:**

```bash
docker-compose up --build
```

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | SQLAlchemy database connection string | `sqlite:///./kaniai.db` |
| `OPENAI_API_KEY` | OpenAI API key for Whisper and LLM agents | — |
| `BHASHINI_API_KEY` | Bhashini API key for Indian language translation | — |
| `ABDM_BASE_URL` | ABDM gateway base URL | `https://abdm.gov.in` |
| `FL_SERVER_URL` | Flower federated learning server URL | `http://localhost:8080` |
| `WHISPER_MODEL` | Whisper model size (tiny, base, small, medium, large) | `base` |
| `CORS_ORIGINS` | Allowed CORS origins | `["http://localhost:3000"]` |
| `DEBUG` | Enable debug mode with hot reload | `false` |
