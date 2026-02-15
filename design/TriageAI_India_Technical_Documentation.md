# KaniAI India
## AI-Powered Smart Patient Triage System
### Complete Technical Documentation

---

**NIT Trichy × Kanini Software Solutions Hackathon 2026**  
**Team: [Your Team Name]**  
**Version 1.0 | February 2026**

---

# Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement with Statistics](#2-problem-statement-with-statistics)
3. [Solution Overview](#3-solution-overview)
4. [System Architecture](#4-system-architecture)
5. [Module 1: Patient Interface Layer](#5-module-1-patient-interface-layer)
6. [Module 2: Voice & Multilingual Engine](#6-module-2-voice--multilingual-engine)
7. [Module 3: Multi-Agent Triage Pipeline](#7-module-3-multi-agent-triage-pipeline)
8. [Module 4: Medical AI & Classification](#8-module-4-medical-ai--classification)
9. [Module 5: Explainability Layer](#9-module-5-explainability-layer)
10. [Module 6: Federated Learning System](#10-module-6-federated-learning-system)
11. [Module 7: ABDM Integration](#11-module-7-abdm-integration)
12. [Module 8: Edge/Offline Deployment](#12-module-8-edgeoffline-deployment)
13. [Module 9: Real-Time Dashboard](#13-module-9-real-time-dashboard)
14. [Complete Tech Stack Summary](#14-complete-tech-stack-summary)
15. [API Specifications](#15-api-specifications)
16. [Database Schema](#16-database-schema)
17. [32-Hour Implementation Plan](#17-32-hour-implementation-plan)
18. [Competitive Differentiation](#18-competitive-differentiation)
19. [Kanini Business Alignment](#19-kanini-business-alignment)

---

# 1. Executive Summary

## What is KaniAI India?

**KaniAI India** is the first AI-powered patient triage system designed specifically for India's 1.4 billion people. It combines multi-agent AI orchestration, 22-language voice support, privacy-preserving federated learning, and native integration with India's Ayushman Bharat Digital Mission (ABDM) — capabilities no global competitor offers.

## Core Value Proposition

| Problem | Our Solution | Impact |
|---------|--------------|--------|
| 79.9% specialist shortage | AI-assisted triage reduces dependency on specialists | 3x more patients triaged per hour |
| 41-60 min OPD wait times | Intelligent queue prioritization | Target: <15 min average wait |
| No Indian language support | 22 languages via Bhashini + Whisper | 900M+ rural Indians can access |
| Data privacy concerns | Federated learning - data never leaves hospital | DPDP Act 2023 compliant |
| No offline capability | ONNX edge models in PWA | Works in rural PHCs without internet |

## Five Differentiating Pillars

```
┌─────────────────────────────────────────────────────────────────────┐
│                    KaniAI INDIA - 5 PILLARS                       │
├─────────────────────────────────────────────────────────────────────┤
│  1. MULTI-AGENT     │  4 specialized CrewAI agents with            │
│     ARCHITECTURE    │  auditable chain-of-thought reasoning        │
├─────────────────────────────────────────────────────────────────────┤
│  2. INDIA-NATIVE    │  ABDM/ABHA integration (740M health IDs)     │
│     INTEGRATION     │  + Bhashini (22 languages)                   │
├─────────────────────────────────────────────────────────────────────┤
│  3. PRIVACY-FIRST   │  Flower federated learning - models improve  │
│     AI              │  without sharing patient data                │
├─────────────────────────────────────────────────────────────────────┤
│  4. EXPLAINABLE     │  SHAP visualizations + chain-of-thought      │
│     DECISIONS       │  for every triage decision                   │
├─────────────────────────────────────────────────────────────────────┤
│  5. OFFLINE-READY   │  ONNX edge models (<1MB) work without        │
│     DEPLOYMENT      │  internet in rural PHCs                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

# 2. Problem Statement with Statistics

## India's Healthcare Crisis: The Numbers

### Doctor Shortage Crisis

| Metric | Current Reality | WHO Standard | Gap |
|--------|-----------------|--------------|-----|
| Doctor-Patient Ratio | 1:836 (official) | 1:1,000 | - |
| Doctor-Patient Ratio | **1:1,456** (excluding AYUSH) | 1:1,000 | **45% deficit** |
| Rural Doctor Ratio | 1:25,000+ in some districts | 1:1,000 | **25x worse** |
| Doctors per 100K (Rural MP) | 12 | 100+ | **10x gap** |

*Source: HDFC ERGO Health Report 2024, BMC Public Health 2024*

### Specialist Shortage (Community Health Centers)

| Specialist Type | Vacancy Rate | Positions Filled |
|-----------------|--------------|------------------|
| Surgeons | **83.3%** vacant | Only 16.7% |
| Physicians | **81.9%** vacant | Only 18.1% |
| Pediatricians | **80.5%** vacant | Only 19.5% |
| OB/GYNs | **74.2%** vacant | Only 25.8% |
| **Overall** | **79.9%** vacant | Only 20.1% |

*Source: Rural Health Statistics 2024, ThePrint Analysis*

> **Critical Stat**: Only **541 of 5,480 CHCs** (9.9%) have all four required specialists.

### Primary Health Centre Overload

| Metric | Reality | Standard | Overload |
|--------|---------|----------|----------|
| Population per PHC | 36,049 | 20,000-30,000 | **50% over capacity** |
| Population per CHC | 164,027 | 80,000-120,000 | **100% over capacity** |
| PHCs meeting standards | **13%** | 100% | 87% substandard |

*Source: Down To Earth, IPHS Standards Report*

### Patient Wait Times

| Setting | Average Wait | Total Journey | Acceptable |
|---------|--------------|---------------|------------|
| Public Hospital OPD | **41-60 minutes** | 1-3 hours | <15 minutes |
| Emergency Triage | 20-40 minutes | 1-2 hours | <5 minutes |
| Rural PHC | Often no doctor available | Multiple visits needed | Same-day care |

### Disease Burden Context

| Disease Category | India Statistics | Triage Relevance |
|------------------|------------------|------------------|
| **NCDs (Total)** | 66-70% of all deaths | Chronic disease comorbidities affect triage |
| **CVD Deaths** | 272-350 per 100,000 (above global avg of 235) | Chest pain triage is critical |
| **CVD Age of Onset** | **10 years earlier** than Western populations | Younger patients need urgent cardiac triage |
| **Diabetes** | **101 million** Indians (highest globally) | Complications affect triage decisions |
| **Maternal Mortality** | 93 per 100,000 live births | 47% from hemorrhage (preventable with triage) |
| **Tropical Diseases** | Dengue, Malaria, TB, Chikungunya endemic | Seasonal triage patterns unique to India |

*Sources: PMC Cardiovascular Disease India 2020, ICMR-NCDIR 2024, PIB 2024*

### The ABDM Opportunity

| ABDM Metric | Current Status | Opportunity |
|-------------|----------------|-------------|
| ABHA IDs Created | **740 million** (~50% of India) | Unique patient identification |
| Health Records Linked | **670 million** | Patient history access |
| ABDM-Enabled Facilities | **320,000+** | Distribution network |
| FHIR Standard | Mandated R4 | Interoperability guaranteed |

*Source: Ministry of Health & Family Welfare, NHA 2024*

### What This Means for AI Triage

```
┌────────────────────────────────────────────────────────────────────────┐
│                    WHY AI TRIAGE IS CRITICAL NOW                       │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   79.9% SPECIALIST     +    740M ABHA IDs    =    UNPRECEDENTED        │
│      SHORTAGE               READY                  OPPORTUNITY         │
│                                                                        │
│   • AI can extend reach of available doctors                           │
│   • Patient history accessible via ABDM                                │
│   • Voice input eliminates literacy barriers                           │
│   • Offline capability reaches 900M rural Indians                      │
│   • Federated learning ensures privacy compliance                      │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

# 3. Solution Overview

## What KaniAI India Does

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         KaniAI INDIA FLOW                              │
└──────────────────────────────────────────────────────────────────────────┘

   PATIENT INPUT                    AI PROCESSING                   OUTPUT
   ════════════                    ══════════════                   ══════
        │                               │                              │
   ┌────▼────┐                   ┌──────▼──────┐                ┌──────▼──────┐
   │ Voice   │                   │  4-Agent    │                │ ESI Level   │
   │ (Hindi/ │                   │  CrewAI     │                │ (1-5)       │
   │ Tamil/  │ ───────────────▶  │  Pipeline   │ ─────────────▶ ├─────────────┤
   │ 22 lang)│                   │             │                │ Department  │
   └─────────┘                   │ ┌─────────┐ │                │ Routing     │
        │                        │ │Symptom  │ │                ├─────────────┤
   ┌────▼────┐                   │ │Collector│ │                │ SHAP        │
   │ Text    │                   │ └────┬────┘ │                │ Explanation │
   │ Input   │ ───────────────▶  │ ┌────▼────┐ │ ─────────────▶ ├─────────────┤
   └─────────┘                   │ │Medical  │ │                │ Wait Time   │
        │                        │ │Reasoner │ │                │ Estimate    │
   ┌────▼────┐                   │ └────┬────┘ │                ├─────────────┤
   │ EHR/    │                   │ ┌────▼────┐ │                │ Red Flags   │
   │ ABDM    │ ───────────────▶  │ │Urgency  │ │ ─────────────▶ │ Alerts      │
   │ Import  │                   │ │Classify │ │                └─────────────┘
   └─────────┘                   │ └────┬────┘ │
        │                        │ ┌────▼────┐ │
   ┌────▼────┐                   │ │Explain  │ │
   │ Vitals  │                   │ │Agent    │ │
   │ Entry   │ ───────────────▶  │ └─────────┘ │
   └─────────┘                   └─────────────┘
```

## Nine Core Modules

| # | Module | Purpose | Key Technology |
|---|--------|---------|----------------|
| 1 | **Patient Interface** | Mobile-first web UI for input | Next.js 14 + PWA |
| 2 | **Voice & Multilingual** | 22-language voice input | Whisper + Bhashini |
| 3 | **Multi-Agent Pipeline** | Orchestrated triage reasoning | CrewAI |
| 4 | **Medical AI** | Clinical reasoning & classification | MedGemma / Claude API + XGBoost |
| 5 | **Explainability** | Transparent decision rationale | SHAP + Chain-of-Thought |
| 6 | **Federated Learning** | Privacy-preserving model training | Flower |
| 7 | **ABDM Integration** | India health ID & records | FHIR R4 + ABDM Sandbox |
| 8 | **Edge Deployment** | Offline capability | ONNX Runtime Web |
| 9 | **Real-Time Dashboard** | Queue management & analytics | WebSocket + React |

---

# 4. System Architecture

## Complete Architecture Diagram

```
╔═══════════════════════════════════════════════════════════════════════════════╗
║                           KaniAI INDIA ARCHITECTURE                          ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║  ┌─────────────────────────── PRESENTATION LAYER ──────────────────────────┐  ║
║  │                                                                         │  ║
║  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  ║
║  │  │   Mobile    │  │   Voice     │  │   ABHA      │  │   Admin     │    │  ║
║  │  │   PWA UI    │  │   Input     │  │   Login     │  │   Dashboard │    │  ║
║  │  │  (Next.js)  │  │  (Recorder) │  │   (OAuth)   │  │  (Analytics)│    │  ║
║  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘    │  ║
║  │         │                │                │                │           │  ║
║  └─────────┼────────────────┼────────────────┼────────────────┼───────────┘  ║
║            │                │                │                │              ║
║            └────────────────┴────────────────┴────────────────┘              ║
║                                      │                                       ║
║                                      ▼                                       ║
║  ┌─────────────────────────── API GATEWAY LAYER ───────────────────────────┐  ║
║  │                                                                         │  ║
║  │                    FastAPI Backend (Python 3.11+)                       │  ║
║  │     ┌──────────────────────────────────────────────────────────┐       │  ║
║  │     │  /api/triage/voice  │  /api/triage/text  │  /api/queue   │       │  ║
║  │     │  /api/abdm/lookup   │  /api/explain      │  /api/metrics │       │  ║
║  │     └──────────────────────────────────────────────────────────┘       │  ║
║  │                                                                         │  ║
║  └─────────────────────────────────┬───────────────────────────────────────┘  ║
║                                    │                                          ║
║            ┌───────────────────────┼───────────────────────┐                  ║
║            │                       │                       │                  ║
║            ▼                       ▼                       ▼                  ║
║  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            ║
║  │  VOICE ENGINE   │    │  AGENT ENGINE   │    │  INTEGRATION    │            ║
║  │                 │    │                 │    │  ENGINE         │            ║
║  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            ║
║  │ │  Whisper    │ │    │ │  CrewAI     │ │    │ │  ABDM       │ │            ║
║  │ │  large-v3   │ │    │ │  Pipeline   │ │    │ │  Client     │ │            ║
║  │ └─────────────┘ │    │ └─────────────┘ │    │ └─────────────┘ │            ║
║  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            ║
║  │ │  Bhashini   │ │    │ │  MedGemma/  │ │    │ │  FHIR       │ │            ║
║  │ │  API        │ │    │ │  Claude API │ │    │ │  Parser     │ │            ║
║  │ └─────────────┘ │    │ └─────────────┘ │    │ └─────────────┘ │            ║
║  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            ║
║  │ │  Language   │ │    │ │  XGBoost    │ │    │ │  Flower     │ │            ║
║  │ │  Detector   │ │    │ │  Classifier │ │    │ │  FL Client  │ │            ║
║  │ └─────────────┘ │    │ └─────────────┘ │    │ └─────────────┘ │            ║
║  └─────────────────┘    └─────────────────┘    └─────────────────┘            ║
║            │                       │                       │                  ║
║            └───────────────────────┼───────────────────────┘                  ║
║                                    │                                          ║
║                                    ▼                                          ║
║  ┌─────────────────────────── EXPLAINABILITY LAYER ────────────────────────┐  ║
║  │                                                                         │  ║
║  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  ║
║  │  │    SHAP     │  │  Chain-of-  │  │ Uncertainty │  │  Confidence │    │  ║
║  │  │  Waterfall  │  │  Thought    │  │ Quantifier  │  │   Scores    │    │  ║
║  │  │    Plots    │  │  Display    │  │ (MC Dropout)│  │             │    │  ║
║  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │  ║
║  │                                                                         │  ║
║  └─────────────────────────────────┬───────────────────────────────────────┘  ║
║                                    │                                          ║
║                                    ▼                                          ║
║  ┌─────────────────────────── DATA LAYER ──────────────────────────────────┐  ║
║  │                                                                         │  ║
║  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  ║
║  │  │   SQLite    │  │   RAG       │  │   ONNX      │  │   Model     │    │  ║
║  │  │   Database  │  │   Vector    │  │   Models    │  │   Weights   │    │  ║
║  │  │             │  │   Store     │  │   (Edge)    │  │   (FL)      │    │  ║
║  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │  ║
║  │                                                                         │  ║
║  └─────────────────────────────────────────────────────────────────────────┘  ║
║                                                                               ║
║  ┌─────────────────────────── EXTERNAL SERVICES ───────────────────────────┐  ║
║  │                                                                         │  ║
║  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  ║
║  │  │   ABDM      │  │  Bhashini   │  │   Flower    │  │  Clinical   │    │  ║
║  │  │  Sandbox    │  │   Gov API   │  │  FL Server  │  │  Guidelines │    │  ║
║  │  │ (ABHA/HIE)  │  │ (22 langs)  │  │ (Aggregate) │  │  (ICMR/WHO) │    │  ║
║  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │  ║
║  │                                                                         │  ║
║  └─────────────────────────────────────────────────────────────────────────┘  ║
║                                                                               ║
╚═══════════════════════════════════════════════════════════════════════════════╝
```

## Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                            TRIAGE DATA FLOW                                  │
└──────────────────────────────────────────────────────────────────────────────┘

Step 1: INPUT CAPTURE
═══════════════════════════════════════════════════════════════════════════════
  Patient speaks         →  Whisper ASR        →  Text in Hindi
  "मुझे सीने में दर्द है"    (language detect)      "मुझे सीने में दर्द है"
                                                          │
                                                          ▼
                                                   Bhashini Translate
                                                          │
                                                          ▼
                                                   "I have chest pain"

Step 2: CONTEXT ENRICHMENT
═══════════════════════════════════════════════════════════════════════════════
  ABHA ID: 91-1234-5678-9012
           │
           ▼
  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
  │  ABDM Lookup    │ ──▶ │  Patient        │ ──▶ │  Merged         │
  │  (HIE API)      │     │  History        │     │  Context        │
  └─────────────────┘     │  • Diabetes     │     │  • Symptoms     │
                          │  • Hypertension │     │  • History      │
                          │  • Medications  │     │  • Vitals       │
                          └─────────────────┘     └─────────────────┘

Step 3: MULTI-AGENT PROCESSING
═══════════════════════════════════════════════════════════════════════════════
  ┌─────────────────────────────────────────────────────────────────────────┐
  │                         CrewAI Sequential Pipeline                       │
  │                                                                         │
  │  Agent 1              Agent 2              Agent 3              Agent 4 │
  │  ┌──────────┐        ┌──────────┐        ┌──────────┐        ┌────────┐│
  │  │ Symptom  │───────▶│ Medical  │───────▶│ Urgency  │───────▶│Explain ││
  │  │ Collector│        │ Reasoner │        │ Classify │        │ Agent  ││
  │  └──────────┘        └──────────┘        └──────────┘        └────────┘│
  │       │                   │                   │                   │    │
  │       ▼                   ▼                   ▼                   ▼    │
  │  Structured          Differential        ESI Level           Patient   │
  │  Symptoms            Diagnosis           + Confidence        Summary   │
  │                      + Red Flags         + SHAP              + Visuals │
  └─────────────────────────────────────────────────────────────────────────┘

Step 4: OUTPUT GENERATION
═══════════════════════════════════════════════════════════════════════════════
  ┌─────────────────────────────────────────────────────────────────────────┐
  │                          TRIAGE OUTPUT                                  │
  │                                                                         │
  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
  │  │ ESI LEVEL 2 │  │ DEPARTMENT: │  │   SHAP      │  │ WAIT TIME:  │   │
  │  │ ████████░░  │  │ CARDIOLOGY  │  │  Waterfall  │  │ ~5 minutes  │   │
  │  │ EMERGENT    │  │ /EMERGENCY  │  │   Plot      │  │ Position: 2 │   │
  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘   │
  │                                                                         │
  │  REASONING CHAIN:                                                       │
  │  ├─ Chest pain (radiating) → High cardiac suspicion (+0.45)            │
  │  ├─ Age 58 + Diabetes + Hypertension → Elevated risk (+0.30)           │
  │  ├─ Diaphoresis → Classic ACS presentation (+0.18)                     │
  │  └─ RECOMMENDATION: Immediate ECG, Troponin, Aspirin if no allergy     │
  │                                                                         │
  └─────────────────────────────────────────────────────────────────────────┘
```

---

# 5. Module 1: Patient Interface Layer

## Problem Solved

- **Challenge**: Healthcare workers in PHCs use basic Android phones; patients may be illiterate
- **Solution**: Mobile-first PWA with voice-primary input, minimal text, high-contrast UI

## Features

| Feature | Description | Priority |
|---------|-------------|----------|
| Mobile-First Design | Optimized for 375px viewport (iPhone SE baseline) | Must-Have |
| Voice Recording | One-tap audio capture with waveform visualization | Must-Have |
| Vital Signs Input | Quick-entry forms for BP, HR, Temp, SpO2 | Must-Have |
| Language Selector | 22 Indian languages dropdown | Must-Have |
| ABHA Login | OAuth integration with ABDM | Should-Have |
| Offline Mode | Service Worker + IndexedDB caching | Nice-to-Have |

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Framework | Next.js | 14+ | SSR, App Router, excellent PWA support |
| Styling | Tailwind CSS | 3.4+ | Utility-first, mobile-responsive |
| Components | shadcn/ui | Latest | Accessible, customizable, Tailwind-native |
| State | React Context + useReducer | Built-in | Sufficient for hackathon scope |
| Audio | react-media-recorder | 1.6+ | Simple audio capture API |
| PWA | next-pwa | 5.6+ | Service worker generation |
| Real-time | WebSocket (native) | - | Live queue updates |

## UI Component Structure

```
src/
├── app/
│   ├── page.tsx                  # Queue view (default)
│   ├── triage/page.tsx           # New patient triage
│   ├── patient/[id]/page.tsx     # Patient detail + results
│   └── admin/page.tsx            # Analytics dashboard
├── components/
│   ├── triage/
│   │   ├── VoiceRecorder.tsx     # Audio capture + waveform
│   │   ├── LanguageSelect.tsx    # 22-language dropdown
│   │   ├── VitalInputs.tsx       # BP, HR, Temp, SpO2 form
│   │   ├── SymptomChips.tsx      # Extracted symptom tags
│   │   └── ABHALogin.tsx         # ABDM OAuth flow
│   ├── results/
│   │   ├── ESIBadge.tsx          # Large colored urgency badge
│   │   ├── SHAPWaterfall.tsx     # Interactive SHAP plot
│   │   ├── ReasoningChain.tsx    # Agent-by-agent reasoning
│   │   └── DepartmentCard.tsx    # Routing recommendation
│   ├── queue/
│   │   ├── QueueList.tsx         # Real-time patient queue
│   │   ├── QueueCard.tsx         # Individual patient card
│   │   └── DepartmentFilter.tsx  # Filter by department
│   └── shared/
│       ├── Header.tsx
│       ├── BottomNav.tsx
│       └── LoadingSpinner.tsx
└── lib/
    ├── api.ts                    # API client functions
    ├── websocket.ts              # WebSocket connection
    └── onnx.ts                   # Edge model inference
```

## ESI Color System

| ESI Level | Name | Color | Hex | Action |
|-----------|------|-------|-----|--------|
| 1 | Immediate | Red | `#DC2626` | Resuscitation needed |
| 2 | Emergent | Orange | `#F97316` | Physician in 10 min |
| 3 | Urgent | Yellow | `#EAB308` | Physician in 30 min |
| 4 | Less Urgent | Green | `#22C55E` | Can wait 1-2 hours |
| 5 | Non-Urgent | Blue | `#3B82F6` | Refer to OPD |

---

# 6. Module 2: Voice & Multilingual Engine

## Problem Solved

- **Challenge**: 22 official languages, 1,652 dialects; many patients are illiterate
- **Solution**: Voice-first input with Whisper + Bhashini pipeline supporting all scheduled languages

## Features

| Feature | Description | Priority |
|---------|-------------|----------|
| Automatic Language Detection | Whisper identifies spoken language | Must-Have |
| Hindi + English ASR | High-accuracy transcription | Must-Have |
| 22-Language Translation | Via Bhashini NMT | Should-Have |
| Text-to-Speech Response | Patient hears triage result in their language | Nice-to-Have |
| Offline ASR | IndicConformer for edge deployment | Nice-to-Have |

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    VOICE & MULTILINGUAL PIPELINE                        │
└─────────────────────────────────────────────────────────────────────────┘

Patient Audio Input (any Indian language)
          │
          ▼
┌─────────────────────────────────────────┐
│         WHISPER LARGE-V3                │
│  • Automatic language detection         │
│  • Transcription in original language   │
│  • Confidence score                     │
│                                         │
│  Input: audio.wav                       │
│  Output: {                              │
│    "text": "मुझे सीने में दर्द है",          │
│    "language": "hi",                    │
│    "confidence": 0.94                   │
│  }                                      │
└───────────────────┬─────────────────────┘
                    │
                    ▼
         ┌──────────┴──────────┐
         │  Language = English? │
         └──────────┬──────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
         ▼ YES                 ▼ NO
┌─────────────────┐   ┌─────────────────────────┐
│ Direct to       │   │     BHASHINI API        │
│ Triage Pipeline │   │  • Translation to EN    │
└─────────────────┘   │  • Preserves medical    │
                      │    terminology          │
                      │                         │
                      │  Input: "मुझे सीने में दर्द है" │
                      │  Output: "I have chest  │
                      │          pain"          │
                      └───────────┬─────────────┘
                                  │
                                  ▼
                      ┌─────────────────────────┐
                      │   TRIAGE PIPELINE       │
                      │   (English input)       │
                      └─────────────────────────┘
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Primary ASR | OpenAI Whisper | large-v3 | Best multilingual accuracy |
| India Languages | Bhashini API | v2 | Government-backed, 22 languages, free |
| Offline Fallback | AI4Bharat IndicConformer | 600M | MIT license, all 22 languages |
| Audio Processing | pydub | 0.25+ | Audio format conversion |
| Streaming | websockets | 12+ | Real-time transcription display |

## Implementation

```python
# voice_engine.py

import whisper
import requests
from typing import Tuple, Optional

class VoiceEngine:
    def __init__(self):
        self.whisper_model = whisper.load_model("large-v3")
        self.bhashini_url = "https://meity-auth.ulcacontrib.org/ulca/apis/v0/model/compute"
        self.bhashini_key = os.environ.get("BHASHINI_API_KEY")
    
    def transcribe(self, audio_path: str) -> Tuple[str, str, float]:
        """
        Transcribe audio file and detect language.
        Returns: (text, language_code, confidence)
        """
        result = self.whisper_model.transcribe(
            audio_path, 
            task="transcribe",
            language=None  # Auto-detect
        )
        return (
            result["text"],
            result["language"],
            result.get("confidence", 0.9)
        )
    
    def translate_to_english(self, text: str, source_lang: str) -> str:
        """
        Translate non-English text to English via Bhashini.
        """
        if source_lang == "en":
            return text
        
        payload = {
            "pipelineTasks": [{
                "taskType": "translation",
                "config": {
                    "language": {
                        "sourceLanguage": source_lang,
                        "targetLanguage": "en"
                    }
                }
            }],
            "inputData": {
                "input": [{"source": text}]
            }
        }
        
        response = requests.post(
            self.bhashini_url,
            json=payload,
            headers={
                "Authorization": f"Bearer {self.bhashini_key}",
                "Content-Type": "application/json"
            }
        )
        
        return response.json()["pipelineResponse"][0]["output"][0]["target"]
    
    def process_audio(self, audio_path: str) -> dict:
        """
        Complete pipeline: transcribe + translate to English.
        """
        text, lang, confidence = self.transcribe(audio_path)
        english_text = self.translate_to_english(text, lang)
        
        return {
            "original_text": text,
            "language": lang,
            "confidence": confidence,
            "english_text": english_text
        }
```

## Supported Languages

| Tier | Languages | Bhashini Code | Demo Priority |
|------|-----------|---------------|---------------|
| **1** | Hindi | `hi` | ✓ Primary |
| **1** | English | `en` | ✓ Primary |
| **1** | Tamil | `ta` | ✓ Primary (NIT Trichy!) |
| **2** | Telugu | `te` | Supported |
| **2** | Kannada | `kn` | Supported |
| **2** | Malayalam | `ml` | Supported |
| **2** | Bengali | `bn` | Supported |
| **2** | Marathi | `mr` | Supported |
| **3** | Gujarati, Punjabi, Odia, Assamese, etc. | Various | Available |

---

# 7. Module 3: Multi-Agent Triage Pipeline

## Problem Solved

- **Challenge**: Triage requires multiple reasoning steps; single LLM calls lack auditability
- **Solution**: 4 specialized agents with explicit reasoning chains, each accountable for their domain

## Why Multi-Agent?

| Approach | Auditability | Accuracy | Complexity | Our Choice |
|----------|--------------|----------|------------|------------|
| Single LLM Call | Low | Medium | Low | ❌ |
| Chain-of-Prompts | Medium | Medium | Medium | ❌ |
| **Multi-Agent (CrewAI)** | **High** | **High** | Medium | ✓ |
| LangGraph | High | High | High | ❌ (overkill) |

**Academic Support**: A 2025 PMC systematic review found that multi-agent AI systems outperform single-model approaches on complex multi-step clinical tasks.

## Agent Definitions

### Agent 1: Symptom Collector

```python
from crewai import Agent, Task

symptom_collector = Agent(
    role="Empathetic Medical Interviewer",
    goal="Extract comprehensive, structured symptom information from patient input",
    backstory="""You are a compassionate triage nurse with 15 years of experience 
    in busy Indian emergency departments. You understand how Indian patients 
    describe symptoms - often using colloquial terms, metaphors, or indirect 
    descriptions. You speak Hindi, Tamil, and English fluently. You are skilled 
    at asking clarifying questions without causing anxiety.""",
    tools=[SymptomNormalizer(), VitalValidator()],
    verbose=True,
    allow_delegation=False
)

collect_symptoms_task = Task(
    description="""
    Analyze the patient's input and extract:
    1. Primary complaint with severity (1-10)
    2. Secondary symptoms
    3. Onset and duration
    4. Aggravating/relieving factors
    5. Associated symptoms
    
    Patient input: {patient_input}
    Vitals: {vitals}
    """,
    expected_output="""
    {
        "primary_complaint": {"symptom": "...", "severity": 1-10},
        "secondary_symptoms": [...],
        "onset": "...",
        "duration": "...",
        "aggravating_factors": [...],
        "relieving_factors": [...],
        "associated_symptoms": [...]
    }
    """,
    agent=symptom_collector
)
```

### Agent 2: Medical Reasoner

```python
medical_reasoner = Agent(
    role="Senior Emergency Physician",
    goal="Generate differential diagnosis with probability-ranked conditions",
    backstory="""You are a senior emergency medicine physician trained at AIIMS 
    with 20 years of experience. You specialize in tropical diseases endemic to 
    India (dengue, malaria, TB, chikungunya) and understand seasonal patterns 
    (monsoon-related illnesses). You follow ICMR guidelines and WHO protocols.
    You are particularly vigilant about red-flag symptoms that require immediate 
    escalation.""",
    tools=[ClinicalGuidelinesRAG(), PubMedSearch(), DrugInteractionChecker()],
    verbose=True,
    allow_delegation=False
)

diagnosis_task = Task(
    description="""
    Based on the structured symptoms, generate:
    1. Top 5 differential diagnoses with probability scores
    2. Red flag symptoms identified (if any)
    3. Supporting evidence from clinical guidelines
    4. Recommended immediate actions
    
    Symptoms: {symptoms}
    Patient history: {patient_history}
    """,
    expected_output="""
    {
        "differentials": [
            {"condition": "...", "probability": 0.XX, "evidence": [...]}
        ],
        "red_flags": [...],
        "guideline_references": [...],
        "immediate_actions": [...]
    }
    """,
    agent=medical_reasoner
)
```

### Agent 3: Urgency Classifier

```python
urgency_classifier = Agent(
    role="Triage Classification Specialist",
    goal="Assign accurate ESI level with confidence score and uncertainty quantification",
    backstory="""You implement the Emergency Severity Index (ESI) v4 protocol 
    with modifications for Indian healthcare context and resource constraints. 
    You understand that Indian hospitals often have different resource 
    availability than Western settings. You are trained to flag uncertain 
    cases for human review rather than making overconfident predictions.""",
    tools=[ESIClassifier(), SHAPExplainer(), UncertaintyQuantifier()],
    verbose=True,
    allow_delegation=False
)

classify_task = Task(
    description="""
    Based on symptoms and differential diagnosis:
    1. Assign ESI level (1-5) per ESI v4 protocol
    2. Calculate confidence score
    3. Generate SHAP feature importance values
    4. Flag if uncertainty exceeds threshold
    5. Recommend department routing
    
    Differentials: {differentials}
    Vitals: {vitals}
    """,
    expected_output="""
    {
        "esi_level": 1-5,
        "confidence": 0.XX,
        "uncertainty_flag": true/false,
        "shap_values": {"feature": importance, ...},
        "department": "...",
        "estimated_wait_minutes": XX
    }
    """,
    agent=urgency_classifier
)
```

### Agent 4: Explainability Agent

```python
explainer_agent = Agent(
    role="Clinical Communication Specialist",
    goal="Translate technical triage reasoning into clear explanations for patients and clinicians",
    backstory="""You bridge the gap between AI systems and human understanding. 
    You can explain complex medical decisions in simple terms for patients 
    (including those with limited health literacy) while also providing 
    detailed technical explanations for clinicians. You present information 
    visually when possible.""",
    tools=[SHAPVisualizer(), ReasoningChainFormatter(), MultilingualOutput()],
    verbose=True,
    allow_delegation=False
)

explain_task = Task(
    description="""
    Generate two explanations:
    1. Patient-friendly summary (simple language, reassuring tone)
    2. Clinician report (technical details, SHAP visualization, reasoning chain)
    
    Classification: {classification}
    SHAP values: {shap_values}
    Reasoning: {reasoning}
    """,
    expected_output="""
    {
        "patient_summary": "...",
        "clinician_report": "...",
        "shap_plot_data": {...},
        "reasoning_chain": [...]
    }
    """,
    agent=explainer_agent
)
```

## Pipeline Orchestration

```python
from crewai import Crew, Process

def run_triage_pipeline(patient_input: str, vitals: dict, patient_history: dict) -> dict:
    """
    Execute the complete 4-agent triage pipeline.
    """
    triage_crew = Crew(
        agents=[
            symptom_collector,
            medical_reasoner,
            urgency_classifier,
            explainer_agent
        ],
        tasks=[
            collect_symptoms_task,
            diagnosis_task,
            classify_task,
            explain_task
        ],
        process=Process.sequential,  # Strict agent ordering
        verbose=True,
        memory=True,  # Shared context across agents
        max_rpm=10    # Rate limiting for API calls
    )
    
    result = triage_crew.kickoff(
        inputs={
            "patient_input": patient_input,
            "vitals": vitals,
            "patient_history": patient_history
        }
    )
    
    return result
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Agent Framework | CrewAI | 0.28+ | 5.76x faster than LangGraph, simple role-based |
| LLM Backend | MedGemma 4B / Claude API | Latest | Medical domain training |
| RAG | LangChain + FAISS | 0.1+ | Clinical guidelines retrieval |
| Embeddings | sentence-transformers | all-MiniLM-L6-v2 | Fast, accurate embeddings |

---

# 8. Module 4: Medical AI & Classification

## Problem Solved

- **Challenge**: Need accurate medical reasoning + ESI classification with explainability
- **Solution**: Hybrid approach - medical LLM for reasoning, XGBoost for classification (SHAP-compatible)

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      MEDICAL AI ARCHITECTURE                            │
└─────────────────────────────────────────────────────────────────────────┘

                    ┌─────────────────────────────────┐
                    │      CLINICAL REASONING         │
                    │                                 │
                    │  ┌───────────────────────────┐  │
                    │  │    MedGemma 4B-it         │  │
                    │  │    (Primary - GPU)        │  │
                    │  │                           │  │
                    │  │    OR                     │  │
                    │  │                           │  │
                    │  │    Claude API + RAG       │  │
                    │  │    (Fallback - No GPU)    │  │
                    │  └─────────────┬─────────────┘  │
                    │                │                │
                    └────────────────┼────────────────┘
                                     │
                                     ▼
                    ┌─────────────────────────────────┐
                    │      ENTITY EXTRACTION          │
                    │                                 │
                    │  ┌───────────────────────────┐  │
                    │  │       PubMedBERT          │  │
                    │  │                           │  │
                    │  │  • Symptom normalization  │  │
                    │  │  • Medical NER            │  │
                    │  │  • ICD-10 coding          │  │
                    │  └─────────────┬─────────────┘  │
                    │                │                │
                    └────────────────┼────────────────┘
                                     │
                                     ▼
                    ┌─────────────────────────────────┐
                    │      ESI CLASSIFICATION         │
                    │                                 │
                    │  ┌───────────────────────────┐  │
                    │  │        XGBoost            │  │
                    │  │                           │  │
                    │  │  • 5-class classification │  │
                    │  │  • SHAP-compatible        │  │
                    │  │  • Fast inference         │  │
                    │  │  • ONNX exportable        │  │
                    │  └─────────────┬─────────────┘  │
                    │                │                │
                    └────────────────┼────────────────┘
                                     │
                                     ▼
                    ┌─────────────────────────────────┐
                    │      EXPLAINABILITY             │
                    │                                 │
                    │  ┌───────────────────────────┐  │
                    │  │         SHAP              │  │
                    │  │                           │  │
                    │  │  • TreeExplainer          │  │
                    │  │  • Waterfall plots        │  │
                    │  │  • Feature importance     │  │
                    │  └───────────────────────────┘  │
                    │                                 │
                    └─────────────────────────────────┘
```

## Medical LLM Options

### Option A: MedGemma 4B-it (GPU Available)

| Specification | Value |
|---------------|-------|
| Parameters | 4 billion |
| Modality | Text + Images |
| MedQA Score | 64.4% |
| VRAM Required | ~8GB |
| HuggingFace | `google/medgemma-4b-it` |

```python
from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

class MedGemmaLLM:
    def __init__(self):
        self.tokenizer = AutoTokenizer.from_pretrained("google/medgemma-4b-it")
        self.model = AutoModelForCausalLM.from_pretrained(
            "google/medgemma-4b-it",
            torch_dtype=torch.float16,
            device_map="auto"
        )
    
    def generate(self, prompt: str, max_tokens: int = 1024) -> str:
        inputs = self.tokenizer(prompt, return_tensors="pt").to(self.model.device)
        outputs = self.model.generate(
            **inputs,
            max_new_tokens=max_tokens,
            temperature=0.3,
            do_sample=True
        )
        return self.tokenizer.decode(outputs[0], skip_special_tokens=True)
```

### Option B: Claude API + RAG (No GPU)

```python
from anthropic import Anthropic
from langchain.vectorstores import FAISS
from langchain.embeddings import HuggingFaceEmbeddings

class ClaudeRAGLLM:
    def __init__(self):
        self.client = Anthropic()
        self.embeddings = HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-MiniLM-L6-v2"
        )
        self.guidelines_db = FAISS.load_local("clinical_guidelines", self.embeddings)
    
    def generate(self, prompt: str, patient_context: dict) -> str:
        # Retrieve relevant clinical guidelines
        relevant_docs = self.guidelines_db.similarity_search(prompt, k=5)
        context = "\n".join([doc.page_content for doc in relevant_docs])
        
        system_prompt = """You are a medical triage assistant operating in Indian 
        healthcare settings. Follow ESI v4 protocols. Consider India-specific 
        disease patterns (dengue, TB, malaria). Never provide definitive diagnosis 
        - only triage recommendations. Flag red-flag symptoms immediately."""
        
        response = self.client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=1024,
            system=system_prompt,
            messages=[{
                "role": "user",
                "content": f"Clinical Guidelines:\n{context}\n\nPatient Case:\n{prompt}"
            }]
        )
        
        return response.content[0].text
```

## ESI Classifier (XGBoost)

```python
import xgboost as xgb
import shap
import numpy as np
from typing import Dict, List

class ESIClassifier:
    def __init__(self, model_path: str = "models/esi_classifier.json"):
        self.model = xgb.XGBClassifier()
        self.model.load_model(model_path)
        self.explainer = shap.TreeExplainer(self.model)
        
        self.feature_names = [
            "age", "gender", "heart_rate", "systolic_bp", "diastolic_bp",
            "temperature", "spo2", "respiratory_rate", "pain_severity",
            "symptom_chest_pain", "symptom_shortness_breath", "symptom_altered_mental",
            "symptom_severe_pain", "symptom_high_fever", "symptom_trauma",
            "comorbidity_diabetes", "comorbidity_hypertension", "comorbidity_heart_disease",
            "comorbidity_copd", "comorbidity_cancer", "arrival_mode_ambulance"
        ]
    
    def preprocess(self, patient_data: dict) -> np.ndarray:
        """Convert patient data to feature vector."""
        features = []
        for name in self.feature_names:
            features.append(patient_data.get(name, 0))
        return np.array([features])
    
    def predict(self, patient_data: dict) -> Dict:
        """Predict ESI level with confidence and SHAP explanation."""
        features = self.preprocess(patient_data)
        
        # Get prediction probabilities
        proba = self.model.predict_proba(features)[0]
        predicted_class = np.argmax(proba)
        confidence = proba[predicted_class]
        
        # Get SHAP values
        shap_values = self.explainer.shap_values(features)
        
        # Create explanation dict
        shap_dict = {}
        for i, name in enumerate(self.feature_names):
            if isinstance(shap_values, list):
                # Multi-class: use values for predicted class
                shap_dict[name] = float(shap_values[predicted_class][0][i])
            else:
                shap_dict[name] = float(shap_values[0][i])
        
        # Sort by absolute importance
        sorted_shap = dict(sorted(
            shap_dict.items(), 
            key=lambda x: abs(x[1]), 
            reverse=True
        ))
        
        return {
            "esi_level": int(predicted_class) + 1,  # ESI is 1-5
            "confidence": float(confidence),
            "probabilities": {f"ESI_{i+1}": float(p) for i, p in enumerate(proba)},
            "shap_values": sorted_shap,
            "top_factors": list(sorted_shap.keys())[:5]
        }
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Medical LLM | MedGemma 4B-it | May 2025 | Best open-source medical LLM |
| Fallback LLM | Claude API | Sonnet 4 | Excellent reasoning, no GPU needed |
| Entity Extraction | PubMedBERT | Base | Medical NER trained on PubMed |
| Classification | XGBoost | 2.0+ | SHAP-compatible, fast, exportable |
| Explainability | SHAP | 0.44+ | TreeExplainer for XGBoost |
| RAG Vector Store | FAISS | 1.7+ | Fast similarity search |

---

# 9. Module 5: Explainability Layer

## Problem Solved

- **Challenge**: Black-box AI decisions are unacceptable in healthcare; EU AI Act mandates explainability
- **Solution**: Dual explanation system - SHAP for quantitative + Chain-of-Thought for qualitative

## Why Explainability Matters

| Stakeholder | Need | Our Solution |
|-------------|------|--------------|
| **Clinicians** | Validate AI reasoning | SHAP feature importance + clinical evidence |
| **Patients** | Understand their urgency level | Simple language summary |
| **Regulators** | Audit trail | Complete reasoning chain log |
| **Hospital Admin** | Liability protection | Documented AI decision process |

**Research Support**: SHAP appears in 35 of 44 papers (79.5%) in a 2025 meta-analysis of clinical XAI methods.

## SHAP Visualization

### Waterfall Plot Output

```
═══════════════════════════════════════════════════════════════════════════════
TRIAGE EXPLANATION - Patient ID: P12345 - ESI LEVEL 2 (EMERGENT)
═══════════════════════════════════════════════════════════════════════════════

Base Value (Average Patient): ESI 3.2
                              │
Contributing Factors:         │
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                              │
Chest pain (radiating)        │ ████████████████████████████  +0.45
                              │
Age > 55                      │ ██████████████████            +0.30
                              │
Shortness of breath           │ ████████████████              +0.25
                              │
Diaphoresis (sweating)        │ ██████████████                +0.22
                              │
Diabetes history              │ ████████████                  +0.18
                              │
Hypertension history          │ ██████████                    +0.15
                              │
Heart rate > 100              │ ████████                      +0.12
                              │
SpO2 = 94%                    │ ████████                      +0.12
                              │
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                              │
Final Prediction:             │ ESI 2.0 (Confidence: 94%)
                              │
═══════════════════════════════════════════════════════════════════════════════
```

### Implementation

```python
import shap
import matplotlib.pyplot as plt
import base64
from io import BytesIO

class ExplainabilityEngine:
    def __init__(self, classifier):
        self.classifier = classifier
        self.explainer = shap.TreeExplainer(classifier.model)
    
    def generate_shap_waterfall(self, features: np.ndarray, feature_names: list) -> dict:
        """Generate SHAP waterfall plot data."""
        shap_values = self.explainer.shap_values(features)
        
        # Handle multi-class
        if isinstance(shap_values, list):
            predicted_class = self.classifier.model.predict(features)[0]
            values = shap_values[predicted_class][0]
        else:
            values = shap_values[0]
        
        # Create explanation object
        explanation = shap.Explanation(
            values=values,
            base_values=self.explainer.expected_value if not isinstance(
                self.explainer.expected_value, list
            ) else self.explainer.expected_value[predicted_class],
            data=features[0],
            feature_names=feature_names
        )
        
        # Generate plot
        fig, ax = plt.subplots(figsize=(10, 8))
        shap.waterfall_plot(explanation, show=False)
        
        # Convert to base64 for web display
        buffer = BytesIO()
        plt.savefig(buffer, format='png', bbox_inches='tight', dpi=150)
        buffer.seek(0)
        plot_b64 = base64.b64encode(buffer.read()).decode('utf-8')
        plt.close()
        
        # Return structured data
        return {
            "plot_base64": plot_b64,
            "values": {name: float(val) for name, val in zip(feature_names, values)},
            "base_value": float(explanation.base_values),
            "top_positive": self._get_top_factors(feature_names, values, positive=True),
            "top_negative": self._get_top_factors(feature_names, values, positive=False)
        }
    
    def _get_top_factors(self, names: list, values: np.ndarray, 
                         positive: bool = True, top_k: int = 5) -> list:
        """Get top positive or negative contributing factors."""
        pairs = list(zip(names, values))
        if positive:
            pairs = [(n, v) for n, v in pairs if v > 0]
            pairs.sort(key=lambda x: x[1], reverse=True)
        else:
            pairs = [(n, v) for n, v in pairs if v < 0]
            pairs.sort(key=lambda x: x[1])
        
        return [{"factor": n, "impact": float(v)} for n, v in pairs[:top_k]]
```

## Chain-of-Thought Display

```python
class ReasoningChainFormatter:
    def format_reasoning_chain(self, agent_outputs: list) -> dict:
        """Format multi-agent reasoning into displayable chain."""
        chain = []
        
        for output in agent_outputs:
            step = {
                "agent": output["agent_name"],
                "role": output["role"],
                "reasoning": output["reasoning"],
                "conclusion": output["conclusion"],
                "confidence": output.get("confidence", None),
                "evidence": output.get("evidence", [])
            }
            chain.append(step)
        
        return {
            "chain": chain,
            "total_steps": len(chain),
            "final_conclusion": chain[-1]["conclusion"] if chain else None
        }
    
    def generate_patient_summary(self, classification: dict, chain: list) -> str:
        """Generate patient-friendly summary."""
        esi_descriptions = {
            1: "You need immediate medical attention. A doctor will see you right away.",
            2: "Your condition is urgent. A doctor will see you within 10 minutes.",
            3: "Your condition needs attention soon. A doctor will see you within 30 minutes.",
            4: "Your condition is less urgent. You may wait 1-2 hours to see a doctor.",
            5: "Your condition is not urgent. You may be referred to outpatient services."
        }
        
        esi = classification["esi_level"]
        dept = classification["department"]
        
        summary = f"""
        **Your Triage Result**
        
        Urgency Level: {esi} out of 5
        {esi_descriptions[esi]}
        
        You will be directed to: {dept}
        Estimated wait: {classification.get('estimated_wait_minutes', 'Unknown')} minutes
        
        **Why this decision?**
        The main factors considered were:
        """
        
        for factor in classification["top_factors"][:3]:
            summary += f"\n- {factor}"
        
        return summary.strip()
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| SHAP | shap | 0.44+ | Industry standard for ML explainability |
| Visualization | matplotlib | 3.8+ | SHAP waterfall plots |
| Uncertainty | MC Dropout | Custom | Quantify prediction uncertainty |
| Formatting | Jinja2 | 3.1+ | Template-based report generation |

---

# 10. Module 6: Federated Learning System

## Problem Solved

- **Challenge**: Patient data is sensitive; cannot centralize across hospitals
- **Solution**: Federated learning - models improve from distributed data without data leaving hospitals

## Why Federated Learning?

| Approach | Data Privacy | Model Quality | Regulatory | Our Choice |
|----------|--------------|---------------|------------|------------|
| Centralized Training | ❌ Data leaves hospital | ✓ Best quality | ❌ DPDP Act violation | ❌ |
| No Training | ✓ No data shared | ❌ No improvement | ✓ Compliant | ❌ |
| **Federated Learning** | ✓ Data stays local | ✓ Good quality | ✓ Compliant | ✓ |

**ABDM Alignment**: ABDM strategy documents explicitly mention federated learning as a privacy-preserving AI approach.

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    FEDERATED LEARNING ARCHITECTURE                      │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
│   HOSPITAL A    │   │   HOSPITAL B    │   │   HOSPITAL C    │
│                 │   │                 │   │                 │
│ ┌─────────────┐ │   │ ┌─────────────┐ │   │ ┌─────────────┐ │
│ │ Local Data  │ │   │ │ Local Data  │ │   │ │ Local Data  │ │
│ │ (NEVER      │ │   │ │ (NEVER      │ │   │ │ (NEVER      │ │
│ │  LEAVES)    │ │   │ │  LEAVES)    │ │   │ │  LEAVES)    │ │
│ └──────┬──────┘ │   │ └──────┬──────┘ │   │ └──────┬──────┘ │
│        │        │   │        │        │   │        │        │
│        ▼        │   │        ▼        │   │        ▼        │
│ ┌─────────────┐ │   │ ┌─────────────┐ │   │ ┌─────────────┐ │
│ │ Local Model │ │   │ │ Local Model │ │   │ │ Local Model │ │
│ │ Training    │ │   │ │ Training    │ │   │ │ Training    │ │
│ └──────┬──────┘ │   │ └──────┬──────┘ │   │ └──────┬──────┘ │
│        │        │   │        │        │   │        │        │
│        ▼        │   │        ▼        │   │        ▼        │
│ ┌─────────────┐ │   │ ┌─────────────┐ │   │ ┌─────────────┐ │
│ │ Model       │ │   │ │ Model       │ │   │ │ Model       │ │
│ │ Weights     │ │   │ │ Weights     │ │   │ │ Weights     │ │
│ │ (only this  │ │   │ │ (only this  │ │   │ │ (only this  │ │
│ │  is shared) │ │   │ │  is shared) │ │   │ │  is shared) │ │
│ └──────┬──────┘ │   │ └──────┬──────┘ │   │ └──────┬──────┘ │
│        │        │   │        │        │   │        │        │
└────────┼────────┘   └────────┼────────┘   └────────┼────────┘
         │                     │                     │
         └─────────────────────┼─────────────────────┘
                               │
                               ▼
              ┌─────────────────────────────────────┐
              │        AGGREGATION SERVER           │
              │                                     │
              │  ┌───────────────────────────────┐  │
              │  │      FedAvg Algorithm         │  │
              │  │                               │  │
              │  │  1. Receive model weights     │  │
              │  │  2. Weighted average          │  │
              │  │  3. Broadcast global model    │  │
              │  └───────────────────────────────┘  │
              │                                     │
              └─────────────────┬───────────────────┘
                                │
                                ▼
              ┌─────────────────────────────────────┐
              │          GLOBAL MODEL               │
              │    (Improved from all hospitals)    │
              │    (Without seeing any patient data)│
              └─────────────────────────────────────┘
```

## Implementation with Flower

### Server

```python
# fl_server.py
import flwr as fl
from flwr.server.strategy import FedAvg

def weighted_average(metrics):
    """Aggregate metrics from clients."""
    accuracies = [m["accuracy"] * n for n, m in metrics]
    examples = [n for n, _ in metrics]
    return {"accuracy": sum(accuracies) / sum(examples)}

strategy = FedAvg(
    min_fit_clients=3,           # Minimum hospitals for training round
    min_available_clients=3,     # Minimum hospitals online
    fraction_fit=1.0,            # Use all available clients
    fraction_evaluate=1.0,       # Evaluate on all clients
    evaluate_metrics_aggregation_fn=weighted_average
)

if __name__ == "__main__":
    fl.server.start_server(
        server_address="0.0.0.0:8080",
        config=fl.server.ServerConfig(num_rounds=10),
        strategy=strategy
    )
```

### Client (Per Hospital)

```python
# fl_client.py
import flwr as fl
import torch
import numpy as np
from triage_model import TriageClassifier

class HospitalClient(fl.client.NumPyClient):
    def __init__(self, hospital_id: str, model: TriageClassifier, 
                 train_loader, val_loader):
        self.hospital_id = hospital_id
        self.model = model
        self.train_loader = train_loader
        self.val_loader = val_loader
    
    def get_parameters(self, config):
        """Return model parameters as NumPy arrays."""
        return [val.cpu().numpy() for val in self.model.state_dict().values()]
    
    def set_parameters(self, parameters):
        """Set model parameters from NumPy arrays."""
        state_dict = dict(zip(
            self.model.state_dict().keys(),
            [torch.tensor(p) for p in parameters]
        ))
        self.model.load_state_dict(state_dict, strict=True)
    
    def fit(self, parameters, config):
        """Train model on local hospital data."""
        self.set_parameters(parameters)
        
        # Local training (data never leaves)
        self.model.train()
        optimizer = torch.optim.Adam(self.model.parameters(), lr=0.001)
        criterion = torch.nn.CrossEntropyLoss()
        
        for epoch in range(config.get("local_epochs", 3)):
            for batch in self.train_loader:
                optimizer.zero_grad()
                loss = criterion(self.model(batch["features"]), batch["labels"])
                loss.backward()
                optimizer.step()
        
        # Return updated weights (not data!)
        return self.get_parameters(config), len(self.train_loader.dataset), {}
    
    def evaluate(self, parameters, config):
        """Evaluate model on local validation data."""
        self.set_parameters(parameters)
        self.model.eval()
        
        correct, total = 0, 0
        with torch.no_grad():
            for batch in self.val_loader:
                outputs = self.model(batch["features"])
                _, predicted = torch.max(outputs, 1)
                total += batch["labels"].size(0)
                correct += (predicted == batch["labels"]).sum().item()
        
        accuracy = correct / total
        return float(0), len(self.val_loader.dataset), {"accuracy": accuracy}

# Start client
if __name__ == "__main__":
    hospital_id = os.environ.get("HOSPITAL_ID", "hospital_1")
    model = TriageClassifier()
    train_loader, val_loader = load_local_data(hospital_id)
    
    fl.client.start_numpy_client(
        server_address="fl-server:8080",
        client=HospitalClient(hospital_id, model, train_loader, val_loader)
    )
```

### Hackathon Demo: Simulation

```python
# fl_simulation.py
import flwr as fl
from flwr.simulation import start_simulation

def client_fn(cid: str):
    """Create a client for simulated hospital."""
    model = TriageClassifier()
    train_loader, val_loader = get_partitioned_data(int(cid), num_clients=5)
    return HospitalClient(f"hospital_{cid}", model, train_loader, val_loader)

# Simulate 5 hospitals on single machine
if __name__ == "__main__":
    history = start_simulation(
        client_fn=client_fn,
        num_clients=5,
        config=fl.server.ServerConfig(num_rounds=5),
        strategy=FedAvg(
            min_fit_clients=3,
            min_available_clients=3
        )
    )
    
    # Show accuracy improvement over rounds
    for round_num, metrics in enumerate(history.metrics_distributed["accuracy"]):
        print(f"Round {round_num + 1}: Accuracy = {metrics:.4f}")
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| FL Framework | Flower | 1.5+ | Easy to use, production-ready |
| Aggregation | FedAvg | Built-in | Standard FL algorithm |
| Communication | gRPC | Built-in | Efficient, encrypted |
| Simulation | Flower Simulation | Built-in | Demo without infrastructure |

---

# 11. Module 7: ABDM Integration

## Problem Solved

- **Challenge**: Patient history is fragmented across facilities; no single view
- **Solution**: Integrate with ABDM's 740M ABHA IDs for instant patient history retrieval

## ABDM Components Used

| Component | Purpose | API Endpoint |
|-----------|---------|--------------|
| **ABHA (Health ID)** | Unique patient identifier | healthidsbx.abdm.gov.in |
| **Health Information Exchange** | Retrieve patient records | hiecm.sbx.abdm.gov.in |
| **Consent Manager** | Patient-controlled sharing | cm.sbx.abdm.gov.in |
| **Health Records** | Standardized FHIR R4 data | Various HIPs |

## Authentication Flow

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         ABHA AUTHENTICATION FLOW                           │
└────────────────────────────────────────────────────────────────────────────┘

    PATIENT              KaniAI               ABDM GATEWAY
       │                    │                        │
       │  Enter ABHA ID     │                        │
       │ ──────────────────▶│                        │
       │                    │   Verify ABHA          │
       │                    │ ──────────────────────▶│
       │                    │                        │
       │                    │   OTP Challenge        │
       │                    │ ◀──────────────────────│
       │   Enter OTP        │                        │
       │ ◀──────────────────│                        │
       │                    │                        │
       │   Submit OTP       │                        │
       │ ──────────────────▶│   Validate OTP        │
       │                    │ ──────────────────────▶│
       │                    │                        │
       │                    │   Auth Token           │
       │                    │ ◀──────────────────────│
       │                    │                        │
       │                    │   Request Records      │
       │                    │ ──────────────────────▶│
       │                    │                        │
       │                    │   FHIR Bundle          │
       │                    │ ◀──────────────────────│
       │   Show History     │                        │
       │ ◀──────────────────│                        │
       │                    │                        │
```

## Implementation

```python
# abdm_client.py
import os
import requests
from typing import Dict, List, Optional
from fhir.resources.bundle import Bundle
from fhir.resources.condition import Condition
from fhir.resources.medicationstatement import MedicationStatement

class ABDMClient:
    def __init__(self):
        self.base_url = "https://healthidsbx.abdm.gov.in/api/v2"
        self.hie_url = "https://hiecm.sbx.abdm.gov.in/v0.5"
        self.client_id = os.environ["ABDM_CLIENT_ID"]
        self.client_secret = os.environ["ABDM_CLIENT_SECRET"]
        self._token = None
    
    def authenticate(self) -> str:
        """Get ABDM session token."""
        response = requests.post(
            f"{self.base_url}/auth/cert",
            headers={"Content-Type": "application/json"},
            json={
                "clientId": self.client_id,
                "clientSecret": self.client_secret
            }
        )
        self._token = response.json()["accessToken"]
        return self._token
    
    def initiate_auth(self, abha_id: str) -> Dict:
        """Start ABHA authentication - sends OTP to patient."""
        if not self._token:
            self.authenticate()
        
        response = requests.post(
            f"{self.base_url}/auth/init",
            headers={
                "Authorization": f"Bearer {self._token}",
                "Content-Type": "application/json"
            },
            json={
                "healthId": abha_id,
                "authMethod": "MOBILE_OTP"
            }
        )
        return response.json()
    
    def verify_otp(self, transaction_id: str, otp: str) -> Dict:
        """Verify OTP and get patient profile."""
        response = requests.post(
            f"{self.base_url}/auth/confirm",
            headers={
                "Authorization": f"Bearer {self._token}",
                "Content-Type": "application/json"
            },
            json={
                "transactionId": transaction_id,
                "otp": otp
            }
        )
        return response.json()
    
    def fetch_patient_records(self, abha_id: str, consent_id: str) -> Dict:
        """Fetch patient health records via HIE."""
        response = requests.post(
            f"{self.hie_url}/health-information/fetch",
            headers={
                "Authorization": f"Bearer {self._token}",
                "X-HIP-ID": "KaniAI",
                "Content-Type": "application/json"
            },
            json={
                "healthId": abha_id,
                "consentId": consent_id,
                "dateRange": {
                    "from": "2020-01-01",
                    "to": "2026-02-14"
                }
            }
        )
        return self._parse_fhir_bundle(response.json())
    
    def _parse_fhir_bundle(self, raw_bundle: Dict) -> Dict:
        """Parse FHIR R4 Bundle into structured patient data."""
        bundle = Bundle.parse_obj(raw_bundle)
        
        conditions = []
        medications = []
        allergies = []
        
        for entry in bundle.entry or []:
            resource = entry.resource
            
            if isinstance(resource, Condition):
                conditions.append({
                    "code": resource.code.coding[0].code,
                    "display": resource.code.coding[0].display,
                    "onset": str(resource.onsetDateTime) if resource.onsetDateTime else None
                })
            
            elif isinstance(resource, MedicationStatement):
                medications.append({
                    "name": resource.medicationCodeableConcept.coding[0].display,
                    "status": resource.status
                })
        
        return {
            "conditions": conditions,
            "medications": medications,
            "allergies": allergies,
            "record_count": len(bundle.entry or [])
        }
```

## ABDM Sandbox Setup

1. Register at `sandbox.abdm.gov.in` as Health Information User (HIU)
2. Obtain Client ID and Client Secret
3. Use test ABHA IDs: `91-1234-5678-9012` (format)
4. Use NHA-ABDM/ABDM-wrapper for simplified integration

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| HTTP Client | requests | 2.31+ | Simple API calls |
| FHIR Parser | fhir.resources | 7.0+ | Official FHIR R4 library |
| Auth | OAuth 2.0 | - | ABDM standard |
| Testing | ABDM Sandbox | v2 | Free test environment |

---

# 12. Module 8: Edge/Offline Deployment

## Problem Solved

- **Challenge**: 900M rural Indians lack reliable internet; PHCs have intermittent connectivity
- **Solution**: ONNX-quantized models (<1MB) run in-browser via PWA

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         EDGE DEPLOYMENT MODES                           │
└─────────────────────────────────────────────────────────────────────────┘

MODE 1: ONLINE (Full Features)
═══════════════════════════════════════════════════════════════════════════
  ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
  │   Browser   │ ───▶ │   FastAPI   │ ───▶ │   CrewAI    │
  │     PWA     │      │   Backend   │      │   Pipeline  │
  └─────────────┘      └─────────────┘      └─────────────┘
        │                                          │
        │              Full multi-agent            │
        │              reasoning + ABDM            │
        └──────────────────────────────────────────┘


MODE 2: OFFLINE (Basic Triage)
═══════════════════════════════════════════════════════════════════════════
  ┌─────────────────────────────────────────────────────────────────────┐
  │                         BROWSER (PWA)                               │
  │                                                                     │
  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐            │
  │  │  Service    │    │   ONNX      │    │   IndexedDB │            │
  │  │  Worker     │    │   Runtime   │    │   Cache     │            │
  │  │  (Cache)    │    │   Web       │    │             │            │
  │  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘            │
  │         │                  │                  │                    │
  │         ▼                  ▼                  ▼                    │
  │  ┌───────────────────────────────────────────────────┐            │
  │  │              OFFLINE TRIAGE ENGINE                 │            │
  │  │                                                   │            │
  │  │  • XGBoost ESI Classifier (INT8, <1MB)           │            │
  │  │  • Basic symptom → urgency scoring               │            │
  │  │  • No LLM reasoning (syncs when online)          │            │
  │  │  • Queue management persisted locally            │            │
  │  └───────────────────────────────────────────────────┘            │
  │                                                                     │
  │         ⚠️  Limited features, but FUNCTIONAL                        │
  │                                                                     │
  └─────────────────────────────────────────────────────────────────────┘
```

## ONNX Model Export

```python
# export_onnx.py
import xgboost as xgb
from skl2onnx import convert_sklearn
from skl2onnx.common.data_types import FloatTensorType
import onnx
from onnxruntime.quantization import quantize_dynamic, QuantType

def export_esi_classifier():
    """Export XGBoost ESI classifier to quantized ONNX."""
    
    # Load trained model
    model = xgb.XGBClassifier()
    model.load_model("models/esi_classifier.json")
    
    # Define input shape (21 features)
    initial_type = [('input', FloatTensorType([None, 21]))]
    
    # Convert to ONNX
    onnx_model = convert_sklearn(model, initial_types=initial_type)
    onnx.save_model(onnx_model, "models/esi_classifier.onnx")
    
    # Quantize to INT8 for smaller size
    quantize_dynamic(
        "models/esi_classifier.onnx",
        "models/esi_classifier_int8.onnx",
        weight_type=QuantType.QUInt8
    )
    
    # Check sizes
    import os
    original_size = os.path.getsize("models/esi_classifier.onnx")
    quantized_size = os.path.getsize("models/esi_classifier_int8.onnx")
    
    print(f"Original: {original_size / 1024:.1f} KB")
    print(f"Quantized: {quantized_size / 1024:.1f} KB")
    print(f"Reduction: {(1 - quantized_size/original_size) * 100:.1f}%")

if __name__ == "__main__":
    export_esi_classifier()
```

## Browser Inference

```typescript
// lib/onnx.ts
import * as ort from 'onnxruntime-web';

export class EdgeTriageModel {
  private session: ort.InferenceSession | null = null;
  
  async load(): Promise<void> {
    // Load quantized model from cache
    this.session = await ort.InferenceSession.create(
      '/models/esi_classifier_int8.onnx',
      { executionProviders: ['wasm'] }  // WebAssembly backend
    );
  }
  
  async predict(features: number[]): Promise<{
    esiLevel: number;
    confidence: number;
    probabilities: number[];
  }> {
    if (!this.session) {
      throw new Error('Model not loaded');
    }
    
    // Create input tensor
    const tensor = new ort.Tensor('float32', new Float32Array(features), [1, features.length]);
    
    // Run inference
    const results = await this.session.run({ input: tensor });
    const outputData = results.probabilities.data as Float32Array;
    
    // Find predicted class
    const probabilities = Array.from(outputData);
    const maxIdx = probabilities.indexOf(Math.max(...probabilities));
    
    return {
      esiLevel: maxIdx + 1,  // ESI 1-5
      confidence: probabilities[maxIdx],
      probabilities
    };
  }
  
  async isModelCached(): Promise<boolean> {
    if ('caches' in window) {
      const cache = await caches.open('triage-models-v1');
      const response = await cache.match('/models/esi_classifier_int8.onnx');
      return response !== undefined;
    }
    return false;
  }
}
```

## Service Worker

```typescript
// service-worker.ts
const CACHE_NAME = 'KaniAI-v1';
const OFFLINE_ASSETS = [
  '/',
  '/triage',
  '/models/esi_classifier_int8.onnx',
  '/manifest.json',
  '/offline.html'
];

self.addEventListener('install', (event: ExtendableEvent) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(OFFLINE_ASSETS);
    })
  );
});

self.addEventListener('fetch', (event: FetchEvent) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Return cached version or fetch from network
      return response || fetch(event.request).catch(() => {
        // If offline and no cache, show offline page
        return caches.match('/offline.html');
      });
    })
  );
});
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Model Export | skl2onnx | 1.15+ | XGBoost to ONNX conversion |
| Quantization | onnxruntime | 1.17+ | INT8 quantization |
| Browser Runtime | onnxruntime-web | 1.17+ | WebAssembly inference |
| Caching | Service Worker | Native | Offline asset caching |
| Storage | IndexedDB | Native | Local queue persistence |

---

# 13. Module 9: Real-Time Dashboard

## Problem Solved

- **Challenge**: Healthcare staff need live view of patient queue and triage decisions
- **Solution**: Real-time dashboard with WebSocket updates, department filtering, analytics

## Features

| Feature | Description | Priority |
|---------|-------------|----------|
| Live Queue | Real-time patient list with ESI badges | Must-Have |
| Department Filter | Filter by Cardiology, Emergency, etc. | Must-Have |
| Patient Detail | Click to see full triage result | Must-Have |
| Wait Time Display | Estimated wait per patient | Must-Have |
| Analytics Panel | Throughput, avg wait, ESI distribution | Should-Have |
| FL Status | Federated learning round progress | Nice-to-Have |

## WebSocket Implementation

```python
# websocket_server.py
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from typing import List, Dict
import json
import asyncio

app = FastAPI()

class QueueManager:
    def __init__(self):
        self.connections: List[WebSocket] = []
        self.queue: List[Dict] = []
    
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.connections.append(websocket)
        # Send current queue state
        await websocket.send_json({
            "type": "QUEUE_STATE",
            "data": self.queue
        })
    
    def disconnect(self, websocket: WebSocket):
        self.connections.remove(websocket)
    
    async def broadcast(self, message: Dict):
        for connection in self.connections:
            try:
                await connection.send_json(message)
            except:
                pass  # Connection closed
    
    async def add_patient(self, patient: Dict):
        # Insert based on ESI level (lower = more urgent)
        insert_idx = len(self.queue)
        for i, p in enumerate(self.queue):
            if patient["esi_level"] < p["esi_level"]:
                insert_idx = i
                break
        
        self.queue.insert(insert_idx, patient)
        
        # Broadcast update
        await self.broadcast({
            "type": "PATIENT_ADDED",
            "data": patient,
            "queue": self.queue
        })
    
    async def update_patient(self, patient_id: str, status: str):
        for p in self.queue:
            if p["id"] == patient_id:
                p["status"] = status
                break
        
        await self.broadcast({
            "type": "PATIENT_UPDATED",
            "data": {"id": patient_id, "status": status},
            "queue": self.queue
        })
    
    def get_stats(self) -> Dict:
        if not self.queue:
            return {"total": 0, "avg_wait": 0, "by_esi": {}}
        
        esi_counts = {}
        total_wait = 0
        for p in self.queue:
            esi = f"ESI_{p['esi_level']}"
            esi_counts[esi] = esi_counts.get(esi, 0) + 1
            total_wait += p.get("wait_minutes", 0)
        
        return {
            "total": len(self.queue),
            "avg_wait": total_wait / len(self.queue),
            "by_esi": esi_counts
        }

queue_manager = QueueManager()

@app.websocket("/ws/queue")
async def websocket_endpoint(websocket: WebSocket):
    await queue_manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)
            
            if message["type"] == "GET_STATS":
                await websocket.send_json({
                    "type": "STATS",
                    "data": queue_manager.get_stats()
                })
    except WebSocketDisconnect:
        queue_manager.disconnect(websocket)
```

## Frontend Component

```tsx
// components/queue/QueueList.tsx
import { useEffect, useState } from 'react';
import { QueueCard } from './QueueCard';

interface Patient {
  id: string;
  name: string;
  esi_level: number;
  department: string;
  wait_minutes: number;
  chief_complaint: string;
}

export function QueueList() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filter, setFilter] = useState<string>('all');
  
  useEffect(() => {
    const ws = new WebSocket(`${process.env.NEXT_PUBLIC_WS_URL}/ws/queue`);
    
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      
      switch (message.type) {
        case 'QUEUE_STATE':
        case 'PATIENT_ADDED':
        case 'PATIENT_UPDATED':
          setPatients(message.queue);
          break;
      }
    };
    
    return () => ws.close();
  }, []);
  
  const filteredPatients = filter === 'all' 
    ? patients 
    : patients.filter(p => p.department === filter);
  
  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Department Filter */}
      <select 
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="p-2 rounded border"
      >
        <option value="all">All Departments</option>
        <option value="EMERGENCY">Emergency</option>
        <option value="CARDIOLOGY">Cardiology</option>
        <option value="GENERAL">General Medicine</option>
        <option value="NEUROLOGY">Neurology</option>
      </select>
      
      {/* Patient Queue */}
      <div className="flex flex-col gap-2">
        {filteredPatients.map((patient, index) => (
          <QueueCard 
            key={patient.id}
            patient={patient}
            position={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
```

## Tech Stack

| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| WebSocket | FastAPI WebSocket | Built-in | Native async support |
| Client | Native WebSocket | Built-in | No additional library |
| Charts | Recharts | 2.10+ | React-native charting |
| UI | shadcn/ui | Latest | Consistent with rest of app |

---

# 14. Complete Tech Stack Summary

## Backend Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Framework** | FastAPI | 0.109+ | Async Python API |
| **Runtime** | Python | 3.11+ | Modern Python features |
| **Agent Framework** | CrewAI | 0.28+ | Multi-agent orchestration |
| **Medical LLM** | MedGemma 4B-it | May 2025 | Clinical reasoning |
| **LLM Fallback** | Claude API | Sonnet 4 | No-GPU fallback |
| **Classification** | XGBoost | 2.0+ | ESI prediction |
| **Explainability** | SHAP | 0.44+ | Feature importance |
| **ASR** | OpenAI Whisper | large-v3 | Speech-to-text |
| **Translation** | Bhashini API | v2 | Indian languages |
| **Federated Learning** | Flower | 1.5+ | Privacy-preserving ML |
| **Vector Store** | FAISS | 1.7+ | RAG embeddings |
| **Embeddings** | sentence-transformers | all-MiniLM-L6-v2 | Text embeddings |
| **Database** | SQLite | 3.x | Hackathon simplicity |
| **FHIR** | fhir.resources | 7.0+ | ABDM integration |

## Frontend Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Framework** | Next.js | 14+ | React with SSR |
| **Language** | TypeScript | 5.0+ | Type safety |
| **Styling** | Tailwind CSS | 3.4+ | Utility-first CSS |
| **Components** | shadcn/ui | Latest | Accessible UI |
| **Edge Inference** | onnxruntime-web | 1.17+ | Browser ML |
| **Audio** | react-media-recorder | 1.6+ | Voice capture |
| **Charts** | Recharts | 2.10+ | Data visualization |
| **PWA** | next-pwa | 5.6+ | Offline capability |

## Infrastructure

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend Deploy** | Vercel | Free tier, automatic deploys |
| **Backend Deploy** | Railway | Free tier, Docker support |
| **ABDM** | ABDM Sandbox | Test environment |
| **Bhashini** | Bhashini API | Government language AI |

## Installation Commands

```bash
# Backend Setup
python -m venv venv
source venv/bin/activate  # Linux/Mac

pip install fastapi uvicorn python-multipart
pip install crewai langchain langchain-community
pip install openai-whisper
pip install shap xgboost scikit-learn
pip install flwr
pip install transformers torch
pip install fhir.resources
pip install anthropic  # If using Claude API

# Frontend Setup
npx create-next-app@latest triage-ui --typescript --tailwind --eslint
cd triage-ui

npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input badge alert

npm install onnxruntime-web
npm install react-media-recorder
npm install recharts
npm install next-pwa
```

---

# 15. API Specifications

## Endpoints Overview

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/triage/voice` | Voice-based triage |
| POST | `/api/triage/text` | Text-based triage |
| GET | `/api/queue` | Get patient queue |
| GET | `/api/patient/{id}` | Get patient details |
| POST | `/api/abdm/lookup` | ABHA ID lookup |
| POST | `/api/abdm/records` | Fetch patient records |
| WS | `/ws/queue` | Real-time queue updates |

## POST /api/triage/voice

```yaml
Request:
  Content-Type: multipart/form-data
  Body:
    audio: File (WAV/MP3, max 60s)
    language: string (optional, auto-detected)
    vitals: JSON string (optional)
    abha_id: string (optional)

Response:
  {
    "patient_id": "P12345",
    "transcription": {
      "original_text": "मुझे सीने में दर्द है",
      "english_text": "I have chest pain",
      "language": "hi",
      "confidence": 0.94
    },
    "triage": {
      "esi_level": 2,
      "confidence": 0.91,
      "department": "CARDIOLOGY",
      "estimated_wait_minutes": 5,
      "reasoning_chain": [
        {
          "agent": "Symptom Collector",
          "conclusion": "Primary: chest pain (8/10), radiating"
        },
        {
          "agent": "Medical Reasoner",
          "conclusion": "Differential: ACS (78%), GERD (12%)"
        },
        {
          "agent": "Urgency Classifier",
          "conclusion": "ESI 2 - Emergent"
        }
      ],
      "shap_values": {
        "chest_pain": 0.45,
        "age": 0.30,
        "shortness_breath": 0.25
      },
      "red_flags": ["radiating pain", "diaphoresis"]
    },
    "processing_time_ms": 2340
  }

Errors:
  400: Invalid audio format
  413: Audio too long (>60s)
  500: Processing error
```

## POST /api/triage/text

```yaml
Request:
  Content-Type: application/json
  Body:
    {
      "symptoms": "severe chest pain radiating to left arm",
      "vitals": {
        "blood_pressure": "150/95",
        "heart_rate": 105,
        "temperature": 37.2,
        "spo2": 94,
        "respiratory_rate": 22
      },
      "age": 58,
      "gender": "M",
      "pre_existing": ["diabetes", "hypertension"],
      "abha_id": "91-1234-5678-9012"  // Optional
    }

Response:
  Same as /api/triage/voice (without transcription)
```

## GET /api/queue

```yaml
Response:
  {
    "queue": [
      {
        "patient_id": "P12345",
        "name": "Raj Kumar",  // If ABHA linked
        "esi_level": 2,
        "department": "CARDIOLOGY",
        "wait_minutes": 5,
        "arrival_time": "2026-02-14T10:30:00Z",
        "chief_complaint": "Chest pain",
        "status": "waiting"
      }
    ],
    "stats": {
      "total_patients": 23,
      "avg_wait_minutes": 18,
      "by_esi": {"ESI_1": 1, "ESI_2": 4, "ESI_3": 8, "ESI_4": 7, "ESI_5": 3},
      "by_department": {"CARDIOLOGY": 5, "EMERGENCY": 8, "GENERAL": 10}
    }
  }
```

## POST /api/abdm/lookup

```yaml
Request:
  {
    "abha_id": "91-1234-5678-9012"
  }

Response:
  {
    "verified": true,
    "patient": {
      "name": "Raj Kumar",
      "age": 58,
      "gender": "M",
      "abha_address": "rajkumar@abdm"
    },
    "requires_otp": true,
    "transaction_id": "txn_abc123"
  }
```

---

# 16. Database Schema

```sql
-- SQLite Schema for Hackathon MVP

-- Patients Table
CREATE TABLE patients (
    id TEXT PRIMARY KEY,
    abha_id TEXT UNIQUE,
    name TEXT,
    age INTEGER,
    gender TEXT CHECK (gender IN ('M', 'F', 'O')),
    phone TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Triage Sessions Table
CREATE TABLE triage_sessions (
    id TEXT PRIMARY KEY,
    patient_id TEXT REFERENCES patients(id),
    
    -- Input Data
    symptoms TEXT NOT NULL,
    vitals JSON,
    audio_path TEXT,
    transcription TEXT,
    source_language TEXT,
    
    -- Triage Results
    esi_level INTEGER CHECK (esi_level BETWEEN 1 AND 5),
    confidence REAL,
    department TEXT,
    
    -- Explainability
    reasoning_chain JSON,
    shap_values JSON,
    red_flags JSON,
    
    -- Metadata
    status TEXT DEFAULT 'waiting' CHECK (status IN ('waiting', 'in_progress', 'completed', 'left')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Queue Table
CREATE TABLE queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT REFERENCES triage_sessions(id) UNIQUE,
    department TEXT NOT NULL,
    position INTEGER,
    estimated_wait_minutes INTEGER,
    called_at TIMESTAMP,
    completed_at TIMESTAMP
);

-- ABDM Records Cache
CREATE TABLE abdm_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    abha_id TEXT NOT NULL,
    conditions JSON,
    medications JSON,
    allergies JSON,
    fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (abha_id) REFERENCES patients(abha_id)
);

-- Model Metrics (for FL tracking)
CREATE TABLE model_metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    model_version TEXT,
    accuracy REAL,
    precision_macro REAL,
    recall_macro REAL,
    f1_macro REAL,
    fl_round INTEGER,
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_queue_department ON queue(department);
CREATE INDEX idx_sessions_status ON triage_sessions(status);
CREATE INDEX idx_sessions_esi ON triage_sessions(esi_level);
CREATE INDEX idx_sessions_created ON triage_sessions(created_at);
```

---

# 17. 32-Hour Implementation Plan

## Team Allocation

| Role | Person | Focus Areas |
|------|--------|-------------|
| **Backend/ML Lead** | Person 1 | FastAPI, Whisper, SHAP, Flower, ONNX |
| **Agents/LLM Lead** | Person 2 | CrewAI, MedGemma/Claude, RAG, prompts |
| **Frontend/UX Lead** | Person 3 | Next.js, UI components, WebSocket, demo |

## Hour-by-Hour Schedule

### Phase 1: Foundation (Hours 0-8)

| Hours | Person 1 (Backend) | Person 2 (Agents) | Person 3 (Frontend) |
|-------|-------------------|-------------------|---------------------|
| 0-2 | FastAPI project setup, SQLite schema, basic endpoints | CrewAI install, 4 agent skeleton definitions | Next.js + Tailwind + shadcn scaffold |
| 2-4 | Whisper integration, audio endpoint | Agent prompts refinement, backstories | Voice recorder component, waveform |
| 4-6 | Bhashini API integration | MedGemma/Claude setup + test | Language selector, vital input form |
| 6-8 | Voice pipeline complete | First working agent chain | Patient queue UI skeleton |

### Phase 2: Core Features (Hours 8-16)

| Hours | Person 1 (Backend) | Person 2 (Agents) | Person 3 (Frontend) |
|-------|-------------------|-------------------|---------------------|
| 8-10 | XGBoost classifier training | RAG with clinical guidelines | ESI badge component, color system |
| 10-12 | SHAP integration | Medical Reasoner tuning | SHAP waterfall visualization |
| 12-14 | Flower FL simulation (3 nodes) | Urgency Classifier tuning | Reasoning chain display |
| 14-16 | FL demo script | Explainability Agent | WebSocket real-time queue |

### Phase 3: Integration (Hours 16-24)

| Hours | Person 1 (Backend) | Person 2 (Agents) | Person 3 (Frontend) |
|-------|-------------------|-------------------|---------------------|
| 16-18 | ABDM sandbox integration | Full pipeline test | ABHA login component |
| 18-20 | ONNX model export | Edge case handling | Patient detail page |
| 20-22 | API testing, bug fixes | Prompt optimization | Mobile responsive fixes |
| 22-24 | Integration testing | Accuracy validation | Admin dashboard (basic) |

### Phase 4: Polish & Demo (Hours 24-32)

| Hours | Person 1 (Backend) | Person 2 (Agents) | Person 3 (Frontend) |
|-------|-------------------|-------------------|---------------------|
| 24-26 | End-to-end testing | Demo scenarios prep | UI polish, animations |
| 26-28 | Performance optimization | Fallback handling | Offline PWA testing |
| 28-30 | Documentation | Pitch deck content | Demo flow finalization |
| 30-32 | Backup plans, deployment | Pitch rehearsal | Screen recording |

## Feature Priority

### Must-Have (MVP) ✓
1. Voice input (Hindi + English) → Transcription → Triage
2. 4-agent CrewAI pipeline producing ESI classification
3. SHAP explainability visualization
4. Real-time patient queue with ESI color coding
5. Department routing recommendation

### Should-Have (Differentiators) ○
1. Bhashini integration (3+ Indian languages)
2. Flower FL simulation (3 hospitals)
3. ABDM sandbox ABHA lookup
4. Chain-of-thought reasoning display

### Nice-to-Have (Bonus) △
1. ONNX offline PWA
2. Full ABDM record fetch
3. Admin analytics dashboard
4. Text-to-speech response

---

# 18. Competitive Differentiation

## Global Competitor Comparison

| Feature | Ada Health | Babylon | Buoy Health | **KaniAI India** |
|---------|------------|---------|-------------|-------------------|
| Indian Languages | 0/22 | 0/22 | 0/22 | **22/22** |
| Offline Mode | ❌ | ❌ | ❌ | **✓** |
| ABDM Integration | ❌ | ❌ | ❌ | **✓ (740M IDs)** |
| Federated Learning | ❌ | ❌ | ❌ | **✓** |
| Multi-Agent AI | Single model | Rules | Single model | **4 agents** |
| Explainability | Basic | None | Basic | **SHAP + CoT** |
| India Disease Models | Western | Western | Western | **India-specific** |
| Edge Deployment | ❌ | ❌ | ❌ | **<1MB ONNX** |
| Status | Active | **Bankrupt** | Active | **Demo-ready** |

## Babylon Health Collapse: Lessons Applied

**What Killed Babylon ($4.2B → $0)**:
1. ❌ "AI" was Excel decision trees → We use real multi-agent LLM + ML
2. ❌ Missed heart attack symptoms → We have red flag detection + uncertainty flags
3. ❌ No explainability → We have SHAP + full reasoning chains
4. ❌ Overpromised, underdelivered → We acknowledge limitations

## Hackathon Winning Strategy

Based on analysis of 2024 healthcare hackathon winners:

| Winning Pattern | Our Implementation |
|-----------------|-------------------|
| Solve real, specific problem | 79.9% specialist shortage in India |
| Working demo > pretty slides | Full triage flow in 32 hours |
| Show, don't tell | Live Hindi voice → ESI result |
| Technical depth | FL, ONNX, ABDM, multi-agent |
| Business viability | Direct Kanini alignment |
| Novel combination | First to combine FL + ABDM + agentic |

---

# 19. Kanini Business Alignment

## Kanini Profile

| Attribute | Details |
|-----------|---------|
| **Founded** | 2003 |
| **HQ** | Nashville, TN |
| **India CoE** | Chennai |
| **Employees** | 700-1,000 |
| **Healthcare Focus** | Critical vertical with dedicated BU |
| **Key Platform** | ServiceNow (Premier Partner) |
| **Flagship Product** | Caliber (Value-Based Care) |

## Alignment Points

| Kanini Priority | Our Solution | Integration |
|-----------------|--------------|-------------|
| **Gen AI Clinical Decision Support** | Multi-agent triage with SHAP | Direct technology fit |
| **ServiceNow CSM** | Triage → ServiceNow ticket workflow | Automation potential |
| **Microsoft/Azure Stack** | Azure-compatible architecture | Cloud alignment |
| **Value-Based Care (Caliber)** | Reduce ER overuse via smart routing | Outcome metrics |
| **US + India Markets** | HIPAA-aware + ABDM-native | Dual market ready |
| **Renal Care Specialty** | CKD patient prioritization | Vertical expansion |

## Pitch to Kanini

> "KaniAI India is the AI-powered patient triage platform that Kanini can deploy across both US and Indian healthcare markets. With native ABDM integration addressing 740 million Indian health IDs, multi-agent clinical reasoning aligned with your Gen AI strategy, and ServiceNow-compatible workflow automation, this solution directly extends your healthcare portfolio with zero competition from global players."

## Post-Hackathon Path

| Phase | Timeline | Milestone |
|-------|----------|-----------|
| Validation | Month 1-3 | Pilot at 2-3 Tamil Nadu PHCs |
| Scale | Month 4-6 | State deployment + ABDM production cert |
| Enterprise | Month 7-12 | Multi-hospital FL network + ServiceNow |
| National | Year 2 | Pan-India + NHA partnership |

---

# Appendix: Quick Reference

## Demo Script (5 minutes)

```
[0:00-0:30] Hook
"700 million Indians lack access to a doctor who speaks their language. 
We built the first AI triage system designed for India's next billion patients."

[0:30-1:30] The Crisis (Show Stats)
- 79.9% specialist shortage
- 41-60 min wait times
- 740M ABHA IDs waiting for AI

[1:30-3:30] Live Demo
- Patient speaks symptoms in Hindi
- Real-time transcription shown
- 4-agent reasoning chain displays
- SHAP waterfall appears
- ESI badge + department routing

[3:30-4:30] Architecture
- Show multi-agent diagram
- FL privacy explanation
- ABDM integration point
- Offline capability

[4:30-5:00] Close
"This platform can triage thousands of patients per hour. 
Every hospital makes the model smarter without sharing data. 
740 million ABHA accounts are ready to connect."
```

## Key Stats to Memorize

- **1:1,456** - Real doctor-patient ratio (excluding AYUSH)
- **79.9%** - Specialist vacancy rate at CHCs
- **740 million** - ABHA IDs created
- **22** - Indian languages supported via Bhashini
- **<1MB** - Edge model size (ONNX INT8)
- **5.76x** - CrewAI speed vs LangGraph
- **$4.2B → $0** - Babylon Health collapse

---

**Document Version**: 1.0  
**Last Updated**: February 2026  
**Team**: [Your Team Name]  
**Contact**: [Your Email]

---

*This document is confidential and prepared for the NIT Trichy × Kanini Software Solutions Hackathon 2026.*
