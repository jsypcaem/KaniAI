import type {
  Patient,
  VitalSigns,
  Symptom,
  QueueItem,
  ESILevel,
  StaffMember,
  StaffAssignment,
  Hospital,
  FederatedLearningStatus,
  StoredTriageResult,
  StoredReasoningStep,
  ReasoningStep,
} from '@/lib/types';
import { Stethoscope, Brain, Zap, Lightbulb } from 'lucide-react';

// ── Keys ──────────────────────────────────────────────────────────────
const KEYS = {
  patients: 'kaniai_patients',
  triageResults: 'kaniai_triage_results',
  queueItems: 'kaniai_queue_items',
  staff: 'kaniai_staff',
  staffAssignments: 'kaniai_staff_assignments',
  hospitals: 'kaniai_hospitals',
  flStatus: 'kaniai_fl_status',
  seeded: 'kaniai_seeded',
} as const;

// ── Helpers ───────────────────────────────────────────────────────────

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function generateId(prefix: string): string {
  const ts = Date.now();
  const rand = Math.random().toString(36).slice(2, 5);
  return `${prefix}-${ts}-${rand}`;
}

function readList<T>(key: string): T[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, data: T[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(key, JSON.stringify(data));
}

function readObject<T>(key: string): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeObject<T>(key: string, data: T): void {
  if (!isBrowser()) return;
  localStorage.setItem(key, JSON.stringify(data));
}

// ── Icon Resolution ───────────────────────────────────────────────────

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Brain,
  Zap,
  Lightbulb,
};

export function resolveReasoningIcons(stored: StoredReasoningStep[]): ReasoningStep[] {
  return stored.map((s) => ({
    agent: s.agent,
    icon: ICON_MAP[s.iconName] || Stethoscope,
    role: s.role,
    conclusion: s.conclusion,
    details: s.details,
    confidence: s.confidence,
  }));
}

// ── Patients ──────────────────────────────────────────────────────────

export function getAllPatients(): Patient[] {
  const raw = readList<any>(KEYS.patients);
  return raw.map((p) => ({
    ...p,
    createdAt: new Date(p.createdAt),
    updatedAt: new Date(p.updatedAt),
  }));
}

export function getPatientById(id: string): Patient | undefined {
  return getAllPatients().find((p) => p.id === id);
}

export function getPatientByAbhaId(abhaId: string): Patient | undefined {
  return getAllPatients().find((p) => p.abhaId === abhaId);
}

export function createPatient(data: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Patient {
  const now = new Date();
  const patient: Patient = {
    ...data,
    id: generateId('P'),
    createdAt: now,
    updatedAt: now,
  };
  const all = readList<any>(KEYS.patients);
  all.push({ ...patient, createdAt: patient.createdAt.toISOString(), updatedAt: patient.updatedAt.toISOString() });
  writeList(KEYS.patients, all);
  return patient;
}

export function updatePatient(id: string, updates: Partial<Patient>): Patient | undefined {
  const all = readList<any>(KEYS.patients);
  const idx = all.findIndex((p: any) => p.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], ...updates, updatedAt: new Date().toISOString() };
  writeList(KEYS.patients, all);
  return getAllPatients().find((p) => p.id === id);
}

export function deletePatient(id: string): boolean {
  const all = readList<any>(KEYS.patients);
  const filtered = all.filter((p: any) => p.id !== id);
  if (filtered.length === all.length) return false;
  writeList(KEYS.patients, filtered);
  return true;
}

// ── Triage Results ────────────────────────────────────────────────────

export function getAllTriageResults(): StoredTriageResult[] {
  return readList<StoredTriageResult>(KEYS.triageResults);
}

export function getTriageResultById(id: string): StoredTriageResult | undefined {
  return getAllTriageResults().find((t) => t.id === id);
}

export function getTriageResultsByPatientId(patientId: string): StoredTriageResult[] {
  return getAllTriageResults().filter((t) => t.patientId === patientId);
}

export function createTriageResult(data: Omit<StoredTriageResult, 'id' | 'createdAt'>): StoredTriageResult {
  const result: StoredTriageResult = {
    ...data,
    id: generateId('T'),
    createdAt: new Date().toISOString(),
  };
  const all = readList<StoredTriageResult>(KEYS.triageResults);
  all.push(result);
  writeList(KEYS.triageResults, all);
  return result;
}

export function updateTriageResult(id: string, updates: Partial<StoredTriageResult>): StoredTriageResult | undefined {
  const all = readList<StoredTriageResult>(KEYS.triageResults);
  const idx = all.findIndex((t) => t.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], ...updates };
  writeList(KEYS.triageResults, all);
  return all[idx];
}

export function deleteTriageResult(id: string): boolean {
  const all = readList<StoredTriageResult>(KEYS.triageResults);
  const filtered = all.filter((t) => t.id !== id);
  if (filtered.length === all.length) return false;
  writeList(KEYS.triageResults, filtered);
  return true;
}

// ── Queue Items ───────────────────────────────────────────────────────

export function getAllQueueItems(): QueueItem[] {
  const raw = readList<any>(KEYS.queueItems);
  return raw.map((q: any) => ({
    ...q,
    createdAt: new Date(q.createdAt),
    calledAt: q.calledAt ? new Date(q.calledAt) : undefined,
    completedAt: q.completedAt ? new Date(q.completedAt) : undefined,
  }));
}

export function getQueueItemById(id: string): QueueItem | undefined {
  return getAllQueueItems().find((q) => q.id === id);
}

export function getQueueItemByTriageResultId(triageResultId: string): QueueItem | undefined {
  return getAllQueueItems().find((q) => q.triageResultId === triageResultId);
}

export function getActiveQueueItems(): QueueItem[] {
  return getAllQueueItems().filter((q) => q.status === 'waiting' || q.status === 'called' || q.status === 'in-progress');
}

export function createQueueItem(data: Omit<QueueItem, 'id' | 'createdAt'>): QueueItem {
  const item: QueueItem = {
    ...data,
    id: generateId('Q'),
    createdAt: new Date(),
  };
  const all = readList<any>(KEYS.queueItems);
  all.push({ ...item, createdAt: item.createdAt.toISOString() });
  writeList(KEYS.queueItems, all);
  return item;
}

export function updateQueueItem(id: string, updates: Partial<QueueItem>): QueueItem | undefined {
  const all = readList<any>(KEYS.queueItems);
  const idx = all.findIndex((q: any) => q.id === id);
  if (idx === -1) return undefined;
  const serialized: any = { ...updates };
  if (updates.calledAt) serialized.calledAt = updates.calledAt.toISOString();
  if (updates.completedAt) serialized.completedAt = updates.completedAt.toISOString();
  if (updates.createdAt) serialized.createdAt = updates.createdAt.toISOString();
  all[idx] = { ...all[idx], ...serialized };
  writeList(KEYS.queueItems, all);
  return getAllQueueItems().find((q) => q.id === id);
}

export function deleteQueueItem(id: string): boolean {
  const all = readList<any>(KEYS.queueItems);
  const filtered = all.filter((q: any) => q.id !== id);
  if (filtered.length === all.length) return false;
  writeList(KEYS.queueItems, filtered);
  return true;
}

export function recalculateQueuePositions(): void {
  const all = getAllQueueItems()
    .filter((q) => q.status === 'waiting')
    .sort((a, b) => a.esiLevel - b.esiLevel || a.createdAt.getTime() - b.createdAt.getTime());
  all.forEach((item, idx) => {
    updateQueueItem(item.id, { position: idx + 1 });
  });
}

// ── Staff ─────────────────────────────────────────────────────────────

export function getAllStaff(): StaffMember[] {
  return readList<StaffMember>(KEYS.staff);
}

export function getStaffById(id: string): StaffMember | undefined {
  return getAllStaff().find((s) => s.id === id);
}

export function getStaffByEmail(email: string): StaffMember | undefined {
  return getAllStaff().find((s) => s.email === email);
}

export function createStaff(data: Omit<StaffMember, 'id' | 'createdAt'>): StaffMember {
  const staff: StaffMember = {
    ...data,
    id: generateId('STAFF'),
    createdAt: new Date().toISOString(),
  };
  const all = readList<StaffMember>(KEYS.staff);
  all.push(staff);
  writeList(KEYS.staff, all);
  return staff;
}

export function updateStaff(id: string, updates: Partial<StaffMember>): StaffMember | undefined {
  const all = readList<StaffMember>(KEYS.staff);
  const idx = all.findIndex((s) => s.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], ...updates };
  writeList(KEYS.staff, all);
  return all[idx];
}

export function deleteStaff(id: string): boolean {
  const all = readList<StaffMember>(KEYS.staff);
  const filtered = all.filter((s) => s.id !== id);
  if (filtered.length === all.length) return false;
  writeList(KEYS.staff, filtered);
  return true;
}

// ── Staff Assignments ─────────────────────────────────────────────────

export function getAllStaffAssignments(): StaffAssignment[] {
  return readList<StaffAssignment>(KEYS.staffAssignments);
}

export function getStaffAssignmentByDoctorId(doctorId: string): StaffAssignment | undefined {
  return getAllStaffAssignments().find((a) => a.doctorId === doctorId);
}

export function assignPatient(doctorId: string, patientId: string): void {
  const all = readList<StaffAssignment>(KEYS.staffAssignments);
  const idx = all.findIndex((a) => a.doctorId === doctorId);
  if (idx !== -1) {
    if (!all[idx].assignedPatients.includes(patientId)) {
      all[idx].assignedPatients.push(patientId);
    }
  } else {
    all.push({
      id: generateId('SA'),
      doctorId,
      hospitalId: 'H001',
      assignedPatients: [patientId],
    });
  }
  writeList(KEYS.staffAssignments, all);
}

export function unassignPatient(doctorId: string, patientId: string): void {
  const all = readList<StaffAssignment>(KEYS.staffAssignments);
  const idx = all.findIndex((a) => a.doctorId === doctorId);
  if (idx !== -1) {
    all[idx].assignedPatients = all[idx].assignedPatients.filter((id) => id !== patientId);
    writeList(KEYS.staffAssignments, all);
  }
}

// ── Hospitals ─────────────────────────────────────────────────────────

export function getAllHospitals(): Hospital[] {
  return readList<Hospital>(KEYS.hospitals);
}

export function getHospitalById(id: string): Hospital | undefined {
  return getAllHospitals().find((h) => h.id === id);
}

// ── Federated Learning Status ─────────────────────────────────────────

export function getFLStatus(): FederatedLearningStatus | null {
  return readObject<FederatedLearningStatus>(KEYS.flStatus);
}

export function updateFLStatus(status: FederatedLearningStatus): void {
  writeObject(KEYS.flStatus, status);
}

// ── Seeding ───────────────────────────────────────────────────────────

export function isSeeded(): boolean {
  if (!isBrowser()) return true;
  return localStorage.getItem(KEYS.seeded) === 'true';
}

export function markSeeded(): void {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.seeded, 'true');
}

export function clearAllData(): void {
  if (!isBrowser()) return;
  Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
}
