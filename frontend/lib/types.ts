// ESI (Emergency Severity Index) Levels
export type ESILevel = 1 | 2 | 3 | 4 | 5;

export interface Patient {
  id: string;
  abhaId: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'Other';
  phone?: string;
  villageId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface VitalSigns {
  systolic: number;
  diastolic: number;
  temperature: number;
  heartRate: number;
  respiratoryRate: number;
  oxygenSaturation: number;
  recordedAt: Date;
}

export interface Symptom {
  name: string;
  category: SymptomCategory;
  duration?: string;
  severity?: 1 | 2 | 3 | 4 | 5;
}

export type SymptomCategory =
  | 'general'
  | 'respiratory'
  | 'gastrointestinal'
  | 'cardiovascular'
  | 'neurological'
  | 'other';

export interface ReasoningStep {
  agent: string;
  icon: import('react').ComponentType<{ className?: string }>;
  role: string;
  conclusion: string;
  details?: string[];
  confidence?: number;
}

export interface TriageResult {
  id: string;
  patientId: string;
  esiLevel: ESILevel;
  esiLevelConfidence: number;
  symptoms: Symptom[];
  vitalSigns: VitalSigns;
  redFlags: string[];
  recommendations: string[];
  aiExplanation: {
    primaryFactors: { factor: string; importance: number }[];
    riskScore: number;
    reasoning: string;
  };
  reasoningChain: ReasoningStep[];
  triageNotes?: string;
  createdAt: Date;
  triageStaff?: string;
}

export interface QueueItem {
  id: string;
  patientId: string;
  triageResultId: string;
  esiLevel: ESILevel;
  estimatedWaitTime: number;
  status: 'waiting' | 'called' | 'in-progress' | 'completed';
  position: number;
  createdAt: Date;
  calledAt?: Date;
  completedAt?: Date;
}

export interface AdminMetrics {
  totalPatients: number;
  queueLength: number;
  esiDistribution: {
    [key in ESILevel]: number;
  };
  averageWaitTime: number;
  averageTriageTime: number;
  staffCount: number;
}

export interface LanguageStrings {
  [key: string]: string;
}

// Storage-layer types

export interface StaffMember {
  id: string;
  email: string;
  password: string;
  name: string;
  hospitalId: string;
  position: 'doctor' | 'nurse' | 'admin';
  shiftStart?: string;
  shiftEnd?: string;
  isAvailable?: boolean;
  createdAt: string;
}

export interface StaffAssignment {
  id: string;
  doctorId: string;
  hospitalId: string;
  assignedPatients: string[];
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  totalStaff: number;
  totalBeds: number;
}

export interface FLHospitalStatus {
  id: string;
  name: string;
  status: 'contributing' | 'offline' | 'pending';
  lastUpdate: string;
  patientsContributed: number;
}

export interface FederatedLearningStatus {
  currentRound: number;
  totalRounds: number;
  previousAccuracy: number;
  currentAccuracy: number;
  hospitals: FLHospitalStatus[];
}

// For JSON-serializable reasoning chain (icon stored as string name)
export interface StoredReasoningStep {
  agent: string;
  iconName: string;
  role: string;
  conclusion: string;
  details?: string[];
  confidence?: number;
}

// Stored triage result uses StoredReasoningStep[] instead of ReasoningStep[]
export interface StoredTriageResult {
  id: string;
  patientId: string;
  esiLevel: ESILevel;
  esiLevelConfidence: number;
  symptoms: Symptom[];
  vitalSigns: VitalSigns;
  redFlags: string[];
  recommendations: string[];
  aiExplanation: {
    primaryFactors: { factor: string; importance: number }[];
    riskScore: number;
    reasoning: string;
  };
  reasoningChain: StoredReasoningStep[];
  triageNotes?: string;
  createdAt: string;
  triageStaff?: string;
}
