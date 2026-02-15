import type {
  Patient,
  Symptom,
  VitalSigns,
  QueueItem,
  StaffMember,
  StaffAssignment,
  Hospital,
  FederatedLearningStatus,
  StoredTriageResult,
  ESILevel,
} from '@/lib/types';
import { calculateESI } from '@/lib/esi-calculator';
import { generateReasoningChain } from './reasoning-helpers';
import { RECOMMENDATIONS_BY_ESI } from '@/lib/constants';
import {
  isSeeded,
  markSeeded,
  clearAllData,
} from './local-storage';

// ── Seed Staff (matching MOCK_STAFF credentials for login compat) ─────

const SEED_STAFF: StaffMember[] = [
  {
    id: 'STAFF-001',
    email: 'dr.sharma@apollo.com',
    password: 'password123',
    name: 'Dr. Rajesh Sharma',
    hospitalId: 'H001',
    position: 'doctor',
    shiftStart: '08:00',
    shiftEnd: '16:00',
    isAvailable: true,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'STAFF-002',
    email: 'nurse.gupta@apollo.com',
    password: 'password123',
    name: 'Nurse Anjali Gupta',
    hospitalId: 'H001',
    position: 'nurse',
    shiftStart: '06:00',
    shiftEnd: '14:00',
    isAvailable: true,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'STAFF-003',
    email: 'admin.chennai@apollo.com',
    password: 'password123',
    name: 'Chennai Admin',
    hospitalId: 'H001',
    position: 'admin',
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'STAFF-004',
    email: 'dr.patel@apollo.com',
    password: 'password123',
    name: 'Dr. Vikram Patel',
    hospitalId: 'H001',
    position: 'doctor',
    shiftStart: '14:00',
    shiftEnd: '22:00',
    isAvailable: false,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'STAFF-005',
    email: 'nurse.singh@apollo.com',
    password: 'password123',
    name: 'Nurse Priya Singh',
    hospitalId: 'H001',
    position: 'nurse',
    shiftStart: '14:00',
    shiftEnd: '22:00',
    isAvailable: true,
    createdAt: new Date('2024-01-01').toISOString(),
  },
];

// ── Seed Patients ─────────────────────────────────────────────────────

interface SeedPatientData {
  patient: Omit<Patient, 'createdAt' | 'updatedAt'> & { createdAt: string; updatedAt: string };
  symptoms: Symptom[];
  vitals: VitalSigns;
  triageStaff: string;
  triageNotes: string;
}

const now = new Date();

const SEED_PATIENT_DATA: SeedPatientData[] = [
  {
    patient: {
      id: 'P001',
      abhaId: 'ABHA-001',
      name: 'Rajesh Kumar',
      age: 45,
      gender: 'M',
      phone: '9876543210',
      villageId: 'V001',
      createdAt: new Date('2024-02-14T09:00:00').toISOString(),
      updatedAt: new Date('2024-02-14T09:30:00').toISOString(),
    },
    symptoms: [
      { name: 'Chest Pain', category: 'cardiovascular', duration: '2 hours', severity: 4 },
      { name: 'Shortness of Breath', category: 'respiratory', duration: '2 hours', severity: 3 },
    ],
    vitals: {
      systolic: 155,
      diastolic: 95,
      temperature: 36.8,
      heartRate: 105,
      respiratoryRate: 22,
      oxygenSaturation: 94,
      recordedAt: now,
    },
    triageStaff: 'Dr. Rajesh Sharma',
    triageNotes: 'Patient appears anxious, vitals elevated',
  },
  {
    patient: {
      id: 'P002',
      abhaId: 'ABHA-002',
      name: 'Priya Singh',
      age: 32,
      gender: 'F',
      phone: '9876543211',
      villageId: 'V001',
      createdAt: new Date('2024-02-14T09:15:00').toISOString(),
      updatedAt: new Date('2024-02-14T09:45:00').toISOString(),
    },
    symptoms: [
      { name: 'Fever', category: 'general', duration: '3 days', severity: 2 },
      { name: 'Cough', category: 'respiratory', duration: '3 days', severity: 2 },
    ],
    vitals: {
      systolic: 118,
      diastolic: 76,
      temperature: 38.5,
      heartRate: 88,
      respiratoryRate: 18,
      oxygenSaturation: 98,
      recordedAt: now,
    },
    triageStaff: 'Nurse Anjali Gupta',
    triageNotes: 'Patient alert and oriented',
  },
  {
    patient: {
      id: 'P003',
      abhaId: 'ABHA-003',
      name: 'Amit Patel',
      age: 58,
      gender: 'M',
      phone: '9876543212',
      villageId: 'V002',
      createdAt: new Date('2024-02-14T08:30:00').toISOString(),
      updatedAt: new Date('2024-02-14T09:15:00').toISOString(),
    },
    symptoms: [
      { name: 'Severe Chest Pain', category: 'cardiovascular', duration: '30 minutes', severity: 5 },
      { name: 'Loss of Consciousness', category: 'neurological', duration: '5 minutes', severity: 5 },
    ],
    vitals: {
      systolic: 85,
      diastolic: 52,
      temperature: 36.2,
      heartRate: 142,
      respiratoryRate: 28,
      oxygenSaturation: 89,
      recordedAt: now,
    },
    triageStaff: 'Dr. Vikram Patel',
    triageNotes: 'CRITICAL - Unconscious, weak pulses',
  },
  {
    patient: {
      id: 'P004',
      abhaId: 'ABHA-004',
      name: 'Lakshmi Devi',
      age: 67,
      gender: 'F',
      phone: '9876543213',
      villageId: 'V003',
      createdAt: new Date('2024-02-14T10:00:00').toISOString(),
      updatedAt: new Date('2024-02-14T10:20:00').toISOString(),
    },
    symptoms: [
      { name: 'Headache', category: 'neurological', duration: '1 day', severity: 2 },
      { name: 'Fatigue', category: 'general', duration: '3 days', severity: 1 },
    ],
    vitals: {
      systolic: 128,
      diastolic: 82,
      temperature: 36.6,
      heartRate: 72,
      respiratoryRate: 16,
      oxygenSaturation: 97,
      recordedAt: now,
    },
    triageStaff: 'Nurse Priya Singh',
    triageNotes: 'Elderly patient, mild complaints, stable vitals',
  },
  {
    patient: {
      id: 'P005',
      abhaId: 'ABHA-005',
      name: 'Suresh Reddy',
      age: 28,
      gender: 'M',
      phone: '9876543214',
      villageId: 'V004',
      createdAt: new Date('2024-02-14T10:30:00').toISOString(),
      updatedAt: new Date('2024-02-14T10:45:00').toISOString(),
    },
    symptoms: [
      { name: 'Sore Throat', category: 'respiratory', duration: '2 days', severity: 1 },
    ],
    vitals: {
      systolic: 120,
      diastolic: 78,
      temperature: 36.5,
      heartRate: 68,
      respiratoryRate: 14,
      oxygenSaturation: 99,
      recordedAt: now,
    },
    triageStaff: 'Nurse Anjali Gupta',
    triageNotes: 'Young male, minor complaint, all vitals normal',
  },
];

// ── Seed Hospitals ────────────────────────────────────────────────────

const SEED_HOSPITALS: Hospital[] = [
  {
    id: 'H001',
    name: 'Apollo Chennai',
    location: 'Chennai, Tamil Nadu',
    totalStaff: 45,
    totalBeds: 250,
  },
];

// ── Seed FL Status ────────────────────────────────────────────────────

function buildFLStatus(): FederatedLearningStatus {
  const nowMs = Date.now();
  return {
    currentRound: 7,
    totalRounds: 10,
    previousAccuracy: 89.2,
    currentAccuracy: 91.4,
    hospitals: [
      { id: 'H001', name: 'Apollo Chennai', status: 'contributing', lastUpdate: new Date(nowMs - 2 * 60000).toISOString(), patientsContributed: 2847 },
      { id: 'H002', name: 'AIIMS Delhi', status: 'contributing', lastUpdate: new Date(nowMs - 5 * 60000).toISOString(), patientsContributed: 3156 },
      { id: 'H003', name: 'Fortis Mumbai', status: 'contributing', lastUpdate: new Date(nowMs - 1 * 60000).toISOString(), patientsContributed: 2234 },
      { id: 'H004', name: 'KIMS Hyderabad', status: 'offline', lastUpdate: new Date(nowMs - 3600000).toISOString(), patientsContributed: 1876 },
      { id: 'H005', name: 'Columbia Asia Bangalore', status: 'pending', lastUpdate: new Date(nowMs - 900000).toISOString(), patientsContributed: 0 },
    ],
  };
}

// ── Seed Assignments ──────────────────────────────────────────────────

const SEED_ASSIGNMENTS: StaffAssignment[] = [
  { id: 'SA-001', doctorId: 'STAFF-001', hospitalId: 'H001', assignedPatients: ['P001', 'P002'] },
  { id: 'SA-002', doctorId: 'STAFF-004', hospitalId: 'H001', assignedPatients: ['P003', 'P004', 'P005'] },
];

// ── Wait time helper ──────────────────────────────────────────────────

function estimatedWaitByESI(level: ESILevel): number {
  const waits: Record<ESILevel, number> = { 1: 0, 2: 15, 3: 45, 4: 90, 5: 120 };
  return waits[level];
}

// ── Main seeding function ─────────────────────────────────────────────

export function seedIfNeeded(): void {
  if (typeof window === 'undefined') return;
  if (isSeeded()) return;

  // Staff
  localStorage.setItem('kaniai_staff', JSON.stringify(SEED_STAFF));

  // Hospitals
  localStorage.setItem('kaniai_hospitals', JSON.stringify(SEED_HOSPITALS));

  // FL Status
  localStorage.setItem('kaniai_fl_status', JSON.stringify(buildFLStatus()));

  // Staff assignments
  localStorage.setItem('kaniai_staff_assignments', JSON.stringify(SEED_ASSIGNMENTS));

  // Patients
  const patients = SEED_PATIENT_DATA.map((d) => d.patient);
  localStorage.setItem('kaniai_patients', JSON.stringify(patients));

  // Triage results + queue items
  const triageResults: StoredTriageResult[] = [];
  const queueItems: any[] = [];

  SEED_PATIENT_DATA.forEach((data, idx) => {
    const esiResult = calculateESI({
      symptoms: data.symptoms,
      vitals: data.vitals,
      age: data.patient.age,
    });

    const chain = generateReasoningChain(esiResult, data.symptoms, data.vitals);

    const triageId = `T00${idx + 1}`;
    const triage: StoredTriageResult = {
      id: triageId,
      patientId: data.patient.id,
      esiLevel: esiResult.level,
      esiLevelConfidence: esiResult.confidence,
      symptoms: data.symptoms,
      vitalSigns: {
        ...data.vitals,
        recordedAt: data.vitals.recordedAt,
      } as any,
      redFlags: esiResult.redFlags,
      recommendations: RECOMMENDATIONS_BY_ESI[esiResult.level],
      aiExplanation: {
        primaryFactors: esiResult.primaryFactors,
        riskScore: esiResult.riskScore,
        reasoning: esiResult.reasoning,
      },
      reasoningChain: chain,
      triageNotes: data.triageNotes,
      triageStaff: data.triageStaff,
      createdAt: new Date().toISOString(),
    };
    // Serialize vitalSigns.recordedAt
    (triage.vitalSigns as any).recordedAt = data.vitals.recordedAt.toISOString();

    triageResults.push(triage);

    const queueId = `Q00${idx + 1}`;
    const isESI1 = esiResult.level === 1;
    queueItems.push({
      id: queueId,
      patientId: data.patient.id,
      triageResultId: triageId,
      esiLevel: esiResult.level,
      estimatedWaitTime: estimatedWaitByESI(esiResult.level),
      status: isESI1 ? 'in-progress' : 'waiting',
      position: idx,
      createdAt: new Date().toISOString(),
    });
  });

  localStorage.setItem('kaniai_triage_results', JSON.stringify(triageResults));
  localStorage.setItem('kaniai_queue_items', JSON.stringify(queueItems));

  markSeeded();
}
