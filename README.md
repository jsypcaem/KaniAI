<p align="center"><img src="frontend/public/logo_name.png" alt="KaniAI" width="280"/></p>

<p align="center"><strong>AI-Powered Smart Patient Triage System for Indian Primary Health Centres</strong></p>

<p align="center">
<img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python"/>
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
<img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI"/>
<img src="https://img.shields.io/badge/XGBoost-FF6600?style=for-the-badge&logo=xgboost&logoColor=white" alt="XGBoost"/>
<img src="https://img.shields.io/badge/CrewAI-4A154B?style=for-the-badge&logo=ai&logoColor=white" alt="CrewAI"/>
<img src="https://img.shields.io/badge/Flower-00C7B7?style=for-the-badge&logo=flower&logoColor=white" alt="Flower"/>
<img src="https://img.shields.io/badge/ONNX-005CED?style=for-the-badge&logo=onnx&logoColor=white" alt="ONNX"/>
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
</p>

---

## Overview

India's Primary Health Centres (PHCs) serve over 800 million rural citizens, yet most operate without standardized triage protocols. With fewer than 1 doctor per 1,000 people in rural areas and no emergency severity classification, patients often face dangerous delays  the difference between ESI Level 1 (immediate resuscitation) and ESI Level 3 (urgent care) can mean life or death.

KaniAI is an AI-powered triage system purpose-built for Indian PHCs. It combines a multi-agent reasoning pipeline with the Emergency Severity Index (ESI) framework to classify patient urgency across 5 levels. The system accepts voice input in 12+ Indian languages, integrates with India's Ayushman Bharat Digital Mission (ABDM) for health records, and provides SHAP-based explainability so clinicians understand every classification decision.

The platform is built on five core pillars: **Multi-Agent AI Triage** using CrewAI's sequential pipeline, **India-Native Design** with ABHA ID integration and vernacular language support, **Privacy-First Architecture** through federated learning and on-device inference, **Explainable AI** with SHAP waterfall plots and reasoning chains, and **Offline-Ready Deployment** via ONNX model optimization for low-connectivity PHCs.

---

## System Architecture

<p align="center"><img src="SysArch.png" alt="System Architecture" width="800"/></p>

---

## Key Features

| Pillar | Description |
|--------|-------------|
| **Multi-Agent AI Triage** | 4-agent CrewAI sequential pipeline  Intake Processor, Clinical Analyzer, ESI Classifier, and Recommendation Engine  each with specialized tools and reasoning capabilities |
| **India-Native Design** | ABHA ID verification, ABDM health record integration, voice-first input in 12+ Indian languages via Whisper + Bhashini, mobile-first UI for PHC workers |
| **Privacy-First Architecture** | Federated learning with Flower framework ensures patient data never leaves the hospital. FedAvg aggregation across PHC nodes with differential privacy guarantees |
| **Explainable AI** | SHAP TreeExplainer generates feature importance waterfall plots and natural-language reasoning chains for every ESI classification, building clinician trust |
| **Offline-Ready Deployment** | XGBoost models exported to ONNX format for sub-second inference on edge devices. Automatic sync when connectivity is restored |

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js, React, TypeScript | App Router with role-based dashboards and real-time queue |
| **Frontend** | Tailwind CSS, shadcn/ui, Radix UI | Mobile-first component library with ESI color system |
| **Backend** | FastAPI, SQLAlchemy, WebSocket | Async API server with real-time queue updates |
| **ML/AI** | XGBoost, SHAP, ONNX | ESI classification with explainability and edge deployment |
| **ML/AI** | CrewAI, LangChain | Multi-agent triage reasoning pipeline |
| **Voice** | Whisper, Bhashini API | Multilingual speech-to-text for 12+ Indian languages |
| **Privacy** | Flower (Federated Learning) | Cross-hospital model training without data sharing |
| **Integration** | ABDM API | ABHA ID verification and health record retrieval |

---

## ML Performance Metrics

| Metric | Value |
|--------|-------|
| Overall Accuracy | 85% (vs 78% manual triage) |
| Inference Speed | < 1 second (250-500ms) |
| Fairness Equity Score | 82 / 100 |
| AUC-ROC | > 0.88 |

**Per-ESI Precision:**

| ESI Level | Precision | Description |
|-----------|-----------|-------------|
| ESI-1 (Immediate) | 92% | Resuscitation cases |
| ESI-2 (Emergent) | 88% | High-risk situations |
| ESI-3 (Urgent) | 82% | Urgent care needed |
| ESI-4 (Less Urgent) | 80% | Non-urgent conditions |
| ESI-5 (Non-Urgent) | 76% | Minor complaints |

**Projected Impact per Hospital:**

| Metric | Value |
|--------|-------|
| Lives Saved | 400-500 per year |
| Wait Time Reduction | 75% |
| Return on Investment | 400% |

See [`dataset/`](./dataset/) for full metrics, training pipeline, and fairness audit results.

---

## Project Structure

```
KaniAI/
├── frontend/          # Next.js patient interface & staff dashboards
├── backend/           # FastAPI multi-agent triage engine
├── dataset/           # ML training pipeline, datasets & metrics
└── SysArch.png        # System architecture diagram
```

---

## Quick Start

**1. Frontend** (Patient Interface)

```bash
cd frontend
pnpm install
pnpm dev
```

See [`frontend/README.md`](./frontend/README.md) for full setup instructions.

**2. Backend** (Triage Engine)

```bash
cd backend
pip install -r requirements.txt
python main.py
```

See [`backend/README.md`](./backend/README.md) for API documentation and configuration.

**3. ML Pipeline** (Model Training)

```bash
cd dataset/scripts
python run_pipeline.py
```

See [`dataset/README.md`](./dataset/README.md) for dataset details and model training.

---

## Repository Structure

| Directory | README | Description |
|-----------|--------|-------------|
| [`frontend/`](./frontend/) | [Frontend README](./frontend/README.md) | Next.js app with role-based dashboards, voice triage, and real-time queue |
| [`backend/`](./backend/) | [Backend README](./backend/README.md) | FastAPI server with CrewAI agents, SHAP explainability, and ABDM integration |
| [`dataset/`](./dataset/) | [Dataset README](./dataset/README.md) | 10,000+ patient records, XGBoost pipeline, fairness audit, and federated learning |

---

Team JNR || NIT Trichy x Kanini Software Solutions Hackathon 2026
