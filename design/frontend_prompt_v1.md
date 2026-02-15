Create a complete mobile-first Progressive Web App for **KaniAI India** - an AI-powered patient triage system for Indian hospitals. The app should be optimized for mobile viewport (375px width) but responsive. Use Next.js 14 App Router, TypeScript, Tailwind CSS, and shadcn/ui components.

## DESIGN PHILOSOPHY

**This is a hospital triage app used by busy healthcare workers in Indian Primary Health Centres (PHCs). Design must be:**

1. **Mobile-First**: Optimized for one-handed operation on phones (most PHC workers use mobile devices)
2. **High Contrast**: Readable in bright hospital lighting and outdoors
3. **Minimal Cognitive Load**: Healthcare workers are stressed and multitasking - every interaction should be obvious
4. **Voice-Primary**: Large tap targets for voice recording since many patients are illiterate
5. **Color-Coded Urgency**: ESI levels must be instantly recognizable from across a room
6. **India-Specific**: Support for Indian names, ABHA IDs, and RTL-friendly for future language support
7. **Accessible**: WCAG AA compliant, works for colorblind users (use patterns + colors)
8. **Fast**: Skeleton loaders, optimistic updates, minimal animations that don't slow perception
9. **Offline-Aware**: Clear indicators when offline, graceful degradation

## COLOR SYSTEM

Use this exact ESI (Emergency Severity Index) color system throughout the app:

```
ESI 1 (Immediate/Resuscitation): bg-red-600 (#DC2626) - Pulsing animation
ESI 2 (Emergent): bg-orange-500 (#F97316) 
ESI 3 (Urgent): bg-yellow-500 (#EAB308)
ESI 4 (Less Urgent): bg-green-500 (#22C55E)
ESI 5 (Non-Urgent): bg-blue-500 (#3B82F6)
```

Primary brand color: Teal/Cyan (#0D9488 or teal-600)
Background: slate-50 for light, slate-900 for dark mode
Cards: white with subtle shadow

## APP STRUCTURE

Create these 4 main pages with shared layout:

```
app/
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Queue Dashboard (Home)
├── triage/
│   └── page.tsx        # New Patient Triage
├── patient/
│   └── [id]/
│       └── page.tsx    # Patient Detail & Results  
└── admin/
    └── page.tsx        # Admin Analytics (simplified)
```

---

## PAGE 1: QUEUE DASHBOARD (Home Page - `/`)

**Purpose**: Real-time view of all patients waiting for care. This is the "command center" for triage staff.

### Layout Structure:

```
┌─────────────────────────────────────────┐
│ HEADER                                  │
│ "KaniAI" logo    [Offline] [Settings] │
├─────────────────────────────────────────┤
│                                         │
│ STATS BAR (horizontal scroll)           │
│ ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐│
│ │  23   │ │ 12min │ │   4   │ │  91%  ││
│ │Waiting│ │AvgWait│ │Critical│ │Triaged││
│ └───────┘ └───────┘ └───────┘ └───────┘│
│                                         │
│ DEPARTMENT FILTER TABS                  │
│ [All] [Emergency] [Cardio] [General]... │
│                                         │
│ PATIENT QUEUE (scrollable list)         │
│ ┌─────────────────────────────────────┐ │
│ │🔴 ESI 1 │ Ramesh Kumar      │ 0min │ │
│ │ M, 62   │ Cardiac Arrest    │ →    │ │
│ └─────────────────────────────────────┘ │
│ ┌─────────────────────────────────────┐ │
│ │🟠 ESI 2 │ Priya Sharma      │ 5min │ │
│ │ F, 45   │ Chest Pain        │ →    │ │
│ └─────────────────────────────────────┘ │
│ ┌─────────────────────────────────────┐ │
│ │🟡 ESI 3 │ Amit Patel        │ 12min│ │
│ │ M, 28   │ High Fever        │ →    │ │
│ └─────────────────────────────────────┘ │
│ ... more patients ...                   │
│                                         │
├─────────────────────────────────────────┤
│ BOTTOM NAVIGATION                       │
│ [🏠 Queue]  [➕ New Triage]  [📊 Admin] │
└─────────────────────────────────────────┘
```

### Components Needed:

1. **Header**: 
   - KaniAI logo (stylized medical cross + AI symbol)
   - Offline indicator badge (shows when no connection)
   - Settings gear icon

2. **StatsBar**: Horizontal scrollable row of stat cards
   - Each card: large number on top, label below
   - Cards: "Waiting", "Avg Wait", "Critical" (ESI 1-2 count), "Triaged Today"
   - Use subtle background colors to differentiate

3. **DepartmentTabs**: Horizontal scrollable filter chips
   - "All" (default selected), "Emergency", "Cardiology", "General Medicine", "Neurology", "Pediatrics"
   - Selected state: filled teal, unselected: outlined gray
   - Show count badge on each (e.g., "Emergency (8)")

4. **QueueList**: Virtualized/scrollable list of patient cards
   - Pull-to-refresh functionality
   - Empty state: illustration + "No patients in queue"
   - Loading state: skeleton cards

5. **QueueCard**: Individual patient in queue
   - Left: Large colored ESI badge (circle with number, colored by level)
   - Middle: Patient name (bold), Age/Gender below, Chief complaint, Department tag
   - Right: Wait time, chevron arrow
   - ESI 1 cards should have subtle pulsing border animation
   - Tap navigates to patient detail page
   - Swipe actions: "Call Patient" (left swipe), "Mark Seen" (right swipe)

6. **BottomNav**: Fixed bottom navigation
   - 3 items: Queue (home icon), New Triage (plus in circle, larger/prominent), Admin (chart icon)
   - Active state: teal fill + label, Inactive: gray
   - "New Triage" button should be elevated/prominent (FAB style)

### Interactions:
- Tapping a patient card → navigates to `/patient/[id]`
- Tapping "New Triage" → navigates to `/triage`
- Pull down to refresh queue
- Tabs filter the queue in real-time
- Stats update in real-time (simulate with state)

---

## PAGE 2: NEW PATIENT TRIAGE (`/triage`)

**Purpose**: Capture patient symptoms via voice or text, collect vitals, and run AI triage. This is the core workflow.

### Layout Structure (Multi-step Form):

```
┌─────────────────────────────────────────┐
│ HEADER                                  │
│ ← Back          New Triage      Step 1/4│
├─────────────────────────────────────────┤
│                                         │
│ PROGRESS INDICATOR                      │
│ [●━━━━━━━━○━━━━━━━━○━━━━━━━━○]          │
│  Patient    Vitals   Symptoms   Review  │
│                                         │
│ ─────────────────────────────────────── │
│                                         │
│ STEP 1: PATIENT IDENTIFICATION          │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ABHA ID (Optional)                  │ │
│ │ ┌─────────────────────────┐ [Verify]│ │
│ │ │ 91-1234-5678-9012       │         │ │
│ │ └─────────────────────────┘         │ │
│ │                                     │ │
│ │ ✓ Verified: Raj Kumar, M, 58       │ │
│ │   Diabetic, Hypertensive           │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ─── OR Enter Manually ───               │
│                                         │
│ Name (Optional)                         │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Age *              Gender *             │
│ ┌──────────┐       ┌──────────────────┐ │
│ │ 58       │       │ Male ▼           │ │
│ └──────────┘       └──────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │            [ NEXT → ]               │ │
│ └─────────────────────────────────────┘ │
│                                         │
├─────────────────────────────────────────┤
│ BOTTOM NAVIGATION                       │
└─────────────────────────────────────────┘
```

### Step 1: Patient Identification

Components:
- **ABHAInput**: Text input with formatting (XX-XXXX-XXXX-XXXX pattern)
  - "Verify" button that shows loading spinner then success/error
  - On success: Show green card with patient name, age, gender, conditions
  - On error: Show red error message
  
- **ManualInputSection**: Collapsible "OR Enter Manually" divider
  - Name input (optional)
  - Age input (number, required)
  - Gender select (Male/Female/Other, required)

### Step 2: Vital Signs

```
┌─────────────────────────────────────────┐
│ STEP 2: VITAL SIGNS                     │
│                                         │
│ Record the patient's current vitals     │
│                                         │
│ Blood Pressure *                        │
│ ┌────────────┐  /  ┌────────────┐       │
│ │ Systolic   │     │ Diastolic  │       │
│ │    150     │     │    95      │       │
│ └────────────┘     └────────────┘       │
│                    mmHg                 │
│                                         │
│ Heart Rate *           SpO2 *           │
│ ┌────────────────┐   ┌────────────────┐ │
│ │      105       │   │      94        │ │
│ │     bpm        │   │      %         │ │
│ └────────────────┘   └────────────────┘ │
│                                         │
│ Temperature *         Resp Rate         │
│ ┌────────────────┐   ┌────────────────┐ │
│ │     37.2       │   │      22        │ │
│ │     °C         │   │    /min        │ │
│ └────────────────┘   └────────────────┘ │
│                                         │
│ ⚠️ Abnormal values highlighted:         │
│ • SpO2 94% is below normal (>95%)       │
│ • Heart rate elevated                   │
│                                         │
│ ┌───────────────┐ ┌───────────────────┐ │
│ │   ← BACK      │ │      NEXT →       │ │
│ └───────────────┘ └───────────────────┘ │
└─────────────────────────────────────────┘
```

Components:
- **VitalInputGrid**: 2-column grid of vital inputs
- **VitalInput**: Specialized input for each vital type
  - Large touch-friendly number input
  - Unit label below
  - Normal range indicator
  - Turns red/yellow if abnormal value detected
  - Quick increment/decrement buttons (+ and -)

- **AbnormalAlert**: Yellow/orange alert box listing any concerning values

### Step 3: Symptoms (VOICE PRIMARY - Most Important Step)

```
┌─────────────────────────────────────────┐
│ STEP 3: SYMPTOMS                        │
│                                         │
│ How is the patient feeling?             │
│ Describe all symptoms in detail.        │
│                                         │
│ Language                                │
│ ┌─────────────────────────────────────┐ │
│ │  🇮🇳 हिंदी (Hindi)              ▼   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │                                     │ │
│ │         ┌───────────────┐           │ │
│ │         │               │           │ │
│ │         │      🎤       │           │ │
│ │         │               │           │ │
│ │         │  TAP TO SPEAK │           │ │
│ │         └───────────────┘           │ │
│ │                                     │ │
│ │    ~~~~~~~~~~~~~~~~~~~~~~~~~~~      │ │
│ │    (Audio waveform appears here)    │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ─── Or type symptoms ───                │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Type symptoms here...               │ │
│ │                                     │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ TRANSCRIPTION:                          │
│ ┌─────────────────────────────────────┐ │
│ │ "मुझे सीने में तेज दर्द है, बाएं हाथ   │ │
│ │  में जा रहा है"                      │ │
│ │                                     │ │
│ │ Translation:                        │ │
│ │ "I have severe chest pain radiating │ │
│ │  to my left arm"                    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ PRE-EXISTING CONDITIONS                 │
│ (Select all that apply)                 │
│                                         │
│ ┌────────┐ ┌────────────┐ ┌──────────┐ │
│ │✓Diabetes│ │✓Hypertension│ │ Heart   │ │
│ └────────┘ └────────────┘ └──────────┘ │
│ ┌────────┐ ┌────────┐ ┌──────────────┐ │
│ │ COPD   │ │ Cancer │ │Kidney Disease│ │
│ └────────┘ └────────┘ └──────────────┘ │
│                                         │
│ ┌───────────────┐ ┌───────────────────┐ │
│ │   ← BACK      │ │   🚀 RUN TRIAGE   │ │
│ └───────────────┘ └───────────────────┘ │
└─────────────────────────────────────────┘
```

Components:

- **LanguageSelector**: Dropdown with flag icons
  - Options: Hindi (default), English, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi
  - Show native script name + English name

- **VoiceRecorder**: LARGE, prominent voice recording interface
  - Idle state: Large microphone icon with "TAP TO SPEAK" label
  - Recording state: Pulsing red border, animated waveform, "RECORDING..." label, timer showing duration
  - Processing state: Spinning loader, "Processing..."
  - Done state: Checkmark, audio playback mini-player
  - Tap to start, tap again to stop
  - Should be the PRIMARY, most visually prominent element on this page

- **AudioWaveform**: Real-time waveform visualization during recording
  - Animated bars that respond to audio level
  - Use teal color for waveform

- **TextFallback**: Collapsible textarea for manual symptom entry
  - "Or type symptoms" divider above
  - Multiline textarea
  - Character count

- **TranscriptionCard**: Shows voice transcription result
  - Original text in detected language
  - "Translation:" label with English translation below
  - Confidence indicator (small)
  - "Re-record" button to try again

- **ConditionChips**: Toggleable chip/tag grid for pre-existing conditions
  - Common conditions: Diabetes, Hypertension, Heart Disease, COPD, Cancer, Kidney Disease, Liver Disease, Asthma, Thyroid, None
  - Selected chips: filled teal
  - Unselected: outlined gray
  - From ABHA: pre-selected with small "From ABHA" badge

- **TriageButton**: Large, prominent "RUN TRIAGE" button
  - Teal/green gradient
  - Rocket or brain icon
  - Loading state: spinner + "Analyzing symptoms..."

### Step 4: Processing & Results (Shown after triage completes)

```
┌─────────────────────────────────────────┐
│                                         │
│         ┌───────────────────┐           │
│         │    ⚡ ANALYZING   │           │
│         │                   │           │
│         │   ████████░░░░    │           │
│         │                   │           │
│         │  Collecting       │           │
│         │  symptoms...      │           │
│         └───────────────────┘           │
│                                         │
│  Step 1: Extracting symptoms... ✓       │
│  Step 2: Medical reasoning...   ✓       │
│  Step 3: Classifying urgency... ◐       │
│  Step 4: Generating explanation...      │
│                                         │
└─────────────────────────────────────────┘
```

Then transitions to results (navigates to `/patient/[id]`).

Components:
- **ProcessingOverlay**: Full-screen loading overlay
  - Animated progress bar
  - Step-by-step status showing the 4 AI agents working
  - Each step shows: pending (gray), processing (spinning), complete (green check)
  - Estimated time remaining

---

## PAGE 3: PATIENT DETAIL & RESULTS (`/patient/[id]`)

**Purpose**: Display complete triage results with explainability. Used by both triage staff and doctors.

### Layout Structure:

```
┌─────────────────────────────────────────┐
│ HEADER                                  │
│ ← Back to Queue       Patient Details   │
├─────────────────────────────────────────┤
│                                         │
│ PATIENT INFO CARD                       │
│ ┌─────────────────────────────────────┐ │
│ │ 👤 RAJ KUMAR                   M,58 │ │
│ │ ABHA: 91-1234-5678-9012             │ │
│ │ Arrived: 10:30 AM │ Wait: 5min │ #2 │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ESI RESULT CARD (Large, prominent)      │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │      ┌─────────────────────┐        │ │
│ │      │                     │        │ │
│ │      │    ESI LEVEL 2      │        │ │
│ │      │    ████████████░░   │        │ │
│ │      │    EMERGENT         │        │ │
│ │      │                     │        │ │
│ │      │  Confidence: 94%    │        │ │
│ │      └─────────────────────┘        │ │
│ │                                     │ │
│ │  📍 DEPARTMENT: CARDIOLOGY          │ │
│ │  ⏱️ ESTIMATED WAIT: ~5 minutes      │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ⚠️ RED FLAGS                            │
│ ┌─────────────────────────────────────┐ │
│ │ • Radiating chest pain (ACS pattern)│ │
│ │ • Diaphoresis present               │ │
│ │ • Age >55 with cardiac risk factors │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 📊 WHY THIS DECISION                    │
│ (Expandable SHAP Explanation)           │
│ ┌─────────────────────────────────────┐ │
│ │ Contributing Factors:               │ │
│ │                                     │ │
│ │ Chest pain      ████████████ +0.45  │ │
│ │ Age > 55        ████████     +0.30  │ │
│ │ Dyspnea         ██████       +0.25  │ │
│ │ Sweating        █████        +0.22  │ │
│ │ Diabetes        ████         +0.18  │ │
│ │ Hypertension    ███          +0.15  │ │
│ │                                     │ │
│ │ Base → Final: 3.2 → 2.0 (ESI 2)    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 🔗 AI REASONING CHAIN                   │
│ (Collapsible sections)                  │
│ ┌─────────────────────────────────────┐ │
│ │ ▼ Agent 1: Symptom Collector        │ │
│ │   "Extracted: chest pain (8/10),    │ │
│ │    radiating to left arm..."        │ │
│ ├─────────────────────────────────────┤ │
│ │ ▶ Agent 2: Medical Reasoner         │ │
│ ├─────────────────────────────────────┤ │
│ │ ▶ Agent 3: Urgency Classifier       │ │
│ ├─────────────────────────────────────┤ │
│ │ ▶ Agent 4: Recommendations          │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 💊 RECORDED VITALS                      │
│ ┌─────────────────────────────────────┐ │
│ │ BP: 150/95  HR: 105   Temp: 37.2°C │ │
│ │ SpO2: 94%   RR: 22/min             │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ACTION BUTTONS                          │
│ ┌─────────┐ ┌─────────┐ ┌─────────────┐│
│ │📞 Call  │ │✓ Seen   │ │🔄 Re-triage ││
│ │ Patient │ │         │ │             ││
│ └─────────┘ └─────────┘ └─────────────┘│
│                                         │
├─────────────────────────────────────────┤
│ BOTTOM NAVIGATION                       │
└─────────────────────────────────────────┘
```

### Components:

1. **PatientInfoCard**: Compact patient header
   - Avatar placeholder or initials
   - Name (large, bold), Age/Gender
   - ABHA ID (if available) with copy button
   - Arrival time, current wait time, queue position

2. **ESIResultCard**: THE most important element - large, unmissable
   - Huge ESI level number (like "2")
   - Full-width colored background matching ESI level
   - Progress bar showing confidence (filled portion)
   - "EMERGENT" / "IMMEDIATE" / etc. text label
   - Department recommendation with icon
   - Estimated wait time
   - For ESI 1: Add pulsing animation and "IMMEDIATE ATTENTION REQUIRED" banner

3. **RedFlagsAlert**: Critical warning section
   - Red/orange left border
   - Warning triangle icon
   - Bullet list of concerning findings
   - Only shows if red flags exist
   - Prominent but not overwhelming

4. **SHAPExplanation**: Visual explanation of AI decision
   - Expandable/collapsible section
   - Horizontal bar chart showing feature importance
   - Each bar: feature name, colored bar (teal for positive, red for negative), numeric value
   - Bars sorted by absolute importance
   - "Base → Final" calculation shown at bottom
   - "ℹ️" icon with tooltip explaining SHAP

5. **ReasoningChain**: Accordion of 4 AI agent steps
   - Each section: Agent name with icon, expandable
   - When expanded: shows the agent's reasoning/output
   - Visual connector line between agents (like a flowchart)
   - Agent icons: 🩺 (collector), 🧠 (reasoner), ⚡ (classifier), 💡 (explainer)

6. **VitalsDisplay**: Compact vital signs grid
   - 2x3 or 3x2 grid
   - Each vital: label, value, unit
   - Abnormal values highlighted in red/yellow

7. **ActionButtonRow**: Bottom action buttons
   - "Call Patient": Phone icon, initiates alert/sound
   - "Mark as Seen": Check icon, updates status, shows confirmation
   - "Re-triage": Refresh icon, opens confirmation modal then re-runs

---

## PAGE 4: ADMIN DASHBOARD (`/admin`)

**Purpose**: Analytics overview and system status. Simplified for hackathon.

### Layout Structure:

```
┌─────────────────────────────────────────┐
│ HEADER                                  │
│ KaniAI Admin           [Date Picker]  │
├─────────────────────────────────────────┤
│                                         │
│ TODAY'S METRICS                         │
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────┐│
│ │  156   │ │  12m   │ │  91%   │ │ 8  ││
│ │Triaged │ │AvgWait │ │Accuracy│ │Crit││
│ │ +23%↑  │ │ -8m ↓  │ │ +2% ↑  │ │    ││
│ └────────┘ └────────┘ └────────┘ └────┘│
│                                         │
│ 📈 HOURLY THROUGHPUT                    │
│ ┌─────────────────────────────────────┐ │
│ │      ╭──╮                           │ │
│ │   ╭──╯  ╰──╮     ╭──╮               │ │
│ │ ──╯        ╰─────╯  ╰──             │ │
│ │ 8AM 9  10  11  12  1PM 2  3  4PM   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ESI DISTRIBUTION        DEPT LOAD       │
│ ┌─────────────────┐ ┌─────────────────┐ │
│ │   (Pie Chart)   │ │ Emergency ████  │ │
│ │   ESI 1: 3%     │ │ Cardio    ███   │ │
│ │   ESI 2: 12%    │ │ General   █████ │ │
│ │   ESI 3: 35%    │ │ Neuro     █     │ │
│ │   ESI 4: 38%    │ │                 │ │
│ │   ESI 5: 12%    │ │                 │ │
│ └─────────────────┘ └─────────────────┘ │
│                                         │
│ 🤖 AI SYSTEM STATUS                     │
│ ┌─────────────────────────────────────┐ │
│ │ Whisper ASR:    ✅ Online           │ │
│ │ Triage AI:      ✅ Online           │ │
│ │ ABDM Gateway:   ✅ Connected        │ │
│ │ Fed. Learning:  🔄 Round 7/10       │ │
│ │ API Latency:    245ms avg           │ │
│ └─────────────────────────────────────┘ │
│                                         │
├─────────────────────────────────────────┤
│ BOTTOM NAVIGATION                       │
└─────────────────────────────────────────┘
```

### Components:

1. **MetricsGrid**: 4 key metrics cards
   - Large number, label, trend arrow (up green, down red where appropriate)

2. **ThroughputChart**: Simple area/line chart
   - X-axis: hours of the day
   - Y-axis: patients triaged
   - Teal fill under line

3. **ESIPieChart**: Donut chart of ESI distribution
   - Colored by ESI level
   - Legend below or inline

4. **DepartmentBars**: Horizontal bar chart
   - Department names on left
   - Colored bars showing patient count

5. **SystemStatusCard**: Status indicators
   - List of system components
   - Each with: name, status icon (✅❌🔄), status text
   - Green check for online, red X for offline, spinning for in-progress

---

## SHARED COMPONENTS

### BottomNavigation (Used on all pages)

```tsx
// Fixed to bottom, 3 items
// Queue (home), New Triage (prominent center), Admin (chart)
// "New Triage" should be visually elevated - larger, different color (teal)
```

### Header

```tsx
// Different per page but consistent styling
// Always has back button on sub-pages
// Logo on home page
// Optional right-side actions
```

### LoadingSpinner

```tsx
// Teal colored
// Can be small (inline) or large (page-level)
```

### SkeletonCard

```tsx
// Animated shimmer loading placeholder
// Used for queue cards, stats, etc.
```

### ESIBadge

```tsx
// Reusable component showing ESI level
// Props: level (1-5), size (sm/md/lg)
// Colors automatically applied
// Optional pulsing for ESI 1
```

### Toast/Notification

```tsx
// Success (green), Error (red), Info (blue), Warning (yellow)
// Auto-dismiss after 3 seconds
// Stack if multiple
```

### OfflineIndicator

```tsx
// Yellow banner at top when offline
// "You are offline. Some features may be unavailable."
// Dismissible
```

### ConfirmationModal

```tsx
// Used for destructive actions
// Title, message, Cancel/Confirm buttons
// Confirm button color matches action severity
```

---

## DATA MOCKING

Create mock data for demonstration:

### Mock Patients (for queue):
```typescript
const mockPatients = [
  { id: "1", name: "Ramesh Kumar", age: 62, gender: "M", esi: 1, department: "EMERGENCY", chiefComplaint: "Cardiac Arrest", waitTime: 0, arrivalTime: "10:15 AM" },
  { id: "2", name: "Priya Sharma", age: 45, gender: "F", esi: 2, department: "CARDIOLOGY", chiefComplaint: "Chest Pain", waitTime: 5, arrivalTime: "10:20 AM" },
  { id: "3", name: "Amit Patel", age: 28, gender: "M", esi: 3, department: "GENERAL", chiefComplaint: "High Fever", waitTime: 12, arrivalTime: "10:08 AM" },
  { id: "4", name: "Lakshmi Reddy", age: 35, gender: "F", esi: 4, department: "GENERAL", chiefComplaint: "Mild Headache", waitTime: 25, arrivalTime: "09:55 AM" },
  { id: "5", name: "Mohammed Irfan", age: 55, gender: "M", esi: 2, department: "NEUROLOGY", chiefComplaint: "Sudden Weakness", waitTime: 8, arrivalTime: "10:18 AM" },
  { id: "6", name: "Sunita Devi", age: 42, gender: "F", esi: 3, department: "GENERAL", chiefComplaint: "Abdominal Pain", waitTime: 15, arrivalTime: "10:05 AM" },
  { id: "7", name: "Rajesh Gupta", age: 67, gender: "M", esi: 3, department: "CARDIOLOGY", chiefComplaint: "Palpitations", waitTime: 18, arrivalTime: "10:00 AM" },
  { id: "8", name: "Ananya Krishnan", age: 8, gender: "F", esi: 4, department: "PEDIATRICS", chiefComplaint: "Cough & Cold", waitTime: 30, arrivalTime: "09:45 AM" },
];
```

### Mock SHAP Values:
```typescript
const mockSHAP = {
  "Chest pain (radiating)": 0.45,
  "Age > 55": 0.30,
  "Shortness of breath": 0.25,
  "Diaphoresis": 0.22,
  "Diabetes history": 0.18,
  "Hypertension": 0.15,
  "Heart rate (105)": 0.12,
  "SpO2 (94%)": 0.12,
};
```

### Mock Reasoning Chain:
```typescript
const mockReasoning = [
  { agent: "Symptom Collector", icon: "🩺", summary: "Extracted: chest pain (8/10), radiating to left arm, associated diaphoresis and dyspnea", details: "..." },
  { agent: "Medical Reasoner", icon: "🧠", summary: "Primary differential: Acute Coronary Syndrome (78%). Classic presentation with cardiac risk factors.", details: "..." },
  { agent: "Urgency Classifier", icon: "⚡", summary: "ESI Level 2 assigned. High-risk criteria met: unstable vitals + high-risk situation.", details: "..." },
  { agent: "Recommendations", icon: "💡", summary: "Immediate ECG, Troponin, Aspirin 325mg if no contraindication. Cardiology consult.", details: "..." },
];
```

---

## TECHNICAL REQUIREMENTS

1. Use **Next.js 14 App Router** with TypeScript
2. Use **Tailwind CSS** for all styling
3. Use **shadcn/ui** components as base (Button, Card, Input, Select, Badge, Progress, Tabs, Accordion, Dialog, Alert)
4. Make it **mobile-first** - default styles for mobile, use md: breakpoints for larger screens
5. Add **smooth transitions** between pages and states (use Tailwind transitions)
6. Implement **pull-to-refresh** on queue page
7. Add **subtle animations**: 
   - ESI 1 cards pulse gently
   - Recording indicator pulses
   - Numbers count up on stats
8. Use **semantic HTML** and proper ARIA labels for accessibility
9. Support **dark mode** (use Tailwind dark: variants)


## ---END PROMPT---

---

## ADDITIONAL NOTES FOR V0 ITERATION

If v0 doesn't generate everything perfectly in one shot, use these follow-up prompts:

### To improve the Voice Recorder:
```
Make the voice recorder component larger and more prominent. It should be the hero element of the symptoms page. Add:
- A large pulsing microphone icon (80px) when idle
- Animated concentric circles when recording
- A waveform visualization below using simple animated bars
- Clear "TAP TO SPEAK" and "TAP TO STOP" states
- Processing state with spinner
```

### To improve the SHAP visualization:
```
Create a horizontal bar chart for the SHAP explanation where:
- Each bar extends from center (0) left for negative and right for positive values
- Positive bars are teal/green
- Negative bars are red/pink
- Feature names are on the left
- Values are shown at the end of each bar
- Bars are sorted by absolute value (largest at top)
- Add a subtle grid line at 0
```

### To improve the ESI badge:
```
Make the ESI badge component more impactful:
- For ESI 1: Add a subtle pulsing glow animation, use darkest red
- For ESI 2: Use vibrant orange with slight shadow
- For all levels: Make the number very large (48px+)
- Add a subtle ring/border effect
- Include the level name below (IMMEDIATE, EMERGENT, URGENT, LESS URGENT, NON-URGENT)
```

### To add realistic Indian names:
```
Update the mock patient data to use more realistic Indian names from different regions:
- North: Rajesh Sharma, Sunita Verma, Amit Singh
- South: Lakshmi Krishnamurthy, Venkatesh Reddy, Priya Nair
- East: Sourav Banerjee, Mitali Das, Anirban Roy
- West: Prashant Patil, Deepali Joshi, Nikhil Deshmukh
Include a mix of Hindu, Muslim, Sikh, and Christian names for diversity.
```

---

## QUICK COMPONENT CHECKLIST

After v0 generates, verify these components exist:

**Layout:**
- [ ] Root layout with metadata
- [ ] Bottom navigation (3 tabs)
- [ ] Page headers with back buttons

**Queue Page:**
- [ ] Stats bar (4 stats)
- [ ] Department filter tabs
- [ ] Queue cards with ESI badges
- [ ] Pull to refresh
- [ ] Empty state

**Triage Page:**
- [ ] Step progress indicator
- [ ] ABHA input with verify
- [ ] Vital inputs (6 fields)
- [ ] Language selector
- [ ] Voice recorder (large)
- [ ] Text fallback
- [ ] Transcription display
- [ ] Condition chips
- [ ] Processing overlay

**Patient Detail Page:**
- [ ] Patient info card
- [ ] Large ESI result card
- [ ] Red flags alert
- [ ] SHAP bar chart
- [ ] Reasoning accordion (4 agents)
- [ ] Vitals display
- [ ] Action buttons (3)

**Admin Page:**
- [ ] Metrics grid (4 cards)
- [ ] Line chart
- [ ] Pie chart
- [ ] Bar chart
- [ ] System status list

**Shared:**
- [ ] ESI badge component
- [ ] Loading states
- [ ] Skeleton loaders
- [ ] Toast notifications
- [ ] Dark mode support
