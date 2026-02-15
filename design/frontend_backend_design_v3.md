# KaniAI India - Complete System Design
## Frontend, Backend & ML Architecture

---

# PART 1: FRONTEND DESIGN

---

## 1.1 Page Structure Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND PAGE STRUCTURE                             │
└─────────────────────────────────────────────────────────────────────────────┘

app/
├── (auth)/
│   └── login/
│       └── page.tsx              # ABHA Login Page
├── (main)/
│   ├── layout.tsx                # Main layout with bottom nav
│   ├── page.tsx                  # Queue Dashboard (Home)
│   ├── triage/
│   │   └── page.tsx              # New Patient Triage
│   ├── patient/
│   │   └── [id]/
│   │       └── page.tsx          # Patient Detail & Results
│   └── admin/
│       └── page.tsx              # Admin Analytics Dashboard
└── offline/
    └── page.tsx                  # Offline Fallback Page
```

---

## 1.2 Page-by-Page Design

### PAGE 1: Queue Dashboard (Home) - `/`

**Purpose**: Real-time view of all patients in triage queue

```
┌─────────────────────────────────────────────────────────────────┐
│  KaniAI India                              [🔔] [👤]          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  TODAY'S STATS                                          │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │   │
│  │  │    23    │ │   18m    │ │    4     │ │   89%    │   │   │
│  │  │ Patients │ │ Avg Wait │ │ Critical │ │ Accuracy │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  FILTER: [All ▼] [Emergency] [Cardiology] [General] [Neuro]    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🔴 ESI 1 │ Ramesh K.    │ Cardiac Arrest  │ 0 min      │   │
│  │          │ M, 62        │ EMERGENCY       │ Immediate  │──▶│
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🟠 ESI 2 │ Priya S.     │ Chest Pain      │ 5 min      │   │
│  │          │ F, 45        │ CARDIOLOGY      │ Position 2 │──▶│
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🟡 ESI 3 │ Amit P.      │ High Fever      │ 18 min     │   │
│  │          │ M, 28        │ GENERAL         │ Position 5 │──▶│
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🟢 ESI 4 │ Lakshmi R.   │ Mild Headache   │ 45 min     │   │
│  │          │ F, 35        │ GENERAL         │ Position 12│──▶│
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [Load More...]                                                 │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  [🏠 Queue]    [➕ New Triage]    [📊 Admin]                    │
└─────────────────────────────────────────────────────────────────┘
```

**Components**:
| Component | Props | Description |
|-----------|-------|-------------|
| `StatsCard` | `{title, value, icon, trend?}` | Single stat display |
| `StatsRow` | `{stats: StatsCard[]}` | Horizontal stats container |
| `DepartmentFilter` | `{selected, onChange, departments}` | Filter chips |
| `QueueCard` | `{patient, onClick}` | Patient queue item |
| `QueueList` | `{patients, filter, onPatientClick}` | Scrollable queue |
| `ESIBadge` | `{level: 1-5}` | Colored urgency badge |
| `BottomNav` | `{activeTab}` | Bottom navigation bar |

**State**:
```typescript
interface QueuePageState {
  patients: Patient[];
  filter: string;
  stats: {
    totalPatients: number;
    avgWaitTime: number;
    criticalCount: number;
    accuracy: number;
  };
  isLoading: boolean;
  wsConnected: boolean;
}
```

**API Calls**:
- `GET /api/queue` - Initial queue load
- `WS /ws/queue` - Real-time updates

---

### PAGE 2: New Patient Triage - `/triage`

**Purpose**: Voice/text input for new patient triage

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back                    New Triage                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  STEP 1: Patient Identification                                │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ABHA ID (Optional)                                     │   │
│  │  ┌─────────────────────────────────┐ [Verify]          │   │
│  │  │ 91-1234-5678-9012               │                    │   │
│  │  └─────────────────────────────────┘                    │   │
│  │  ✓ Verified: Raj Kumar, M, 58                           │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  STEP 2: Vital Signs                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐          │   │
│  │  │ BP         │ │ Heart Rate │ │ Temp       │          │   │
│  │  │ [150/95  ] │ │ [105     ] │ │ [37.2   °C]│          │   │
│  │  └────────────┘ └────────────┘ └────────────┘          │   │
│  │  ┌────────────┐ ┌────────────┐                         │   │
│  │  │ SpO2       │ │ Resp Rate  │                         │   │
│  │  │ [94     %] │ │ [22    /m] │                         │   │
│  │  └────────────┘ └────────────┘                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  STEP 3: Symptoms (Voice or Text)                              │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Language: [Hindi ▼]                                    │   │
│  │                                                         │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │                                                 │   │   │
│  │  │         🎤 Tap to Record                        │   │   │
│  │  │                                                 │   │   │
│  │  │    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~    │   │   │
│  │  │    (Audio Waveform Visualization)              │   │   │
│  │  │                                                 │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                         │   │
│  │  [Or type symptoms manually]                            │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ "मुझे सीने में तेज दर्द है, बाएं हाथ में जा रहा है"    │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                         │   │
│  │  Translated: "I have severe chest pain radiating to    │   │
│  │              left arm"                                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  STEP 4: Medical History                                       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Pre-existing Conditions (Select all that apply):       │   │
│  │  [✓ Diabetes] [✓ Hypertension] [ ] Heart Disease        │   │
│  │  [ ] COPD] [ ] Cancer] [ ] Kidney Disease               │   │
│  │                                                         │   │
│  │  ── From ABHA Records ──                                │   │
│  │  • Type 2 Diabetes (since 2018)                         │   │
│  │  • Hypertension (since 2015)                            │   │
│  │  • Current: Metformin 500mg BD, Amlodipine 5mg OD      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              [ 🚀 START TRIAGE ]                        │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  [🏠 Queue]    [➕ New Triage]    [📊 Admin]                    │
└─────────────────────────────────────────────────────────────────┘
```

**Components**:
| Component | Props | Description |
|-----------|-------|-------------|
| `ABHAInput` | `{onVerify, verified, patient?}` | ABHA ID input + verify |
| `VitalInputForm` | `{vitals, onChange}` | Grid of vital sign inputs |
| `VitalInput` | `{label, value, unit, onChange}` | Single vital field |
| `LanguageSelector` | `{selected, onChange}` | 22 language dropdown |
| `VoiceRecorder` | `{onRecordComplete, language}` | Audio capture |
| `AudioWaveform` | `{audioData, isRecording}` | Visual waveform |
| `TranscriptionDisplay` | `{original, translated, language}` | Shows transcription |
| `ConditionSelector` | `{selected, onChange, abhaConditions?}` | Checkbox grid |
| `ABHAHistoryCard` | `{conditions, medications}` | ABHA records display |
| `TriageButton` | `{onClick, isLoading}` | Primary action button |

**State**:
```typescript
interface TriagePageState {
  // Step 1: Patient
  abhaId: string;
  abhaVerified: boolean;
  patient: PatientInfo | null;
  
  // Step 2: Vitals
  vitals: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    spo2: number;
    respiratoryRate: number;
  };
  
  // Step 3: Symptoms
  selectedLanguage: string;
  isRecording: boolean;
  audioBlob: Blob | null;
  transcription: {
    original: string;
    translated: string;
    confidence: number;
  } | null;
  manualSymptoms: string;
  
  // Step 4: History
  preExisting: string[];
  abhaRecords: ABHARecords | null;
  
  // UI State
  currentStep: number;
  isSubmitting: boolean;
  error: string | null;
}
```

**API Calls**:
- `POST /api/abdm/lookup` - Verify ABHA ID
- `POST /api/abdm/otp-verify` - OTP verification
- `POST /api/abdm/records` - Fetch ABHA records
- `POST /api/triage/voice` - Voice triage (multipart)
- `POST /api/triage/text` - Text triage (JSON)

---

### PAGE 3: Patient Detail & Results - `/patient/[id]`

**Purpose**: Display triage results with full explainability

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back to Queue              Patient Details                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  RAJ KUMAR                                    M, 58     │   │
│  │  ABHA: 91-1234-5678-9012                                │   │
│  │  Arrived: 10:30 AM │ Wait: 5 min │ Position: 2         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │       ┌───────────────────────────────────────┐        │   │
│  │       │           ESI LEVEL 2                 │        │   │
│  │       │           ████████████░░░░            │        │   │
│  │       │           EMERGENT                    │        │   │
│  │       │           Confidence: 94%             │        │   │
│  │       └───────────────────────────────────────┘        │   │
│  │                                                         │   │
│  │  DEPARTMENT: CARDIOLOGY / EMERGENCY                    │   │
│  │  ESTIMATED WAIT: ~5 minutes                            │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ⚠️ RED FLAGS IDENTIFIED                                       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  • Radiating chest pain (classic ACS pattern)           │   │
│  │  • Diaphoresis (sweating)                               │   │
│  │  • Age >55 with cardiac risk factors                    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  📊 WHY THIS CLASSIFICATION (SHAP)                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │  Chest pain (radiating)  ████████████████████  +0.45   │   │
│  │  Age > 55                ██████████████        +0.30   │   │
│  │  Shortness of breath     ████████████          +0.25   │   │
│  │  Diaphoresis             ██████████            +0.22   │   │
│  │  Diabetes history        ████████              +0.18   │   │
│  │  Hypertension            ██████                +0.15   │   │
│  │  Heart rate (105)        ██████                +0.12   │   │
│  │  SpO2 (94%)              ██████                +0.12   │   │
│  │  ─────────────────────────────────────────────────────  │   │
│  │  Base: 3.2 → Final: 2.0 (ESI 2)                        │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  🔗 REASONING CHAIN                                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ▼ Agent 1: Symptom Collector                           │   │
│  │    "Extracted: chest pain (8/10), radiating to left    │   │
│  │     arm, associated diaphoresis and dyspnea"           │   │
│  │                                                         │   │
│  │  ▼ Agent 2: Medical Reasoner                            │   │
│  │    "Primary differential: Acute Coronary Syndrome      │   │
│  │     (78%). Classic presentation with Killip Class I.   │   │
│  │     Guideline: ICMR Chest Pain Protocol 3.2"           │   │
│  │                                                         │   │
│  │  ▼ Agent 3: Urgency Classifier                          │   │
│  │    "ESI Level 2 assigned. High-risk criteria met:      │   │
│  │     unstable vitals + high-risk situation."            │   │
│  │                                                         │   │
│  │  ▼ Agent 4: Explainability                              │   │
│  │    "Recommend: Immediate ECG, Troponin, Aspirin 325mg  │   │
│  │     if no contraindication."                           │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  📋 VITALS RECORDED                                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  BP: 150/95  │  HR: 105  │  Temp: 37.2°C               │   │
│  │  SpO2: 94%   │  RR: 22/min                              │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  [📞 Call Patient]  [✓ Mark Seen]  [🔄 Re-triage]      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  [🏠 Queue]    [➕ New Triage]    [📊 Admin]                    │
└─────────────────────────────────────────────────────────────────┘
```

**Components**:
| Component | Props | Description |
|-----------|-------|-------------|
| `PatientHeader` | `{patient, arrivalTime, waitTime, position}` | Patient info banner |
| `ESIResultCard` | `{esiLevel, confidence, department, waitEstimate}` | Large ESI display |
| `RedFlagsAlert` | `{flags: string[]}` | Warning box for red flags |
| `SHAPWaterfall` | `{shapValues, baseValue, finalValue}` | Interactive SHAP chart |
| `SHAPBar` | `{feature, value, maxValue}` | Single SHAP bar |
| `ReasoningChain` | `{steps: AgentStep[]}` | Collapsible reasoning |
| `ReasoningStep` | `{agent, reasoning, isExpanded}` | Single agent step |
| `VitalsDisplay` | `{vitals}` | Compact vitals grid |
| `ActionButtons` | `{onCall, onMarkSeen, onRetriage}` | Bottom actions |

**State**:
```typescript
interface PatientDetailState {
  patient: Patient | null;
  triageResult: {
    esiLevel: number;
    confidence: number;
    department: string;
    estimatedWait: number;
    redFlags: string[];
    shapValues: Record<string, number>;
    reasoningChain: AgentStep[];
  } | null;
  vitals: Vitals;
  isLoading: boolean;
  expandedAgents: string[];
}
```

**API Calls**:
- `GET /api/patient/{id}` - Get patient details
- `POST /api/patient/{id}/status` - Update status (called, seen, etc.)
- `POST /api/patient/{id}/retriage` - Re-run triage

---

### PAGE 4: Admin Dashboard - `/admin`

**Purpose**: Analytics and system monitoring

```
┌─────────────────────────────────────────────────────────────────┐
│  KaniAI India                              Admin Dashboard    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📊 TODAY'S METRICS                                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │   │
│  │  │   156    │ │   12m    │ │   91%    │ │    8     │   │   │
│  │  │ Triaged  │ │ Avg Wait │ │ Accuracy │ │ Critical │   │   │
│  │  │ +23% ↑   │ │ -8m ↓    │ │ +2% ↑    │ │          │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  📈 HOURLY THROUGHPUT                                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │     ▲                                                   │   │
│  │  25 │          ╭─╮                                      │   │
│  │     │      ╭───╯ ╰───╮                                  │   │
│  │  20 │  ╭───╯         ╰───╮                              │   │
│  │     │──╯                 ╰───╮     ╭───╮                │   │
│  │  15 │                        ╰─────╯   ╰───             │   │
│  │     │                                                   │   │
│  │  10 │                                                   │   │
│  │     └───────────────────────────────────────────────▶   │   │
│  │       8AM  9AM  10AM 11AM 12PM 1PM  2PM  3PM  4PM      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  🥧 ESI DISTRIBUTION          🏥 DEPARTMENT LOAD              │
│  ┌────────────────────────┐   ┌────────────────────────────┐  │
│  │                        │   │                            │  │
│  │     ESI 1: 3%          │   │  Emergency    ████████ 35% │  │
│  │     ESI 2: 12%         │   │  Cardiology   ██████   25% │  │
│  │     ESI 3: 35%         │   │  General      ████████ 30% │  │
│  │     ESI 4: 38%         │   │  Neurology    ██       8%  │  │
│  │     ESI 5: 12%         │   │  Other        █        2%  │  │
│  │                        │   │                            │  │
│  └────────────────────────┘   └────────────────────────────┘  │
│                                                                 │
│  🤖 FEDERATED LEARNING STATUS                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Current Round: 7 / 10                                  │   │
│  │  ████████████████████████████░░░░░░░░░░░░░░  70%        │   │
│  │                                                         │   │
│  │  Connected Hospitals:                                   │   │
│  │  ✓ Apollo Chennai (contributing)                        │   │
│  │  ✓ AIIMS Delhi (contributing)                          │   │
│  │  ✓ Fortis Mumbai (contributing)                        │   │
│  │  ○ KIMS Hyderabad (offline)                            │   │
│  │                                                         │   │
│  │  Global Accuracy: 89.2% → 91.4% (+2.2%)                │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  🌐 SYSTEM HEALTH                                              │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  API Latency: 245ms │ Whisper: ✓ │ ABDM: ✓ │ FL: ✓     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  [🏠 Queue]    [➕ New Triage]    [📊 Admin]                    │
└─────────────────────────────────────────────────────────────────┘
```

**Components**:
| Component | Props | Description |
|-----------|-------|-------------|
| `MetricsGrid` | `{metrics: Metric[]}` | Top stats cards |
| `ThroughputChart` | `{data: TimeSeriesPoint[]}` | Line chart (Recharts) |
| `ESIPieChart` | `{distribution: Record<string, number>}` | Pie chart |
| `DepartmentBarChart` | `{data: DeptMetric[]}` | Horizontal bars |
| `FLStatusCard` | `{round, total, hospitals, accuracy}` | FL progress |
| `HospitalStatus` | `{name, status, isContributing}` | Hospital row |
| `SystemHealthBar` | `{services: ServiceStatus[]}` | Health indicators |

---

## 1.3 Component Library

### Core UI Components

```
components/
├── ui/                          # shadcn/ui base components
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── badge.tsx
│   ├── alert.tsx
│   ├── select.tsx
│   ├── checkbox.tsx
│   ├── progress.tsx
│   └── skeleton.tsx
│
├── shared/                      # App-wide components
│   ├── Header.tsx               # Top navigation bar
│   ├── BottomNav.tsx            # Mobile bottom navigation
│   ├── LoadingSpinner.tsx       # Loading indicator
│   ├── ErrorBoundary.tsx        # Error handling
│   ├── OfflineIndicator.tsx     # Offline mode banner
│   └── Toast.tsx                # Notification toasts
│
├── triage/                      # Triage page components
│   ├── ABHAInput.tsx            # ABHA ID verification
│   ├── VitalInputForm.tsx       # Vitals entry grid
│   ├── VitalInput.tsx           # Single vital field
│   ├── LanguageSelector.tsx     # 22 language dropdown
│   ├── VoiceRecorder.tsx        # Audio capture
│   ├── AudioWaveform.tsx        # Waveform visualization
│   ├── TranscriptionDisplay.tsx # Original + translated text
│   ├── ConditionSelector.tsx    # Pre-existing conditions
│   ├── ABHAHistoryCard.tsx      # ABHA records display
│   └── TriageButton.tsx         # Submit button
│
├── queue/                       # Queue page components
│   ├── StatsCard.tsx            # Single stat display
│   ├── StatsRow.tsx             # Stats container
│   ├── DepartmentFilter.tsx     # Filter tabs
│   ├── QueueCard.tsx            # Patient card
│   ├── QueueList.tsx            # Scrollable queue
│   └── ESIBadge.tsx             # Urgency badge
│
├── results/                     # Patient detail components
│   ├── PatientHeader.tsx        # Patient info banner
│   ├── ESIResultCard.tsx        # Large ESI display
│   ├── RedFlagsAlert.tsx        # Warning alerts
│   ├── SHAPWaterfall.tsx        # SHAP visualization
│   ├── SHAPBar.tsx              # Single SHAP bar
│   ├── ReasoningChain.tsx       # Agent reasoning
│   ├── ReasoningStep.tsx        # Single agent step
│   ├── VitalsDisplay.tsx        # Compact vitals
│   └── ActionButtons.tsx        # Action row
│
└── admin/                       # Admin page components
    ├── MetricsGrid.tsx          # Stats overview
    ├── ThroughputChart.tsx      # Line chart
    ├── ESIPieChart.tsx          # Distribution pie
    ├── DepartmentBarChart.tsx   # Department bars
    ├── FLStatusCard.tsx         # FL progress
    ├── HospitalStatus.tsx       # Hospital row
    └── SystemHealthBar.tsx      # Health status
```

---

## 1.4 Frontend Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14 (App Router) | SSR, routing, API routes |
| Language | TypeScript 5.0+ | Type safety |
| Styling | Tailwind CSS 3.4 | Utility-first CSS |
| Components | shadcn/ui | Accessible base components |
| Charts | Recharts 2.10 | Data visualization |
| Audio | react-media-recorder | Voice capture |
| Real-time | Native WebSocket | Live updates |
| Edge ML | onnxruntime-web | Offline inference |
| PWA | next-pwa | Offline capability |
| State | React Context + useReducer | App state |
| Forms | react-hook-form | Form handling |

---

# PART 2: BACKEND DESIGN

---

## 2.1 API Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND ARCHITECTURE                              │
└─────────────────────────────────────────────────────────────────────────────┘

                              ┌─────────────────┐
                              │   Frontend      │
                              │   (Next.js)     │
                              └────────┬────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            API GATEWAY (FastAPI)                            │
│                                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │   /api/     │ │   /api/     │ │   /api/     │ │   /api/     │          │
│  │   triage    │ │   queue     │ │   abdm      │ │   admin     │          │
│  └──────┬──────┘ └──────┬──────┘ └──────┬──────┘ └──────┬──────┘          │
│         │               │               │               │                  │
└─────────┼───────────────┼───────────────┼───────────────┼──────────────────┘
          │               │               │               │
          ▼               ▼               ▼               ▼
┌─────────────────┐ ┌───────────┐ ┌─────────────┐ ┌─────────────────┐
│  TRIAGE ENGINE  │ │   QUEUE   │ │    ABDM     │ │    METRICS      │
│                 │ │  MANAGER  │ │   CLIENT    │ │    SERVICE      │
│  ┌───────────┐  │ │           │ │             │ │                 │
│  │  Voice    │  │ │ WebSocket │ │ ABHA Lookup │ │ Stats Aggregator│
│  │  Engine   │  │ │  Manager  │ │ HIE Fetch   │ │ FL Status       │
│  ├───────────┤  │ │           │ │ Consent     │ │                 │
│  │  CrewAI   │  │ └───────────┘ └─────────────┘ └─────────────────┘
│  │  Pipeline │  │       │               │               │
│  ├───────────┤  │       │               │               │
│  │   SHAP    │  │       │               │               │
│  │  Explainer│  │       │               │               │
│  └───────────┘  │       │               │               │
└────────┬────────┘       │               │               │
         │                │               │               │
         └────────────────┴───────────────┴───────────────┘
                                  │
                                  ▼
                    ┌─────────────────────────────┐
                    │          DATABASE           │
                    │          (SQLite)           │
                    └─────────────────────────────┘
```

---

## 2.2 API Endpoints (Page-by-Page)

### Queue Page APIs

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          QUEUE PAGE API CALLS                               │
└─────────────────────────────────────────────────────────────────────────────┘

Page Load:
  └─▶ GET /api/queue
      Request: None (or ?department=CARDIOLOGY for filtered)
      Response: {
        queue: Patient[],
        stats: { totalPatients, avgWaitTime, criticalCount, accuracy }
      }

Real-time Updates:
  └─▶ WS /ws/queue
      Messages:
        → Server sends: { type: "QUEUE_UPDATE", queue: Patient[] }
        → Server sends: { type: "PATIENT_ADDED", patient: Patient }
        → Server sends: { type: "PATIENT_CALLED", patientId: string }
        ← Client sends: { type: "SUBSCRIBE", department?: string }
```

### Triage Page APIs

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         TRIAGE PAGE API CALLS                               │
└─────────────────────────────────────────────────────────────────────────────┘

Step 1: ABHA Verification
  └─▶ POST /api/abdm/lookup
      Request: { abhaId: "91-1234-5678-9012" }
      Response: { verified: true, patient: {...}, requiresOtp: true, txnId: "..." }

  └─▶ POST /api/abdm/otp-verify
      Request: { transactionId: "...", otp: "123456" }
      Response: { success: true, token: "..." }

  └─▶ POST /api/abdm/records
      Request: { abhaId: "...", token: "..." }
      Response: { conditions: [...], medications: [...], allergies: [...] }

Step 3: Triage Submission
  └─▶ POST /api/triage/voice (multipart/form-data)
      Request: 
        - audio: File (WAV/MP3)
        - language: "hi" (optional)
        - vitals: JSON string
        - preExisting: JSON string array
        - abhaId: string (optional)
      Response: {
        patientId: "P12345",
        transcription: { original, translated, language, confidence },
        triage: {
          esiLevel: 2,
          confidence: 0.94,
          department: "CARDIOLOGY",
          estimatedWait: 5,
          reasoningChain: [...],
          shapValues: {...},
          redFlags: [...]
        }
      }

  └─▶ POST /api/triage/text (application/json)
      Request: {
        symptoms: "chest pain radiating to left arm",
        vitals: { bloodPressure, heartRate, ... },
        age: 58,
        gender: "M",
        preExisting: ["diabetes", "hypertension"],
        abhaId: "..." (optional)
      }
      Response: Same as /api/triage/voice
```

### Patient Detail Page APIs

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       PATIENT DETAIL PAGE API CALLS                         │
└─────────────────────────────────────────────────────────────────────────────┘

Page Load:
  └─▶ GET /api/patient/{id}
      Response: {
        patient: { id, name, age, gender, abhaId, arrivalTime, ... },
        triage: { esiLevel, confidence, department, ... },
        vitals: { ... },
        reasoningChain: [...],
        shapValues: {...}
      }

Actions:
  └─▶ POST /api/patient/{id}/status
      Request: { status: "called" | "in_progress" | "completed" }
      Response: { success: true }

  └─▶ POST /api/patient/{id}/retriage
      Request: { reason: "condition_changed" }
      Response: Same as triage response
```

### Admin Page APIs

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          ADMIN PAGE API CALLS                               │
└─────────────────────────────────────────────────────────────────────────────┘

Page Load:
  └─▶ GET /api/admin/metrics
      Response: {
        today: { triaged, avgWait, accuracy, critical },
        hourly: [{ hour, count }],
        esiDistribution: { ESI_1: 3, ESI_2: 12, ... },
        departmentLoad: { EMERGENCY: 35, CARDIOLOGY: 25, ... }
      }

  └─▶ GET /api/admin/fl-status
      Response: {
        currentRound: 7,
        totalRounds: 10,
        hospitals: [{ name, status, isContributing }],
        globalAccuracy: { before: 89.2, after: 91.4 }
      }

  └─▶ GET /api/admin/health
      Response: {
        apiLatency: 245,
        services: { whisper: true, abdm: true, fl: true }
      }
```

---

## 2.3 API Implementation

### Directory Structure

```
backend/
├── main.py                      # FastAPI app entry
├── config.py                    # Environment config
├── database.py                  # SQLite connection
│
├── routers/
│   ├── __init__.py
│   ├── triage.py               # /api/triage/* endpoints
│   ├── queue.py                # /api/queue + WebSocket
│   ├── abdm.py                 # /api/abdm/* endpoints
│   ├── patient.py              # /api/patient/* endpoints
│   └── admin.py                # /api/admin/* endpoints
│
├── services/
│   ├── __init__.py
│   ├── voice_engine.py         # Whisper + Bhashini
│   ├── triage_pipeline.py      # CrewAI orchestration
│   ├── esi_classifier.py       # XGBoost + SHAP
│   ├── abdm_client.py          # ABDM API integration
│   ├── queue_manager.py        # Queue + WebSocket
│   └── metrics_service.py      # Analytics aggregation
│
├── agents/
│   ├── __init__.py
│   ├── symptom_collector.py    # Agent 1
│   ├── medical_reasoner.py     # Agent 2
│   ├── urgency_classifier.py   # Agent 3
│   └── explainer.py            # Agent 4
│
├── models/
│   ├── __init__.py
│   ├── patient.py              # Pydantic models
│   ├── triage.py               # Triage request/response
│   ├── vitals.py               # Vitals model
│   └── abdm.py                 # ABDM models
│
├── ml/
│   ├── __init__.py
│   ├── esi_classifier.json     # Trained XGBoost model
│   ├── clinical_guidelines/    # RAG documents
│   └── faiss_index/            # Vector store
│
└── tests/
    ├── test_triage.py
    ├── test_voice.py
    └── test_abdm.py
```

### Core Router Implementations

#### triage.py

```python
# routers/triage.py
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
import json

from services.voice_engine import VoiceEngine
from services.triage_pipeline import TriagePipeline
from models.triage import TriageRequest, TriageResponse, VoiceTriageResponse

router = APIRouter(prefix="/api/triage", tags=["Triage"])

voice_engine = VoiceEngine()
triage_pipeline = TriagePipeline()


@router.post("/voice", response_model=VoiceTriageResponse)
async def triage_voice(
    audio: UploadFile = File(...),
    language: Optional[str] = Form(None),
    vitals: str = Form(...),
    pre_existing: str = Form("[]"),
    abha_id: Optional[str] = Form(None)
):
    """
    Process voice-based triage.
    1. Transcribe audio (Whisper)
    2. Translate to English (Bhashini)
    3. Run CrewAI pipeline
    4. Return triage result with SHAP
    """
    import time
    start_time = time.time()
    
    # Save audio temporarily
    audio_path = f"/tmp/{audio.filename}"
    with open(audio_path, "wb") as f:
        f.write(await audio.read())
    
    # Step 1: Transcribe + Translate
    transcription = voice_engine.process_audio(audio_path, language)
    
    # Step 2: Parse vitals and conditions
    vitals_dict = json.loads(vitals)
    conditions = json.loads(pre_existing)
    
    # Step 3: Fetch ABHA history if provided
    patient_history = {}
    if abha_id:
        from services.abdm_client import ABDMClient
        abdm = ABDMClient()
        patient_history = abdm.get_cached_records(abha_id) or {}
    
    # Step 4: Run triage pipeline
    triage_result = await triage_pipeline.run(
        symptoms=transcription["english_text"],
        vitals=vitals_dict,
        pre_existing=conditions,
        patient_history=patient_history
    )
    
    # Step 5: Save to database and add to queue
    patient_id = await save_triage_session(
        transcription=transcription,
        triage_result=triage_result,
        vitals=vitals_dict,
        abha_id=abha_id
    )
    
    processing_time = int((time.time() - start_time) * 1000)
    
    return VoiceTriageResponse(
        patient_id=patient_id,
        transcription=transcription,
        triage=triage_result,
        processing_time_ms=processing_time
    )


@router.post("/text", response_model=TriageResponse)
async def triage_text(request: TriageRequest):
    """Process text-based triage."""
    
    # Fetch ABHA history if provided
    patient_history = {}
    if request.abha_id:
        from services.abdm_client import ABDMClient
        abdm = ABDMClient()
        patient_history = abdm.get_cached_records(request.abha_id) or {}
    
    # Run triage pipeline
    triage_result = await triage_pipeline.run(
        symptoms=request.symptoms,
        vitals=request.vitals.dict(),
        pre_existing=request.pre_existing,
        patient_history=patient_history
    )
    
    # Save and queue
    patient_id = await save_triage_session(
        symptoms=request.symptoms,
        triage_result=triage_result,
        vitals=request.vitals.dict(),
        abha_id=request.abha_id
    )
    
    return TriageResponse(
        patient_id=patient_id,
        triage=triage_result
    )
```

#### queue.py

```python
# routers/queue.py
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Query
from typing import Optional, List
import json

from services.queue_manager import QueueManager
from models.patient import Patient, QueueStats

router = APIRouter(prefix="/api/queue", tags=["Queue"])
queue_manager = QueueManager()


@router.get("")
async def get_queue(department: Optional[str] = Query(None)):
    """Get current patient queue with optional department filter."""
    queue = queue_manager.get_queue(department)
    stats = queue_manager.get_stats(department)
    
    return {
        "queue": queue,
        "stats": stats
    }


@router.websocket("/ws")
async def websocket_queue(websocket: WebSocket):
    """Real-time queue updates via WebSocket."""
    await queue_manager.connect(websocket)
    
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)
            
            if message.get("type") == "SUBSCRIBE":
                department = message.get("department")
                queue_manager.subscribe(websocket, department)
            
            elif message.get("type") == "GET_STATS":
                stats = queue_manager.get_stats()
                await websocket.send_json({
                    "type": "STATS",
                    "data": stats
                })
    
    except WebSocketDisconnect:
        queue_manager.disconnect(websocket)
```

#### abdm.py

```python
# routers/abdm.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.abdm_client import ABDMClient

router = APIRouter(prefix="/api/abdm", tags=["ABDM"])
abdm_client = ABDMClient()


class ABHALookupRequest(BaseModel):
    abha_id: str


class OTPVerifyRequest(BaseModel):
    transaction_id: str
    otp: str


class RecordsFetchRequest(BaseModel):
    abha_id: str
    consent_id: str


@router.post("/lookup")
async def lookup_abha(request: ABHALookupRequest):
    """Lookup ABHA ID and initiate OTP verification."""
    try:
        result = abdm_client.initiate_auth(request.abha_id)
        return {
            "verified": True,
            "patient": result.get("patient"),
            "requires_otp": True,
            "transaction_id": result.get("transactionId")
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/otp-verify")
async def verify_otp(request: OTPVerifyRequest):
    """Verify OTP and get access token."""
    try:
        result = abdm_client.verify_otp(
            request.transaction_id, 
            request.otp
        )
        return {
            "success": True,
            "token": result.get("token"),
            "patient": result.get("patient")
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/records")
async def fetch_records(request: RecordsFetchRequest):
    """Fetch patient health records from ABDM HIE."""
    try:
        records = abdm_client.fetch_patient_records(
            request.abha_id,
            request.consent_id
        )
        return records
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
```

---

## 2.4 Database Design

### ER Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              DATABASE SCHEMA                                │
└─────────────────────────────────────────────────────────────────────────────┘

┌───────────────────┐       ┌───────────────────────────────────────────────┐
│     patients      │       │              triage_sessions                  │
├───────────────────┤       ├───────────────────────────────────────────────┤
│ id (PK)           │───┐   │ id (PK)                                       │
│ abha_id (UNIQUE)  │   │   │ patient_id (FK) ─────────────────────────────┤
│ name              │   │   │                                               │
│ age               │   │   │ -- Input Data --                              │
│ gender            │   └──▶│ symptoms                                      │
│ phone             │       │ vitals (JSON)                                 │
│ created_at        │       │ audio_path                                    │
└───────────────────┘       │ transcription                                 │
                            │ source_language                               │
                            │                                               │
                            │ -- Results --                                 │
                            │ esi_level (1-5)                               │
                            │ confidence                                    │
                            │ department                                    │
                            │ reasoning_chain (JSON)                        │
                            │ shap_values (JSON)                            │
                            │ red_flags (JSON)                              │
                            │                                               │
                            │ -- Status --                                  │
                            │ status (waiting/in_progress/completed/left)   │
                            │ created_at                                    │
                            │ completed_at                                  │
                            └───────────────────────────────────────────────┘
                                            │
                                            │
                            ┌───────────────▼───────────────┐
                            │           queue               │
                            ├───────────────────────────────┤
                            │ id (PK)                       │
                            │ session_id (FK, UNIQUE)       │
                            │ department                    │
                            │ position                      │
                            │ estimated_wait_minutes        │
                            │ called_at                     │
                            │ completed_at                  │
                            └───────────────────────────────┘

┌───────────────────────────┐       ┌───────────────────────────┐
│      abdm_records         │       │      model_metrics        │
├───────────────────────────┤       ├───────────────────────────┤
│ id (PK)                   │       │ id (PK)                   │
│ abha_id                   │       │ model_version             │
│ conditions (JSON)         │       │ accuracy                  │
│ medications (JSON)        │       │ precision_macro           │
│ allergies (JSON)          │       │ recall_macro              │
│ fetched_at                │       │ f1_macro                  │
└───────────────────────────┘       │ fl_round                  │
                                    │ evaluated_at              │
                                    └───────────────────────────┘
```

### SQL Schema

```sql
-- patients: Core patient information
CREATE TABLE patients (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    abha_id TEXT UNIQUE,
    name TEXT,
    age INTEGER,
    gender TEXT CHECK (gender IN ('M', 'F', 'O')),
    phone TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- triage_sessions: Each triage interaction
CREATE TABLE triage_sessions (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    patient_id TEXT REFERENCES patients(id),
    
    -- Input
    symptoms TEXT NOT NULL,
    vitals JSON NOT NULL,
    audio_path TEXT,
    transcription TEXT,
    source_language TEXT DEFAULT 'en',
    
    -- Results
    esi_level INTEGER CHECK (esi_level BETWEEN 1 AND 5),
    confidence REAL CHECK (confidence BETWEEN 0 AND 1),
    department TEXT,
    reasoning_chain JSON,
    shap_values JSON,
    red_flags JSON DEFAULT '[]',
    
    -- Metadata
    status TEXT DEFAULT 'waiting' 
        CHECK (status IN ('waiting', 'in_progress', 'completed', 'left')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- queue: Real-time queue management
CREATE TABLE queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT UNIQUE REFERENCES triage_sessions(id),
    department TEXT NOT NULL,
    position INTEGER,
    estimated_wait_minutes INTEGER DEFAULT 0,
    called_at TIMESTAMP,
    completed_at TIMESTAMP
);

-- abdm_records: Cached ABDM health records
CREATE TABLE abdm_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    abha_id TEXT NOT NULL,
    conditions JSON DEFAULT '[]',
    medications JSON DEFAULT '[]',
    allergies JSON DEFAULT '[]',
    fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- model_metrics: FL training metrics
CREATE TABLE model_metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    model_version TEXT NOT NULL,
    accuracy REAL,
    precision_macro REAL,
    recall_macro REAL,
    f1_macro REAL,
    fl_round INTEGER,
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_sessions_status ON triage_sessions(status);
CREATE INDEX idx_sessions_esi ON triage_sessions(esi_level);
CREATE INDEX idx_sessions_created ON triage_sessions(created_at);
CREATE INDEX idx_sessions_department ON triage_sessions(department);
CREATE INDEX idx_queue_department ON queue(department);
CREATE INDEX idx_queue_position ON queue(department, position);
CREATE INDEX idx_abdm_abha ON abdm_records(abha_id);
```

---

# PART 3: ML DESIGN

---

## 3.1 ML Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            ML ARCHITECTURE                                  │
└─────────────────────────────────────────────────────────────────────────────┘

                         ┌─────────────────────────────────┐
                         │        VOICE ENGINE             │
                         │                                 │
                         │  ┌─────────────┐ ┌───────────┐  │
                         │  │  Whisper    │ │ Bhashini  │  │
                         │  │  large-v3   │ │ NMT API   │  │
                         │  └──────┬──────┘ └─────┬─────┘  │
                         │         │              │        │
                         │         └──────┬───────┘        │
                         │                │                │
                         └────────────────┼────────────────┘
                                          │
                                          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        MULTI-AGENT PIPELINE (CrewAI)                        │
│                                                                             │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐    │
│  │   AGENT 1   │   │   AGENT 2   │   │   AGENT 3   │   │   AGENT 4   │    │
│  │   Symptom   │──▶│   Medical   │──▶│   Urgency   │──▶│  Explain    │    │
│  │  Collector  │   │  Reasoner   │   │  Classifier │   │   Agent     │    │
│  └──────┬──────┘   └──────┬──────┘   └──────┬──────┘   └──────┬──────┘    │
│         │                 │                 │                 │            │
│         ▼                 ▼                 ▼                 ▼            │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐    │
│  │  PubMedBERT │   │  MedGemma/  │   │  XGBoost    │   │    SHAP     │    │
│  │  NER        │   │  Claude +   │   │  Classifier │   │  Visualizer │    │
│  │             │   │  RAG        │   │             │   │             │    │
│  └─────────────┘   └─────────────┘   └─────────────┘   └─────────────┘    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                          │
                                          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         FEDERATED LEARNING (Flower)                         │
│                                                                             │
│   Hospital A          Hospital B          Hospital C                        │
│   ┌─────────┐         ┌─────────┐         ┌─────────┐        ┌─────────┐  │
│   │ Local   │         │ Local   │         │ Local   │        │ Global  │  │
│   │ Model   │────────▶│ Model   │────────▶│ Model   │───────▶│ Model   │  │
│   └─────────┘         └─────────┘         └─────────┘        └─────────┘  │
│        │                   │                   │                   │       │
│        └───────────────────┴───────────────────┘                   │       │
│                            │                                       │       │
│                            ▼                                       │       │
│                    FedAvg Aggregation ◀────────────────────────────┘       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                          │
                                          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EDGE DEPLOYMENT (ONNX)                              │
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐  │
│   │                    Browser (ONNX Runtime Web)                       │  │
│   │                                                                     │  │
│   │   XGBoost ESI Classifier (INT8 Quantized) ──▶ <1MB                 │  │
│   │                                                                     │  │
│   └─────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3.2 Model Specifications

### Model Inventory

| Model | Purpose | Size | Runtime | Location |
|-------|---------|------|---------|----------|
| **Whisper large-v3** | Speech-to-text | 1.5GB | GPU/CPU | Local |
| **MedGemma 4B-it** | Medical reasoning | 8GB | GPU | Local (optional) |
| **Claude API** | Medical reasoning (fallback) | - | API | Cloud |
| **PubMedBERT** | Medical NER | 440MB | CPU | Local |
| **XGBoost ESI** | ESI classification | <1MB | CPU/WASM | Local/Browser |
| **sentence-transformers** | RAG embeddings | 90MB | CPU | Local |
| **FAISS index** | Vector search | ~50MB | CPU | Local |

---

## 3.3 Agent Specifications

### Agent 1: Symptom Collector

```python
# agents/symptom_collector.py
from crewai import Agent, Task
from langchain.tools import Tool

class SymptomCollectorAgent:
    """
    Purpose: Extract and normalize symptoms from patient input
    
    Input: Raw patient description (translated to English)
    Output: Structured symptom object
    """
    
    def __init__(self, llm):
        self.agent = Agent(
            role="Empathetic Medical Interviewer",
            goal="Extract comprehensive, structured symptom information",
            backstory="""You are a compassionate triage nurse with 15 years 
            of experience in Indian emergency departments. You understand 
            how Indian patients describe symptoms - often using colloquial 
            terms, metaphors, or indirect descriptions. You are skilled at 
            extracting precise medical information from vague descriptions.""",
            tools=[
                self._get_symptom_normalizer_tool(),
                self._get_vital_validator_tool()
            ],
            llm=llm,
            verbose=True,
            allow_delegation=False
        )
    
    def _get_symptom_normalizer_tool(self) -> Tool:
        """Normalize symptoms to SNOMED CT codes."""
        return Tool(
            name="normalize_symptoms",
            func=self._normalize_symptoms,
            description="Convert patient descriptions to standard medical terms"
        )
    
    def _normalize_symptoms(self, description: str) -> dict:
        """Map colloquial terms to medical terminology."""
        # Example mappings for Indian context
        mappings = {
            "burning sensation in chest": "chest pain, burning quality",
            "gas problem": "dyspepsia, flatulence",
            "body pain": "myalgia, generalized",
            "loose motions": "diarrhea",
            "giddiness": "dizziness, vertigo"
        }
        # In production: Use PubMedBERT NER
        return {"normalized": description, "mappings_applied": []}
    
    def create_task(self, patient_input: str, vitals: dict) -> Task:
        return Task(
            description=f"""
            Analyze the patient's input and extract structured symptoms.
            
            Patient says: "{patient_input}"
            Vitals provided: {vitals}
            
            Extract:
            1. Primary complaint with severity (1-10 scale)
            2. All secondary symptoms mentioned
            3. Onset time and duration
            4. Aggravating factors (what makes it worse)
            5. Relieving factors (what makes it better)
            6. Associated symptoms (fever, nausea, etc.)
            
            Be thorough - patients often understate serious symptoms.
            """,
            expected_output="""
            {
                "primary_complaint": {
                    "symptom": "chest pain",
                    "severity": 8,
                    "quality": "radiating, crushing",
                    "location": "central chest to left arm"
                },
                "secondary_symptoms": [
                    {"symptom": "shortness of breath", "severity": 6},
                    {"symptom": "sweating", "severity": 7}
                ],
                "onset": "45 minutes ago",
                "duration": "continuous since onset",
                "aggravating_factors": ["exertion", "deep breathing"],
                "relieving_factors": ["rest - minimal relief"],
                "associated_symptoms": ["nausea", "anxiety"]
            }
            """,
            agent=self.agent
        )
```

### Agent 2: Medical Reasoner

```python
# agents/medical_reasoner.py
from crewai import Agent, Task
from langchain.vectorstores import FAISS
from langchain.embeddings import HuggingFaceEmbeddings

class MedicalReasonerAgent:
    """
    Purpose: Generate differential diagnosis with probability ranking
    
    Input: Structured symptoms + patient history
    Output: Ranked differential diagnoses + red flags
    """
    
    def __init__(self, llm, guidelines_path: str):
        # Load RAG for clinical guidelines
        embeddings = HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-MiniLM-L6-v2"
        )
        self.guidelines_db = FAISS.load_local(guidelines_path, embeddings)
        
        self.agent = Agent(
            role="Senior Emergency Physician",
            goal="Generate accurate differential diagnosis based on clinical evidence",
            backstory="""You are a senior emergency medicine physician trained 
            at AIIMS with 20 years of experience. You specialize in:
            - Tropical diseases endemic to India (dengue, malaria, TB, chikungunya)
            - Monsoon-related illnesses (leptospirosis, waterborne diseases)
            - Cardiac emergencies in Indian population (earlier onset than West)
            
            You follow ICMR guidelines and WHO protocols. You are particularly 
            vigilant about red-flag symptoms that require immediate escalation.""",
            tools=[
                self._get_rag_tool(),
                self._get_red_flag_checker()
            ],
            llm=llm,
            verbose=True,
            allow_delegation=False
        )
    
    def _get_rag_tool(self) -> Tool:
        """RAG over clinical guidelines."""
        def search_guidelines(query: str) -> str:
            docs = self.guidelines_db.similarity_search(query, k=5)
            return "\n\n".join([doc.page_content for doc in docs])
        
        return Tool(
            name="clinical_guidelines",
            func=search_guidelines,
            description="Search ICMR/WHO clinical guidelines for protocols"
        )
    
    def _get_red_flag_checker(self) -> Tool:
        """Check for red flag symptoms."""
        red_flags = {
            "cardiac": ["chest pain + diaphoresis", "crushing chest pain", 
                       "pain radiating to jaw/arm"],
            "stroke": ["sudden weakness one side", "facial droop", 
                      "speech difficulty", "worst headache of life"],
            "sepsis": ["fever + altered mental status", "fever + hypotension"],
            "anaphylaxis": ["airway swelling", "widespread rash + breathing difficulty"]
        }
        
        def check_red_flags(symptoms: str) -> list:
            found = []
            for category, flags in red_flags.items():
                for flag in flags:
                    if flag.lower() in symptoms.lower():
                        found.append({"category": category, "flag": flag})
            return found
        
        return Tool(
            name="red_flag_checker",
            func=check_red_flags,
            description="Check symptoms against red flag criteria"
        )
    
    def create_task(self, symptoms: dict, patient_history: dict) -> Task:
        return Task(
            description=f"""
            Based on the structured symptoms, generate differential diagnoses.
            
            Symptoms: {symptoms}
            Patient History: {patient_history}
            
            You MUST:
            1. Generate top 5 differential diagnoses ranked by probability
            2. For each, provide supporting evidence from the symptoms
            3. Identify ANY red flags that require immediate attention
            4. Reference relevant clinical guidelines
            5. Note any India-specific considerations (seasonal patterns, endemic diseases)
            
            CRITICAL: If cardiac, stroke, or sepsis red flags present, 
            these MUST be listed as primary differential regardless of other findings.
            """,
            expected_output="""
            {
                "differentials": [
                    {
                        "condition": "Acute Coronary Syndrome",
                        "probability": 0.78,
                        "icd_code": "I21.9",
                        "evidence": [
                            "Crushing chest pain radiating to left arm",
                            "Diaphoresis present",
                            "Risk factors: diabetes, hypertension, age >55"
                        ],
                        "guideline": "ICMR Chest Pain Protocol Section 3.2"
                    },
                    ...
                ],
                "red_flags": [
                    {
                        "category": "cardiac",
                        "flag": "chest pain with diaphoresis",
                        "action": "Immediate ECG, Troponin, Aspirin"
                    }
                ],
                "india_considerations": [
                    "CVD presents 10 years earlier in Indian population",
                    "High prevalence of diabetes increases cardiac risk"
                ]
            }
            """,
            agent=self.agent
        )
```

### Agent 3: Urgency Classifier

```python
# agents/urgency_classifier.py
from crewai import Agent, Task
import xgboost as xgb
import shap
import numpy as np

class UrgencyClassifierAgent:
    """
    Purpose: Assign ESI level with explainable confidence
    
    Input: Differential diagnoses + vitals
    Output: ESI level (1-5) + SHAP values + uncertainty
    """
    
    def __init__(self, llm, classifier_path: str):
        # Load trained XGBoost model
        self.classifier = xgb.XGBClassifier()
        self.classifier.load_model(classifier_path)
        self.explainer = shap.TreeExplainer(self.classifier)
        
        self.feature_names = [
            "age", "gender_male", "heart_rate", "systolic_bp", "diastolic_bp",
            "temperature", "spo2", "respiratory_rate", "pain_severity",
            "chest_pain", "shortness_breath", "altered_mental", "severe_pain",
            "high_fever", "trauma", "diabetes", "hypertension", "heart_disease",
            "copd", "cancer", "ambulance_arrival"
        ]
        
        self.agent = Agent(
            role="Triage Classification Specialist",
            goal="Assign accurate ESI level with transparent reasoning",
            backstory="""You implement the Emergency Severity Index (ESI) v4 
            protocol with modifications for Indian healthcare context. You 
            understand resource constraints in Indian hospitals and adjust 
            accordingly. You are trained to flag uncertain cases for human 
            review rather than making overconfident predictions.""",
            tools=[
                self._get_esi_classifier_tool(),
                self._get_shap_explainer_tool(),
                self._get_uncertainty_tool()
            ],
            llm=llm,
            verbose=True,
            allow_delegation=False
        )
    
    def _get_esi_classifier_tool(self) -> Tool:
        """XGBoost ESI classification."""
        def classify(features: dict) -> dict:
            X = self._prepare_features(features)
            proba = self.classifier.predict_proba(X)[0]
            predicted = np.argmax(proba)
            
            return {
                "esi_level": int(predicted) + 1,
                "confidence": float(proba[predicted]),
                "all_probabilities": {
                    f"ESI_{i+1}": float(p) for i, p in enumerate(proba)
                }
            }
        
        return Tool(
            name="esi_classifier",
            func=classify,
            description="Classify patient into ESI level 1-5"
        )
    
    def _get_shap_explainer_tool(self) -> Tool:
        """SHAP feature importance."""
        def explain(features: dict) -> dict:
            X = self._prepare_features(features)
            shap_values = self.explainer.shap_values(X)
            
            # Get values for predicted class
            predicted = self.classifier.predict(X)[0]
            if isinstance(shap_values, list):
                values = shap_values[predicted][0]
            else:
                values = shap_values[0]
            
            # Create sorted dict
            importance = {
                name: float(val) 
                for name, val in zip(self.feature_names, values)
            }
            sorted_importance = dict(sorted(
                importance.items(), 
                key=lambda x: abs(x[1]), 
                reverse=True
            ))
            
            return {
                "shap_values": sorted_importance,
                "base_value": float(self.explainer.expected_value[predicted] 
                    if isinstance(self.explainer.expected_value, list) 
                    else self.explainer.expected_value)
            }
        
        return Tool(
            name="shap_explainer",
            func=explain,
            description="Get SHAP feature importance for ESI classification"
        )
    
    def _get_uncertainty_tool(self) -> Tool:
        """Monte Carlo dropout for uncertainty."""
        def quantify_uncertainty(features: dict, n_samples: int = 50) -> dict:
            X = self._prepare_features(features)
            
            # Simplified: use prediction entropy as uncertainty proxy
            proba = self.classifier.predict_proba(X)[0]
            entropy = -np.sum(proba * np.log(proba + 1e-10))
            max_entropy = np.log(len(proba))  # Maximum possible entropy
            
            uncertainty = entropy / max_entropy
            
            return {
                "uncertainty_score": float(uncertainty),
                "needs_review": uncertainty > 0.5,  # High uncertainty threshold
                "confidence_band": [
                    float(np.argmax(proba)),
                    float(np.argmax(proba) + (1 if uncertainty > 0.3 else 0))
                ]
            }
        
        return Tool(
            name="uncertainty_quantifier",
            func=quantify_uncertainty,
            description="Quantify prediction uncertainty"
        )
    
    def _prepare_features(self, features: dict) -> np.ndarray:
        """Convert feature dict to model input."""
        X = np.zeros((1, len(self.feature_names)))
        for i, name in enumerate(self.feature_names):
            if name in features:
                X[0, i] = features[name]
        return X
    
    def create_task(self, differentials: dict, vitals: dict) -> Task:
        return Task(
            description=f"""
            Classify the patient's urgency using ESI v4 protocol.
            
            Differential Diagnoses: {differentials}
            Vitals: {vitals}
            
            Apply ESI v4 decision tree:
            - ESI 1: Immediate life-saving intervention needed
            - ESI 2: High-risk situation OR severe pain/distress
            - ESI 3: Many resources needed, stable vitals
            - ESI 4: One resource needed
            - ESI 5: No resources needed
            
            You MUST:
            1. Use the ESI classifier tool to get prediction
            2. Use SHAP explainer to get feature importances
            3. Use uncertainty quantifier to flag low-confidence cases
            4. Provide recommended department routing
            5. Estimate wait time based on urgency
            """,
            expected_output="""
            {
                "esi_level": 2,
                "confidence": 0.94,
                "uncertainty": {
                    "score": 0.12,
                    "needs_review": false
                },
                "shap_values": {
                    "chest_pain": 0.45,
                    "age": 0.30,
                    ...
                },
                "base_value": 3.2,
                "department": "CARDIOLOGY",
                "secondary_department": "EMERGENCY",
                "estimated_wait_minutes": 5,
                "rationale": "ESI 2 assigned due to high-risk cardiac presentation..."
            }
            """,
            agent=self.agent
        )
```

### Agent 4: Explainability Agent

```python
# agents/explainer.py
from crewai import Agent, Task

class ExplainabilityAgent:
    """
    Purpose: Generate human-readable explanations for patients and clinicians
    
    Input: All previous agent outputs
    Output: Patient summary + Clinician report + Visualizations
    """
    
    def __init__(self, llm):
        self.agent = Agent(
            role="Clinical Communication Specialist",
            goal="Translate AI reasoning into clear, actionable explanations",
            backstory="""You bridge the gap between AI systems and human 
            understanding. You can explain complex medical decisions in 
            simple terms for patients (including those with limited health 
            literacy) while also providing detailed technical explanations 
            for clinicians. You understand Indian cultural context and 
            communication norms.""",
            tools=[
                self._get_shap_visualizer(),
                self._get_reasoning_formatter(),
                self._get_multilingual_output()
            ],
            llm=llm,
            verbose=True,
            allow_delegation=False
        )
    
    def _get_shap_visualizer(self) -> Tool:
        """Generate SHAP plot data for frontend."""
        def prepare_visualization(shap_values: dict, base_value: float) -> dict:
            # Sort by absolute value
            sorted_items = sorted(
                shap_values.items(), 
                key=lambda x: abs(x[1]), 
                reverse=True
            )[:10]  # Top 10 features
            
            return {
                "bars": [
                    {
                        "feature": name,
                        "value": value,
                        "direction": "positive" if value > 0 else "negative",
                        "width_percent": abs(value) / max(abs(v) for _, v in sorted_items) * 100
                    }
                    for name, value in sorted_items
                ],
                "base_value": base_value,
                "final_value": base_value + sum(v for _, v in sorted_items)
            }
        
        return Tool(
            name="shap_visualizer",
            func=prepare_visualization,
            description="Prepare SHAP data for waterfall visualization"
        )
    
    def _get_reasoning_formatter(self) -> Tool:
        """Format reasoning chain for display."""
        def format_chain(agent_outputs: list) -> list:
            formatted = []
            for output in agent_outputs:
                formatted.append({
                    "agent": output["agent"],
                    "icon": {
                        "Symptom Collector": "🩺",
                        "Medical Reasoner": "🧠",
                        "Urgency Classifier": "⚡",
                        "Explainability": "💡"
                    }.get(output["agent"], "📋"),
                    "summary": output["summary"],
                    "details": output.get("details", []),
                    "confidence": output.get("confidence")
                })
            return formatted
        
        return Tool(
            name="reasoning_formatter",
            func=format_chain,
            description="Format agent reasoning for UI display"
        )
    
    def create_task(self, classification: dict, reasoning: list) -> Task:
        return Task(
            description=f"""
            Generate two explanations for the triage decision.
            
            Classification Result: {classification}
            Agent Reasoning: {reasoning}
            
            Create:
            1. PATIENT SUMMARY (Simple language, reassuring, max 100 words):
               - What urgency level they're assigned
               - Which department they'll go to
               - Approximate wait time
               - Key reason for this decision (in simple terms)
               
            2. CLINICIAN REPORT (Technical, detailed):
               - ESI level with confidence
               - Key SHAP contributing factors
               - Differential diagnoses considered
               - Red flags identified
               - Recommended immediate actions
               
            3. VISUALIZATION DATA:
               - Formatted SHAP waterfall data
               - Reasoning chain for UI
            """,
            expected_output="""
            {
                "patient_summary": "You have been assigned urgency level 2 (orange). 
                    A doctor will see you within 10 minutes. You will be taken to 
                    the Cardiology department. This is because your chest pain 
                    symptoms need quick evaluation to rule out heart problems.",
                
                "clinician_report": {
                    "esi_level": 2,
                    "confidence": "94%",
                    "key_factors": [
                        "Chest pain, radiating (+0.45)",
                        "Age 58 with cardiac risk factors (+0.30)",
                        "Associated diaphoresis (+0.22)"
                    ],
                    "differentials": ["ACS (78%)", "GERD (12%)", "Musculoskeletal (8%)"],
                    "red_flags": ["Radiating chest pain", "Diaphoresis"],
                    "actions": ["Immediate ECG", "Troponin", "Aspirin 325mg PO"]
                },
                
                "visualization": {
                    "shap_plot": {...},
                    "reasoning_chain": [...]
                }
            }
            """,
            agent=self.agent
        )
```

---

## 3.4 Pipeline Orchestration

```python
# services/triage_pipeline.py
from crewai import Crew, Process
from typing import Dict, Any, Optional

from agents.symptom_collector import SymptomCollectorAgent
from agents.medical_reasoner import MedicalReasonerAgent
from agents.urgency_classifier import UrgencyClassifierAgent
from agents.explainer import ExplainabilityAgent

class TriagePipeline:
    """
    Orchestrates the 4-agent triage pipeline using CrewAI.
    """
    
    def __init__(self, llm=None, classifier_path: str = "ml/esi_classifier.json",
                 guidelines_path: str = "ml/faiss_index"):
        # Initialize LLM (MedGemma or Claude)
        self.llm = llm or self._get_default_llm()
        
        # Initialize agents
        self.symptom_collector = SymptomCollectorAgent(self.llm)
        self.medical_reasoner = MedicalReasonerAgent(self.llm, guidelines_path)
        self.urgency_classifier = UrgencyClassifierAgent(self.llm, classifier_path)
        self.explainer = ExplainabilityAgent(self.llm)
    
    def _get_default_llm(self):
        """Get default LLM (Claude API for hackathon)."""
        from langchain_anthropic import ChatAnthropic
        
        return ChatAnthropic(
            model="claude-sonnet-4-20250514",
            temperature=0.3,
            max_tokens=2048
        )
    
    async def run(
        self, 
        symptoms: str, 
        vitals: Dict[str, Any],
        pre_existing: list = None,
        patient_history: Dict[str, Any] = None
    ) -> Dict[str, Any]:
        """
        Execute the full triage pipeline.
        
        Args:
            symptoms: Patient's symptom description (English)
            vitals: Dict with BP, HR, temp, SpO2, RR
            pre_existing: List of pre-existing conditions
            patient_history: ABDM records if available
            
        Returns:
            Complete triage result with ESI, SHAP, reasoning chain
        """
        pre_existing = pre_existing or []
        patient_history = patient_history or {}
        
        # Create tasks for each agent
        task1 = self.symptom_collector.create_task(symptoms, vitals)
        task2 = self.medical_reasoner.create_task(
            symptoms="{task1_output}",  # Placeholder
            patient_history=patient_history
        )
        task3 = self.urgency_classifier.create_task(
            differentials="{task2_output}",
            vitals=vitals
        )
        task4 = self.explainer.create_task(
            classification="{task3_output}",
            reasoning="{all_outputs}"
        )
        
        # Create crew with sequential process
        crew = Crew(
            agents=[
                self.symptom_collector.agent,
                self.medical_reasoner.agent,
                self.urgency_classifier.agent,
                self.explainer.agent
            ],
            tasks=[task1, task2, task3, task4],
            process=Process.sequential,
            verbose=True,
            memory=True  # Share context across agents
        )
        
        # Execute pipeline
        result = crew.kickoff(
            inputs={
                "symptoms": symptoms,
                "vitals": vitals,
                "pre_existing": pre_existing,
                "patient_history": patient_history
            }
        )
        
        # Parse and structure output
        return self._parse_result(result)
    
    def _parse_result(self, raw_result) -> Dict[str, Any]:
        """Parse CrewAI output into structured response."""
        # Extract from CrewAI output format
        # In production: proper JSON parsing
        return {
            "esi_level": raw_result.get("esi_level", 3),
            "confidence": raw_result.get("confidence", 0.8),
            "department": raw_result.get("department", "GENERAL"),
            "estimated_wait_minutes": raw_result.get("estimated_wait_minutes", 30),
            "reasoning_chain": raw_result.get("reasoning_chain", []),
            "shap_values": raw_result.get("shap_values", {}),
            "red_flags": raw_result.get("red_flags", []),
            "patient_summary": raw_result.get("patient_summary", ""),
            "clinician_report": raw_result.get("clinician_report", {})
        }
```

---

## 3.5 Federated Learning Design

### FL Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FEDERATED LEARNING ARCHITECTURE                        │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌────────────────────────────────────┐
                    │       AGGREGATION SERVER           │
                    │                                    │
                    │  ┌────────────────────────────┐   │
                    │  │     FedAvg Strategy        │   │
                    │  │                            │   │
                    │  │  • Collect model weights   │   │
                    │  │  • Weighted averaging      │   │
                    │  │  • Broadcast global model  │   │
                    │  └────────────────────────────┘   │
                    │                                    │
                    │  Config:                           │
                    │  • min_fit_clients: 3             │
                    │  • num_rounds: 10                 │
                    │  • fraction_fit: 1.0              │
                    │                                    │
                    └───────────────┬────────────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐
│    HOSPITAL A       │ │    HOSPITAL B       │ │    HOSPITAL C       │
│    (FL Client)      │ │    (FL Client)      │ │    (FL Client)      │
│                     │ │                     │ │                     │
│ ┌─────────────────┐ │ │ ┌─────────────────┐ │ │ ┌─────────────────┐ │
│ │   Local Data    │ │ │ │   Local Data    │ │ │ │   Local Data    │ │
│ │   (500 cases)   │ │ │ │   (800 cases)   │ │ │ │   (350 cases)   │ │
│ │                 │ │ │ │                 │ │ │ │                 │ │
│ │  NEVER LEAVES   │ │ │ │  NEVER LEAVES   │ │ │ │  NEVER LEAVES   │ │
│ └────────┬────────┘ │ │ └────────┬────────┘ │ │ └────────┬────────┘ │
│          │          │ │          │          │ │          │          │
│          ▼          │ │          ▼          │ │          ▼          │
│ ┌─────────────────┐ │ │ ┌─────────────────┐ │ │ ┌─────────────────┐ │
│ │  Local Training │ │ │ │  Local Training │ │ │ │  Local Training │ │
│ │  (3 epochs)     │ │ │ │  (3 epochs)     │ │ │ │  (3 epochs)     │ │
│ └────────┬────────┘ │ │ └────────┬────────┘ │ │ └────────┬────────┘ │
│          │          │ │          │          │ │          │          │
│          ▼          │ │          ▼          │ │          ▼          │
│ ┌─────────────────┐ │ │ ┌─────────────────┐ │ │ ┌─────────────────┐ │
│ │  Model Weights  │ │ │ │  Model Weights  │ │ │ │  Model Weights  │ │
│ │  (ONLY SHARED)  │──┼─┤│  (ONLY SHARED)  │──┼─┤│  (ONLY SHARED)  │ │
│ └─────────────────┘ │ │ └─────────────────┘ │ │ └─────────────────┘ │
│                     │ │                     │ │                     │
└─────────────────────┘ └─────────────────────┘ └─────────────────────┘
```

### FL Implementation

```python
# fl/server.py
import flwr as fl
from flwr.server.strategy import FedAvg
from typing import List, Tuple, Dict, Optional

def weighted_average(metrics: List[Tuple[int, Dict]]) -> Dict:
    """Aggregate metrics from clients weighted by dataset size."""
    total_examples = sum([n for n, _ in metrics])
    
    accuracies = [m["accuracy"] * n for n, m in metrics]
    precisions = [m.get("precision", 0) * n for n, m in metrics]
    recalls = [m.get("recall", 0) * n for n, m in metrics]
    
    return {
        "accuracy": sum(accuracies) / total_examples,
        "precision": sum(precisions) / total_examples,
        "recall": sum(recalls) / total_examples
    }


class KaniAIFLServer:
    """Federated Learning Server for KaniAI."""
    
    def __init__(
        self, 
        min_clients: int = 3,
        num_rounds: int = 10,
        fraction_fit: float = 1.0
    ):
        self.strategy = FedAvg(
            min_fit_clients=min_clients,
            min_available_clients=min_clients,
            min_evaluate_clients=min_clients,
            fraction_fit=fraction_fit,
            fraction_evaluate=1.0,
            evaluate_metrics_aggregation_fn=weighted_average,
            on_fit_config_fn=self._fit_config,
            on_evaluate_config_fn=self._evaluate_config
        )
        self.num_rounds = num_rounds
    
    def _fit_config(self, server_round: int) -> Dict:
        """Configuration for training round."""
        return {
            "server_round": server_round,
            "local_epochs": 3,
            "batch_size": 32,
            "learning_rate": 0.001 * (0.95 ** server_round)  # LR decay
        }
    
    def _evaluate_config(self, server_round: int) -> Dict:
        """Configuration for evaluation round."""
        return {
            "server_round": server_round
        }
    
    def start(self, server_address: str = "0.0.0.0:8080"):
        """Start the FL server."""
        fl.server.start_server(
            server_address=server_address,
            config=fl.server.ServerConfig(num_rounds=self.num_rounds),
            strategy=self.strategy
        )


# fl/client.py
import flwr as fl
import torch
import torch.nn as nn
from torch.utils.data import DataLoader
import numpy as np
from typing import Dict, List, Tuple

class TriageESIModel(nn.Module):
    """Simple neural network for ESI classification."""
    
    def __init__(self, input_dim: int = 21, hidden_dim: int = 64, num_classes: int = 5):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(hidden_dim, hidden_dim // 2),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(hidden_dim // 2, num_classes)
        )
    
    def forward(self, x):
        return self.network(x)


class HospitalFLClient(fl.client.NumPyClient):
    """Federated Learning client for a single hospital."""
    
    def __init__(
        self,
        hospital_id: str,
        model: TriageESIModel,
        train_loader: DataLoader,
        val_loader: DataLoader,
        device: str = "cpu"
    ):
        self.hospital_id = hospital_id
        self.model = model.to(device)
        self.train_loader = train_loader
        self.val_loader = val_loader
        self.device = device
    
    def get_parameters(self, config: Dict) -> List[np.ndarray]:
        """Return model parameters as NumPy arrays."""
        return [
            val.cpu().numpy() 
            for val in self.model.state_dict().values()
        ]
    
    def set_parameters(self, parameters: List[np.ndarray]) -> None:
        """Set model parameters from NumPy arrays."""
        state_dict = dict(zip(
            self.model.state_dict().keys(),
            [torch.tensor(p) for p in parameters]
        ))
        self.model.load_state_dict(state_dict, strict=True)
    
    def fit(
        self, 
        parameters: List[np.ndarray], 
        config: Dict
    ) -> Tuple[List[np.ndarray], int, Dict]:
        """Train model on local hospital data."""
        self.set_parameters(parameters)
        
        epochs = config.get("local_epochs", 3)
        lr = config.get("learning_rate", 0.001)
        
        self.model.train()
        optimizer = torch.optim.Adam(self.model.parameters(), lr=lr)
        criterion = nn.CrossEntropyLoss()
        
        total_loss = 0
        for epoch in range(epochs):
            epoch_loss = 0
            for batch in self.train_loader:
                features = batch["features"].to(self.device)
                labels = batch["labels"].to(self.device)
                
                optimizer.zero_grad()
                outputs = self.model(features)
                loss = criterion(outputs, labels)
                loss.backward()
                optimizer.step()
                
                epoch_loss += loss.item()
            
            total_loss += epoch_loss / len(self.train_loader)
        
        return (
            self.get_parameters(config),
            len(self.train_loader.dataset),
            {"loss": total_loss / epochs}
        )
    
    def evaluate(
        self, 
        parameters: List[np.ndarray], 
        config: Dict
    ) -> Tuple[float, int, Dict]:
        """Evaluate model on local validation data."""
        self.set_parameters(parameters)
        
        self.model.eval()
        criterion = nn.CrossEntropyLoss()
        
        total_loss = 0
        correct = 0
        total = 0
        
        with torch.no_grad():
            for batch in self.val_loader:
                features = batch["features"].to(self.device)
                labels = batch["labels"].to(self.device)
                
                outputs = self.model(features)
                loss = criterion(outputs, labels)
                
                total_loss += loss.item()
                _, predicted = torch.max(outputs, 1)
                total += labels.size(0)
                correct += (predicted == labels).sum().item()
        
        accuracy = correct / total
        avg_loss = total_loss / len(self.val_loader)
        
        return (
            float(avg_loss),
            len(self.val_loader.dataset),
            {"accuracy": accuracy}
        )


# fl/simulation.py
"""
Simulation script for hackathon demo.
Simulates 3-5 hospital nodes on a single machine.
"""
import flwr as fl
from flwr.simulation import start_simulation
from flwr.server.strategy import FedAvg

from fl.client import HospitalFLClient, TriageESIModel
from fl.data import load_partitioned_data


def create_client(cid: str) -> HospitalFLClient:
    """Create a client for simulated hospital."""
    hospital_id = f"hospital_{cid}"
    
    # Load partitioned data for this hospital
    train_loader, val_loader = load_partitioned_data(
        hospital_idx=int(cid),
        num_hospitals=5
    )
    
    # Create model
    model = TriageESIModel()
    
    return HospitalFLClient(
        hospital_id=hospital_id,
        model=model,
        train_loader=train_loader,
        val_loader=val_loader
    )


def run_simulation(num_hospitals: int = 5, num_rounds: int = 5):
    """Run FL simulation for demo."""
    
    history = start_simulation(
        client_fn=create_client,
        num_clients=num_hospitals,
        config=fl.server.ServerConfig(num_rounds=num_rounds),
        strategy=FedAvg(
            min_fit_clients=3,
            min_available_clients=3,
            fraction_fit=1.0,
            fraction_evaluate=1.0
        )
    )
    
    # Print results
    print("\n" + "="*50)
    print("FEDERATED LEARNING SIMULATION RESULTS")
    print("="*50)
    
    for round_num, (_, metrics) in enumerate(
        history.metrics_distributed.get("accuracy", [])
    ):
        print(f"Round {round_num + 1}: Global Accuracy = {metrics:.4f}")
    
    return history


if __name__ == "__main__":
    run_simulation()
```

---

## 3.6 Edge Deployment (ONNX)

```python
# ml/edge_export.py
"""
Export XGBoost ESI classifier to ONNX for browser inference.
"""
import xgboost as xgb
from skl2onnx import convert_sklearn
from skl2onnx.common.data_types import FloatTensorType
import onnx
from onnxruntime.quantization import quantize_dynamic, QuantType
import os


def export_esi_to_onnx(
    model_path: str = "ml/esi_classifier.json",
    output_path: str = "ml/esi_classifier.onnx",
    quantize: bool = True
):
    """
    Export XGBoost model to ONNX format.
    Optionally quantize to INT8 for smaller size.
    """
    # Load trained model
    model = xgb.XGBClassifier()
    model.load_model(model_path)
    
    # Define input shape (21 features)
    num_features = 21
    initial_type = [('input', FloatTensorType([None, num_features]))]
    
    # Convert to ONNX
    onnx_model = convert_sklearn(model, initial_types=initial_type)
    onnx.save_model(onnx_model, output_path)
    
    print(f"Saved ONNX model: {output_path}")
    print(f"Size: {os.path.getsize(output_path) / 1024:.1f} KB")
    
    if quantize:
        quantized_path = output_path.replace(".onnx", "_int8.onnx")
        
        quantize_dynamic(
            output_path,
            quantized_path,
            weight_type=QuantType.QUInt8
        )
        
        print(f"Saved quantized model: {quantized_path}")
        print(f"Size: {os.path.getsize(quantized_path) / 1024:.1f} KB")
        
        # Calculate compression
        original_size = os.path.getsize(output_path)
        quantized_size = os.path.getsize(quantized_path)
        reduction = (1 - quantized_size / original_size) * 100
        print(f"Size reduction: {reduction:.1f}%")
        
        return quantized_path
    
    return output_path


if __name__ == "__main__":
    export_esi_to_onnx()
```

### Browser Inference (TypeScript)

```typescript
// lib/edge-inference.ts
import * as ort from 'onnxruntime-web';

interface TriageFeatures {
  age: number;
  gender: 'M' | 'F';
  heartRate: number;
  systolicBP: number;
  diastolicBP: number;
  temperature: number;
  spo2: number;
  respiratoryRate: number;
  painSeverity: number;
  chestPain: boolean;
  shortnessBreath: boolean;
  alteredMental: boolean;
  severePain: boolean;
  highFever: boolean;
  trauma: boolean;
  diabetes: boolean;
  hypertension: boolean;
  heartDisease: boolean;
  copd: boolean;
  cancer: boolean;
  ambulanceArrival: boolean;
}

interface EdgeTriageResult {
  esiLevel: number;
  confidence: number;
  probabilities: Record<string, number>;
  offline: boolean;
}

export class EdgeTriageModel {
  private session: ort.InferenceSession | null = null;
  private modelLoaded: boolean = false;

  async load(): Promise<void> {
    try {
      this.session = await ort.InferenceSession.create(
        '/models/esi_classifier_int8.onnx',
        { executionProviders: ['wasm'] }
      );
      this.modelLoaded = true;
      console.log('Edge model loaded successfully');
    } catch (error) {
      console.error('Failed to load edge model:', error);
      throw error;
    }
  }

  isLoaded(): boolean {
    return this.modelLoaded;
  }

  private featuresToArray(features: TriageFeatures): Float32Array {
    return new Float32Array([
      features.age,
      features.gender === 'M' ? 1 : 0,
      features.heartRate,
      features.systolicBP,
      features.diastolicBP,
      features.temperature,
      features.spo2,
      features.respiratoryRate,
      features.painSeverity,
      features.chestPain ? 1 : 0,
      features.shortnessBreath ? 1 : 0,
      features.alteredMental ? 1 : 0,
      features.severePain ? 1 : 0,
      features.highFever ? 1 : 0,
      features.trauma ? 1 : 0,
      features.diabetes ? 1 : 0,
      features.hypertension ? 1 : 0,
      features.heartDisease ? 1 : 0,
      features.copd ? 1 : 0,
      features.cancer ? 1 : 0,
      features.ambulanceArrival ? 1 : 0
    ]);
  }

  async predict(features: TriageFeatures): Promise<EdgeTriageResult> {
    if (!this.session) {
      throw new Error('Model not loaded. Call load() first.');
    }

    const inputArray = this.featuresToArray(features);
    const tensor = new ort.Tensor('float32', inputArray, [1, 21]);

    const results = await this.session.run({ input: tensor });
    const outputData = results.probabilities.data as Float32Array;

    const probabilities = Array.from(outputData);
    const maxIdx = probabilities.indexOf(Math.max(...probabilities));

    return {
      esiLevel: maxIdx + 1,
      confidence: probabilities[maxIdx],
      probabilities: {
        ESI_1: probabilities[0],
        ESI_2: probabilities[1],
        ESI_3: probabilities[2],
        ESI_4: probabilities[3],
        ESI_5: probabilities[4]
      },
      offline: true
    };
  }
}

// Singleton instance
export const edgeModel = new EdgeTriageModel();
```

---

## 3.7 Model Training Data Schema

### Synthetic Data Generation

```python
# ml/data_generator.py
"""
Generate synthetic training data for ESI classifier.
Based on realistic distributions from Indian healthcare data.
"""
import numpy as np
import pandas as pd
from faker import Faker
from typing import Tuple

fake = Faker('en_IN')

class SyntheticTriageDataGenerator:
    """Generate synthetic triage data for model training."""
    
    def __init__(self, seed: int = 42):
        np.random.seed(seed)
        self.seed = seed
        
        # ESI distribution based on typical Indian ED
        self.esi_distribution = {
            1: 0.03,   # 3% immediate
            2: 0.12,   # 12% emergent
            3: 0.35,   # 35% urgent
            4: 0.38,   # 38% less urgent
            5: 0.12    # 12% non-urgent
        }
        
        # Symptom profiles per ESI level
        self.esi_profiles = {
            1: {  # Immediate
                "chest_pain_prob": 0.6,
                "altered_mental_prob": 0.4,
                "severe_pain_prob": 0.3,
                "trauma_prob": 0.3,
                "mean_hr": 110, "std_hr": 20,
                "mean_spo2": 88, "std_spo2": 5,
            },
            2: {  # Emergent
                "chest_pain_prob": 0.5,
                "altered_mental_prob": 0.1,
                "severe_pain_prob": 0.4,
                "trauma_prob": 0.2,
                "mean_hr": 100, "std_hr": 15,
                "mean_spo2": 93, "std_spo2": 3,
            },
            3: {  # Urgent
                "chest_pain_prob": 0.2,
                "altered_mental_prob": 0.02,
                "severe_pain_prob": 0.3,
                "trauma_prob": 0.1,
                "mean_hr": 85, "std_hr": 12,
                "mean_spo2": 96, "std_spo2": 2,
            },
            4: {  # Less Urgent
                "chest_pain_prob": 0.05,
                "altered_mental_prob": 0.01,
                "severe_pain_prob": 0.1,
                "trauma_prob": 0.05,
                "mean_hr": 78, "std_hr": 10,
                "mean_spo2": 98, "std_spo2": 1,
            },
            5: {  # Non-Urgent
                "chest_pain_prob": 0.02,
                "altered_mental_prob": 0.0,
                "severe_pain_prob": 0.02,
                "trauma_prob": 0.02,
                "mean_hr": 72, "std_hr": 8,
                "mean_spo2": 99, "std_spo2": 1,
            }
        }
    
    def generate(self, n_samples: int = 10000) -> pd.DataFrame:
        """Generate n_samples of synthetic triage data."""
        
        records = []
        
        for _ in range(n_samples):
            # Sample ESI level
            esi = np.random.choice(
                list(self.esi_distribution.keys()),
                p=list(self.esi_distribution.values())
            )
            profile = self.esi_profiles[esi]
            
            # Demographics
            age = int(np.clip(np.random.normal(45, 20), 1, 95))
            gender = np.random.choice(['M', 'F'], p=[0.55, 0.45])
            
            # Vitals based on ESI profile
            heart_rate = int(np.clip(
                np.random.normal(profile["mean_hr"], profile["std_hr"]),
                40, 180
            ))
            spo2 = int(np.clip(
                np.random.normal(profile["mean_spo2"], profile["std_spo2"]),
                70, 100
            ))
            systolic_bp = int(np.clip(np.random.normal(125, 20), 70, 200))
            diastolic_bp = int(np.clip(np.random.normal(80, 12), 40, 120))
            temperature = round(np.clip(np.random.normal(37.0, 0.8), 35, 42), 1)
            respiratory_rate = int(np.clip(np.random.normal(16, 4), 8, 40))
            
            # Symptoms based on ESI profile
            chest_pain = int(np.random.random() < profile["chest_pain_prob"])
            altered_mental = int(np.random.random() < profile["altered_mental_prob"])
            severe_pain = int(np.random.random() < profile["severe_pain_prob"])
            trauma = int(np.random.random() < profile["trauma_prob"])
            shortness_breath = int(np.random.random() < (profile["chest_pain_prob"] * 0.7))
            high_fever = int(temperature > 38.5)
            
            # Pain severity
            if severe_pain or esi <= 2:
                pain_severity = np.random.randint(7, 11)
            elif esi == 3:
                pain_severity = np.random.randint(4, 8)
            else:
                pain_severity = np.random.randint(1, 5)
            
            # Comorbidities (higher in older patients)
            age_factor = min(age / 60, 1)
            diabetes = int(np.random.random() < (0.15 * age_factor))
            hypertension = int(np.random.random() < (0.25 * age_factor))
            heart_disease = int(np.random.random() < (0.1 * age_factor))
            copd = int(np.random.random() < (0.05 * age_factor))
            cancer = int(np.random.random() < (0.02 * age_factor))
            
            # Arrival mode
            ambulance_arrival = int(esi <= 2 and np.random.random() < 0.6)
            
            records.append({
                "patient_id": fake.uuid4()[:8],
                "age": age,
                "gender": gender,
                "gender_male": 1 if gender == 'M' else 0,
                "heart_rate": heart_rate,
                "systolic_bp": systolic_bp,
                "diastolic_bp": diastolic_bp,
                "temperature": temperature,
                "spo2": spo2,
                "respiratory_rate": respiratory_rate,
                "pain_severity": pain_severity,
                "chest_pain": chest_pain,
                "shortness_breath": shortness_breath,
                "altered_mental": altered_mental,
                "severe_pain": severe_pain,
                "high_fever": high_fever,
                "trauma": trauma,
                "diabetes": diabetes,
                "hypertension": hypertension,
                "heart_disease": heart_disease,
                "copd": copd,
                "cancer": cancer,
                "ambulance_arrival": ambulance_arrival,
                "esi_level": esi
            })
        
        return pd.DataFrame(records)
    
    def split_data(
        self, 
        df: pd.DataFrame, 
        train_ratio: float = 0.7,
        val_ratio: float = 0.15
    ) -> Tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame]:
        """Split data into train/val/test sets."""
        n = len(df)
        train_end = int(n * train_ratio)
        val_end = int(n * (train_ratio + val_ratio))
        
        df = df.sample(frac=1, random_state=self.seed).reset_index(drop=True)
        
        return (
            df[:train_end],
            df[train_end:val_end],
            df[val_end:]
        )


if __name__ == "__main__":
    generator = SyntheticTriageDataGenerator()
    data = generator.generate(n_samples=10000)
    
    train, val, test = generator.split_data(data)
    
    print(f"Train: {len(train)}, Val: {len(val)}, Test: {len(test)}")
    print(f"\nESI Distribution:")
    print(data['esi_level'].value_counts(normalize=True).sort_index())
    
    # Save datasets
    train.to_csv("ml/data/train.csv", index=False)
    val.to_csv("ml/data/val.csv", index=False)
    test.to_csv("ml/data/test.csv", index=False)
```

---

# Summary: Complete System Design

## Quick Reference Tables

### Frontend Pages
| Page | Route | Main Components | API Calls |
|------|-------|-----------------|-----------|
| Queue | `/` | QueueList, StatsRow, DepartmentFilter | GET /api/queue, WS /ws/queue |
| Triage | `/triage` | VoiceRecorder, VitalInputForm, ABHAInput | POST /api/triage/voice, /abdm/* |
| Patient | `/patient/[id]` | ESIResultCard, SHAPWaterfall, ReasoningChain | GET /api/patient/{id} |
| Admin | `/admin` | MetricsGrid, Charts, FLStatusCard | GET /api/admin/* |

### Backend Endpoints
| Endpoint | Method | Purpose | Response |
|----------|--------|---------|----------|
| /api/triage/voice | POST | Voice triage | TriageResult + Transcription |
| /api/triage/text | POST | Text triage | TriageResult |
| /api/queue | GET | Patient queue | Queue + Stats |
| /ws/queue | WS | Real-time updates | Queue events |
| /api/patient/{id} | GET | Patient details | Full patient record |
| /api/abdm/lookup | POST | ABHA verify | Patient info |
| /api/admin/metrics | GET | Analytics | Dashboard data |

### ML Models
| Model | Purpose | Input | Output | Size |
|-------|---------|-------|--------|------|
| Whisper | ASR | Audio | Text + Language | 1.5GB |
| MedGemma/Claude | Reasoning | Text | Differential | 8GB/API |
| XGBoost | ESI | 21 features | ESI 1-5 + Proba | <1MB |
| SHAP | Explain | Features + Model | Feature importance | N/A |

### Agent Pipeline
| Agent | Role | Tools | Output |
|-------|------|-------|--------|
| 1. Symptom Collector | Extract symptoms | NER, Normalizer | Structured symptoms |
| 2. Medical Reasoner | Differential Dx | RAG, PubMed | Ranked diagnoses |
| 3. Urgency Classifier | ESI assignment | XGBoost, SHAP | ESI + confidence |
| 4. Explainer | Generate explanations | Visualizer | Patient/Clinician reports |

---

**Document Complete. Ready for implementation!** 🚀