<p align="center"><img src="public/logo_name.png" alt="KaniAI" width="280"/></p>

<p align="center"><strong>Frontend - Patient Interface Layer</strong></p>

<p align="center">
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
<img src="https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white" alt="shadcn/ui"/>
<img src="https://img.shields.io/badge/Recharts-FF6384?style=for-the-badge&logo=chart.js&logoColor=white" alt="Recharts"/>
<img src="https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white" alt="Radix UI"/>
</p>

---

## Overview

KaniAI's frontend is a mobile-first progressive web application designed for Indian Primary Health Centre (PHC) workers operating on smartphones in low-connectivity environments. The interface prioritizes voice-primary interaction with support for 22 scheduled Indian languages, enabling triage workflows even for minimally trained healthcare workers.

The application delivers role-based dashboards for patients, doctors, nurses, and administrators — each with tailored views of triage data, queue management, and clinical decision support powered by SHAP explainability visualizations.

---

## Features

- **Role-Based Dashboards** — Dedicated interfaces for Patient, Doctor, Nurse, and Admin roles with appropriate data access and actions
- **Voice-First Triage** — Record patient symptoms via voice input with real-time transcription and language detection
- **SHAP Explainability Visualization** — Interactive waterfall plots and feature importance charts showing why the AI assigned each ESI level
- **Reasoning Chain Display** — Step-by-step clinical reasoning from each AI agent in the triage pipeline
- **Real-Time Queue Management** — WebSocket-powered live queue with ESI-prioritized ordering and estimated wait times
- **ABHA ID Integration** — Patient lookup and health record retrieval via Ayushman Bharat Health Account
- **ESI Result Cards** — Color-coded triage results with confidence scores, recommendations, and next steps
- **Admin Analytics** — Hospital-wide metrics, federated learning status, and staff management dashboards

---

## ESI Color System

| ESI Level | Name | Color | Hex Code | Action |
|-----------|------|-------|----------|--------|
| ESI-1 | Immediate | Red | `#EF4444` | Resuscitation — immediate intervention required |
| ESI-2 | Emergent | Orange | `#F97316` | High risk — seen within 10 minutes |
| ESI-3 | Urgent | Yellow | `#EAB308` | Urgent — needs timely care |
| ESI-4 | Less Urgent | Green | `#22C55E` | Non-urgent — standard wait |
| ESI-5 | Non-Urgent | Blue | `#3B82F6` | Minor — routine consultation |

---

## Architecture

**Provider Hierarchy:**

```
AuthProvider
  └── StorageInitializer
        └── VitalsShareProvider
              └── TriageProvider
                    └── ConditionalNav
                          └── Page Content
```

**App Router Structure:**

```
app/
├── layout.tsx              # Root layout with provider hierarchy
├── page.tsx                # Landing page
├── login/                  # Authentication (staff + patient)
├── triage/                 # Multi-step triage form
├── queue/                  # Live queue display
├── patient/                # Patient-facing pages
├── doctor/                 # Doctor dashboard & tools
├── nurse/                  # Nurse dashboard & triage
└── admin/                  # Admin analytics & management
```

---

## Pages

### Patient Pages

| Route | Description |
|-------|-------------|
| `/patient/dashboard` | Patient home with active triage results and queue position |
| `/patient/[id]` | Detailed triage result with SHAP explanation and recommendations |
| `/patient/settings` | Profile management and language preferences |

### Doctor Pages

| Route | Description |
|-------|-------------|
| `/doctor/dashboard` | Active patients, queue overview, and triage statistics |
| `/doctor/ai-diagnosis` | AI-assisted diagnosis with reasoning chain review |
| `/doctor/triage/edit/[id]` | Review and modify AI triage classifications |

### Nurse Pages

| Route | Description |
|-------|-------------|
| `/nurse/dashboard` | Incoming patients, vital signs entry, and queue management |
| `/nurse/triage/edit/[id]` | Complete triage with vital signs and symptom recording |

### Admin Pages

| Route | Description |
|-------|-------------|
| `/admin/dashboard` | Hospital-wide analytics and performance metrics |
| `/admin/page.tsx` | Federated learning status and system health |
| `/admin/staff/add` | Staff registration and role assignment |
| `/admin/settings` | System configuration and hospital settings |

### Public Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with product overview |
| `/login` | Staff and patient authentication |
| `/queue` | Public queue display board |
| `/triage` | Triage intake form |

---

## Component Organization

| Directory | Purpose |
|-----------|---------|
| `components/triage/` | Multi-step triage form — patient info, symptom selector, vital signs input, voice recorder, progress stepper, processing overlay |
| `components/patient/` | ESI result card, SHAP explanation, reasoning chain, next steps guide, emergency action bar |
| `components/queue/` | Queue card with ESI badge and wait time display |
| `components/admin/` | Hospital status dashboard, federated learning status card, analytics charts |
| `components/auth/` | Auth provider, staff login form, patient login with ABHA |
| `components/layout/` | Header, bottom navigation, conditional navigation wrapper |
| `components/landing/` | Hero, features, benefits, ESI levels, how it works, CTA, footer |
| `components/ui/` | shadcn/ui primitives (50+ accessible components built on Radix UI) |

---

## Getting Started

**Prerequisites:** Node.js 18+ and pnpm

**1. Install dependencies:**

```bash
pnpm install
```

**2. Configure environment variables:**

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
```

**3. Start the development server:**

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

**4. Build for production:**

```bash
pnpm build
```

---

## API Integration

The frontend connects to the backend through two channels:

**REST API** — All triage submissions, patient lookups, ABDM verification, and admin operations use standard HTTP requests to the FastAPI backend at `/api/*` endpoints.

**WebSocket** — Real-time queue updates are delivered via WebSocket connection at `/ws/queue`, enabling live position tracking and status changes without polling.

```
Frontend (Next.js)
  ├── REST  → POST /api/triage/voice    (multipart/form-data)
  ├── REST  → POST /api/triage/text     (application/json)
  ├── REST  → GET  /api/queue           (queue listing)
  ├── REST  → POST /api/abdm/lookup     (ABHA verification)
  ├── REST  → GET  /api/patient/{id}    (patient details)
  ├── REST  → GET  /api/admin/metrics   (analytics data)
  └── WS    → /ws/queue                 (real-time updates)
```

---

## Accessibility

- **WCAG AA Compliant** — Sufficient color contrast ratios across all ESI color tokens
- **Touch Targets** — Minimum 44x44px touch targets for all interactive elements
- **Keyboard Navigation** — Full keyboard support via Radix UI primitives
- **Screen Reader Support** — Semantic HTML, ARIA labels, and live regions for queue updates
- **Mobile-First** — Designed for PHC workers using smartphones with bottom navigation and `pb-24` clearance

---

## Design System

**Brand Palette (HSL):**

| Token | HSL Value | Usage |
|-------|-----------|-------|
| Primary Blue | `hsl(204, 75%, 38%)` | Primary actions, headers |
| Teal | `hsl(174, 85%, 36%)` | Secondary accents, highlights |
| Lime Green | `hsl(82, 55%, 48%)` | Success states, positive indicators |

**Fonts:**

| Font | CSS Class | Usage |
|------|-----------|-------|
| Sora | `font-heading` | Headings and display text |
| Inter | `font-body` | Body text and UI labels |

