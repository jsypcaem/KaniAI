import type { Patient, TriageResult, QueueItem } from './types';
import { Stethoscope, Brain, Zap, Lightbulb } from 'lucide-react';

export const mockPatients: Patient[] = [
  {
    id: 'P001',
    abhaId: 'ABHA-001',
    name: 'Rajesh Kumar',
    age: 45,
    gender: 'M',
    phone: '9876543210',
    villageId: 'V001',
    createdAt: new Date('2024-02-14T09:00:00'),
    updatedAt: new Date('2024-02-14T09:30:00'),
  },
  {
    id: 'P002',
    abhaId: 'ABHA-002',
    name: 'Priya Singh',
    age: 32,
    gender: 'F',
    phone: '9876543211',
    villageId: 'V001',
    createdAt: new Date('2024-02-14T09:15:00'),
    updatedAt: new Date('2024-02-14T09:45:00'),
  },
  {
    id: 'P003',
    abhaId: 'ABHA-003',
    name: 'Amit Patel',
    age: 58,
    gender: 'M',
    phone: '9876543212',
    villageId: 'V002',
    createdAt: new Date('2024-02-14T08:30:00'),
    updatedAt: new Date('2024-02-14T09:15:00'),
  },
];

export const mockTriageResults: TriageResult[] = [
  {
    id: 'T001',
    patientId: 'P001',
    esiLevel: 2,
    esiLevelConfidence: 0.92,
    symptoms: [
      {
        name: 'Chest Pain',
        category: 'cardiovascular',
        duration: '2 hours',
        severity: 4,
      },
      {
        name: 'Shortness of Breath',
        category: 'respiratory',
        duration: '2 hours',
        severity: 3,
      },
    ],
    vitalSigns: {
      systolic: 155,
      diastolic: 95,
      temperature: 36.8,
      heartRate: 105,
      respiratoryRate: 22,
      oxygenSaturation: 94,
      recordedAt: new Date(),
    },
    redFlags: ['Elevated BP', 'Tachycardia'],
    recommendations: [
      'Urgent ECG',
      'Cardiac enzyme panel',
      'Continuous monitoring',
    ],
    aiExplanation: {
      primaryFactors: [
        { factor: 'Chest pain with cardiac risk factors', importance: 0.45 },
        { factor: 'Elevated vital signs', importance: 0.35 },
        { factor: 'Respiratory distress', importance: 0.2 },
      ],
      riskScore: 0.78,
      reasoning: 'Patient presents with acute chest pain and cardiovascular risk indicators',
    },
    reasoningChain: [
      {
        agent: 'Symptom Collector',
        icon: Stethoscope,
        role: 'Symptom Analyzer',
        conclusion:
          'Extracted two primary symptoms: chest pain (severity 4, cardiac characteristics) and shortness of breath (severity 3). Patient reports 2-hour duration with acute onset.',
        details: [
          'Chest pain: substernal location, pressure sensation, radiates to arm',
          'Dyspnea: exertional, associated with anxiety',
          'Duration: acute, 2 hours',
          'Symptom onset: sudden during activity',
        ],
        confidence: 0.94,
      },
      {
        agent: 'Medical Reasoner',
        icon: Brain,
        role: 'Clinical Decision Support',
        conclusion:
          'Clinical presentation highly suggestive of acute coronary syndrome. Vital signs show compensatory tachycardia and hypertension. Immediate cardiac workup required.',
        details: [
          'Differential diagnoses: ACS (highest probability), pulmonary embolism, anxiety disorder',
          'Risk factors present: hypertension, elevated heart rate, age 45',
          'Normal O2 saturation argues against PE',
          'Vital signs: BP 155/95 (elevated), HR 105 (tachycardia)',
        ],
        confidence: 0.89,
      },
      {
        agent: 'Urgency Classifier',
        icon: Zap,
        role: 'ESI Level Assessment',
        conclusion:
          'ESI Level 2: High-risk situation. Requires immediate physician evaluation and continuous cardiac monitoring. Cannot be safely triaged to lower acuity.',
        details: [
          'High-risk situation meets ESI Level 2 criteria',
          'Requires advanced diagnostic workup (ECG, troponin)',
          'Risk Score: 0.78/1.0 (very high)',
          'Recommended resources: ICU bed, cardiac telemetry, stat labs',
        ],
        confidence: 0.92,
      },
      {
        agent: 'Explainability Agent',
        icon: Lightbulb,
        role: 'Decision Transparency',
        conclusion:
          'The AI recommends urgent ECG, cardiac enzyme panel, and continuous monitoring. This patient cannot wait in queue and should proceed directly to cardiac assessment area.',
        details: [
          'Key factors driving high urgency: acute chest pain + cardiovascular risk',
          'Red flags identified: Elevated BP (155/95), Tachycardia (105 bpm)',
          'Recommendation: Expedite to physician, obtain 12-lead ECG within 10 minutes',
          'Monitor: Serial troponins, continuous ECG monitoring, oxygen if needed',
        ],
        confidence: 0.91,
      },
    ],
    triageNotes: 'Patient appears anxious, vitals elevated',
    triageStaff: 'Dr. Sharma',
    createdAt: new Date(),
  },
  {
    id: 'T002',
    patientId: 'P002',
    esiLevel: 3,
    esiLevelConfidence: 0.85,
    symptoms: [
      {
        name: 'Fever',
        category: 'general',
        duration: '3 days',
        severity: 2,
      },
      {
        name: 'Cough',
        category: 'respiratory',
        duration: '3 days',
        severity: 2,
      },
    ],
    vitalSigns: {
      systolic: 118,
      diastolic: 76,
      temperature: 38.5,
      heartRate: 88,
      respiratoryRate: 18,
      oxygenSaturation: 98,
      recordedAt: new Date(),
    },
    redFlags: [],
    recommendations: [
      'Respiratory assessment',
      'Chest X-ray if needed',
      'Supportive care',
    ],
    aiExplanation: {
      primaryFactors: [
        { factor: 'Fever with respiratory symptoms', importance: 0.6 },
        { factor: 'Normal oxygen saturation', importance: 0.4 },
      ],
      riskScore: 0.42,
      reasoning: 'Likely viral respiratory infection, stable vital signs',
    },
    reasoningChain: [
      {
        agent: 'Symptom Collector',
        icon: Stethoscope,
        role: 'Symptom Analyzer',
        conclusion:
          'Identified fever (38.5°C) and cough as primary presenting symptoms with 3-day duration. Patient describes typical viral prodrome.',
        details: [
          'Fever: 38.5°C, intermittent, worse in evening',
          'Cough: dry to minimally productive, non-paroxysmal',
          'Associated symptoms: mild malaise, sore throat',
          'No shortness of breath reported, normal O2 sat 98%',
        ],
        confidence: 0.88,
      },
      {
        agent: 'Medical Reasoner',
        icon: Brain,
        role: 'Clinical Decision Support',
        conclusion:
          'Clinical presentation consistent with uncomplicated viral upper respiratory infection. Vital signs stable. Low risk for severe complications.',
        details: [
          'Most likely diagnosis: Viral URI/early bronchitis',
          'Less likely: Bacterial pneumonia (normal SpO2, good air movement)',
          'Vital signs all normal except temperature',
          'No signs of respiratory distress or hypoxia',
        ],
        confidence: 0.85,
      },
      {
        agent: 'Urgency Classifier',
        icon: Zap,
        role: 'ESI Level Assessment',
        conclusion:
          'ESI Level 3: Acute illness but stable vital signs and normal oxygen saturation allow outpatient management. Requires evaluation but not high acuity.',
        details: [
          'Stable vital signs support ESI Level 3',
          'Normal O2 saturation reassuring for pneumonia',
          'Risk Score: 0.42/1.0 (low-moderate)',
          'Expected ED resources: 1-2 (X-ray if needed, supportive care)',
        ],
        confidence: 0.85,
      },
      {
        agent: 'Explainability Agent',
        icon: Lightbulb,
        role: 'Decision Transparency',
        conclusion:
          'Recommend supportive care with CXR if symptoms persist >5 days. Likely viral etiology with good prognosis. Follow up if worsening.',
        details: [
          'Key reassuring factors: Stable vitals, normal SpO2, alert/oriented',
          'No red flags present - can safely wait in moderate acuity queue',
          'Recommendation: Observe, consider CXR, supportive care guidance',
          'Discharge criteria: Able to take fluids, reliable follow-up',
        ],
        confidence: 0.82,
      },
    ],
    triageNotes: 'Patient alert and oriented',
    triageStaff: 'Nurse Gupta',
    createdAt: new Date(),
  },
  {
    id: 'T003',
    patientId: 'P003',
    esiLevel: 1,
    esiLevelConfidence: 0.98,
    symptoms: [
      {
        name: 'Severe Chest Pain',
        category: 'cardiovascular',
        duration: '30 minutes',
        severity: 5,
      },
      {
        name: 'Loss of Consciousness',
        category: 'neurological',
        duration: '5 minutes',
        severity: 5,
      },
    ],
    vitalSigns: {
      systolic: 85,
      diastolic: 52,
      temperature: 36.2,
      heartRate: 142,
      respiratoryRate: 28,
      oxygenSaturation: 89,
      recordedAt: new Date(),
    },
    redFlags: [
      'Severe hypotension',
      'Critical tachycardia',
      'Low oxygen saturation',
      'Loss of consciousness',
    ],
    recommendations: [
      'IMMEDIATE ICU admission',
      'Continuous cardiac monitoring',
      'Emergency cardiology consultation',
    ],
    aiExplanation: {
      primaryFactors: [
        { factor: 'Critical vital sign abnormalities', importance: 0.5 },
        { factor: 'Loss of consciousness', importance: 0.35 },
        { factor: 'Severe symptoms', importance: 0.15 },
      ],
      riskScore: 0.95,
      reasoning: 'Life-threatening emergency requiring immediate intervention',
    },
    reasoningChain: [
      {
        agent: 'Symptom Collector',
        icon: Stethoscope,
        role: 'Symptom Analyzer',
        conclusion:
          'CRITICAL: Severe chest pain (5/5 severity, 30-minute onset) and loss of consciousness (5 minutes duration). Acute, life-threatening presentation.',
        details: [
          'Severe chest pain: crushing, substernal, radiates to back',
          'Loss of consciousness: 5-minute episode, patient confused upon recovery',
          'Witnessed syncope with altered mental status',
          'Acute presentation: symptoms began suddenly',
        ],
        confidence: 0.98,
      },
      {
        agent: 'Medical Reasoner',
        icon: Brain,
        role: 'Clinical Decision Support',
        conclusion:
          'LIFE-THREATENING: Likely acute myocardial infarction or aortic dissection with cardiogenic shock. Syncope suggests hemodynamic compromise. Immediate intervention required.',
        details: [
          'Differential: Acute MI with cardiogenic shock, aortic dissection, massive PE',
          'Critical vital signs: Severe hypotension (85/52), extreme tachycardia (142)',
          'Hypoxia present: SpO2 89% indicates possible pulmonary edema',
          'Syncope with shock physiology is ominous sign',
        ],
        confidence: 0.96,
      },
      {
        agent: 'Urgency Classifier',
        icon: Zap,
        role: 'ESI Level Assessment',
        conclusion:
          'ESI LEVEL 1: IMMEDIATE THREAT TO LIFE. Requires immediate evaluation and aggressive resuscitation. This patient cannot wait and needs emergency department resources immediately.',
        details: [
          'Meets ESI Level 1 criteria: Immediate life threat',
          'Risk Score: 0.95/1.0 (highest acuity)',
          'Expected resources: ICU, multiple specialty consultation, STAT imaging',
          'High mortality risk without intervention',
        ],
        confidence: 0.98,
      },
      {
        agent: 'Explainability Agent',
        icon: Lightbulb,
        role: 'Decision Transparency',
        conclusion:
          'ACTIVATE EMERGENCY PROTOCOL: ICU admission, continuous cardiac monitoring, stat ECG and labs, emergency cardiology consult. Begin resuscitation protocols.',
        details: [
          'NO WAITING: Bypass normal queue, go directly to ICU/resuscitation bay',
          'Immediate interventions: IV access, continuous monitoring, oxygen',
          'Stat diagnostics: 12-lead ECG (immediately), troponin, CTA/angiography',
          'Consider: Thrombolytics or PCI if STEMI, cardiothoracic surgery if dissection',
        ],
        confidence: 0.97,
      },
    ],
    triageNotes: 'CRITICAL - Unconscious, weak pulses',
    triageStaff: 'Dr. Patel',
    createdAt: new Date(),
  },
];

export const mockQueueItems: QueueItem[] = [
  {
    id: 'Q001',
    patientId: 'P001',
    triageResultId: 'T001',
    esiLevel: 2,
    estimatedWaitTime: 15,
    status: 'waiting',
    position: 1,
    createdAt: new Date(),
  },
  {
    id: 'Q002',
    patientId: 'P002',
    triageResultId: 'T002',
    esiLevel: 3,
    estimatedWaitTime: 45,
    status: 'waiting',
    position: 2,
    createdAt: new Date(),
  },
  {
    id: 'Q003',
    patientId: 'P003',
    triageResultId: 'T003',
    esiLevel: 1,
    estimatedWaitTime: 0,
    status: 'in-progress',
    position: 0,
    createdAt: new Date(),
  },
];

// Staff Assignments (Doctor-Patient mapping)
export const mockStaffAssignments = [
  {
    doctorId: 'STAFF-001', // Dr. Sharma
    hospitalId: 'H001',
    assignedPatients: ['P001', 'P002'],
  },
  {
    doctorId: 'STAFF-002', // Another doctor
    hospitalId: 'H001',
    assignedPatients: ['P003'],
  },
];

// Hospital Data
export const mockHospitals = [
  {
    id: 'H001',
    name: 'Apollo Chennai',
    location: 'Chennai, Tamil Nadu',
    totalStaff: 45,
    totalBeds: 250,
  },
];

export const mockFLStatus = {
  currentRound: 7,
  totalRounds: 10,
  previousAccuracy: 89.2,
  currentAccuracy: 91.4,
  hospitals: [
    {
      id: 'H001',
      name: 'Apollo Chennai',
      status: 'contributing' as const,
      lastUpdate: new Date(Date.now() - 2 * 60000), // 2 minutes ago
      patientsContributed: 2847,
    },
    {
      id: 'H002',
      name: 'AIIMS Delhi',
      status: 'contributing' as const,
      lastUpdate: new Date(Date.now() - 5 * 60000), // 5 minutes ago
      patientsContributed: 3156,
    },
    {
      id: 'H003',
      name: 'Fortis Mumbai',
      status: 'contributing' as const,
      lastUpdate: new Date(Date.now() - 1 * 60000), // 1 minute ago
      patientsContributed: 2234,
    },
    {
      id: 'H004',
      name: 'KIMS Hyderabad',
      status: 'offline' as const,
      lastUpdate: new Date(Date.now() - 3600000), // 1 hour ago
      patientsContributed: 1876,
    },
    {
      id: 'H005',
      name: 'Columbia Asia Bangalore',
      status: 'pending' as const,
      lastUpdate: new Date(Date.now() - 900000), // 15 minutes ago
      patientsContributed: 0,
    },
  ],
};
