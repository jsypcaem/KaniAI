import type { ComponentType } from 'react';
import type { ESILevel } from './types';
import {
  User,
  Wind,
  Utensils,
  Heart,
  Brain,
  Stethoscope,
  AlertTriangle,
  AlertCircle,
  Clock,
  CheckCircle,
  Shield,
  Armchair,
  MessageCircle,
  Smartphone,
  Ban,
  Bell,
  Pill,
  Hourglass,
  Eye,
  FlaskConical,
  Smile,
  GlassWater,
  MessageSquare,
  Home,
  Hospital,
  Droplets,
  RefreshCw,
  CircleAlert,
  Phone,
  Printer,
} from 'lucide-react';

// ESI Color Mapping
export const ESI_COLORS: Record<ESILevel, { bg: string; text: string; hex: string }> = {
  1: { bg: 'bg-red-500', text: 'text-white', hex: '#EF4444' },
  2: { bg: 'bg-orange-500', text: 'text-white', hex: '#F97316' },
  3: { bg: 'bg-yellow-500', text: 'text-gray-900', hex: '#EAB308' },
  4: { bg: 'bg-green-500', text: 'text-white', hex: '#22C55E' },
  5: { bg: 'bg-blue-500', text: 'text-white', hex: '#3B82F6' },
};

// ESI Level Descriptions
export const ESI_DESCRIPTIONS: Record<ESILevel, string> = {
  1: 'Emergent - Requires immediate care',
  2: 'Urgent - High priority care',
  3: 'Semi-Urgent - Standard priority',
  4: 'Non-Urgent - Low priority',
  5: 'Non-Emergent - Minimal priority',
};

// Symptom Categories
export const SYMPTOM_CATEGORIES: Array<{
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  { id: 'general', label: 'General', icon: User },
  { id: 'respiratory', label: 'Respiratory', icon: Wind },
  { id: 'gastrointestinal', label: 'Digestive', icon: Utensils },
  { id: 'cardiovascular', label: 'Heart/Chest', icon: Heart },
  { id: 'neurological', label: 'Neurological', icon: Brain },
  { id: 'other', label: 'Other', icon: Stethoscope },
];

// Common Symptoms by Category
export const COMMON_SYMPTOMS = {
  general: ['Fever', 'Fatigue', 'Chills', 'Weakness', 'Weight Loss'],
  respiratory: ['Cough', 'Shortness of Breath', 'Sore Throat', 'Congestion', 'Wheezing'],
  gastrointestinal: ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal Pain', 'Loss of Appetite'],
  cardiovascular: ['Chest Pain', 'Palpitations', 'Dizziness', 'Leg Swelling', 'High Blood Pressure'],
  neurological: ['Headache', 'Dizziness', 'Memory Loss', 'Confusion', 'Seizures'],
  other: ['Injury', 'Skin Rash', 'Joint Pain', 'Bleeding', 'Other'],
};

// Red Flag Symptoms
export const RED_FLAGS = [
  'Severe chest pain',
  'Difficulty breathing',
  'Loss of consciousness',
  'Severe bleeding',
  'Severe abdominal pain',
  'Acute neurological changes',
  'Seizures',
];

// Normal Vital Sign Ranges
export const VITAL_RANGES = {
  systolic: { min: 90, max: 140, units: 'mmHg' },
  diastolic: { min: 60, max: 90, units: 'mmHg' },
  temperature: { min: 36.1, max: 37.5, units: '°C' },
  heartRate: { min: 60, max: 100, units: 'bpm' },
  respiratoryRate: { min: 12, max: 20, units: 'breaths/min' },
  oxygenSaturation: { min: 95, max: 100, units: '%' },
};

// Languages
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
];

// Recommendations by ESI Level
export const RECOMMENDATIONS_BY_ESI: Record<ESILevel, string[]> = {
  1: [
    'Immediate physician evaluation',
    'Consider ICU admission',
    'Continuous monitoring required',
  ],
  2: ['Urgent physician evaluation', 'Advanced imaging may be needed', 'Monitor vital signs closely'],
  3: ['Standard physician evaluation', 'Routine investigations', 'Follow-up care plan needed'],
  4: ['Routine clinical evaluation', 'Basic investigations if needed', 'Home care with follow-up'],
  5: ['Self-care advice', 'Home remedies', 'Follow-up if symptoms persist'],
};

// Patient-Friendly ESI Descriptions
export const ESI_PATIENT_DESCRIPTIONS: Record<ESILevel, {
  headline: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
  colorClass: string;
  bgClass: string;
  borderClass: string;
}> = {
  1: {
    headline: 'You Need Help Right Now',
    body: 'Your condition is serious and needs immediate medical attention. Please stay calm. The doctors are coming to help you right away.',
    icon: AlertTriangle,
    colorClass: 'text-red-600',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-200',
  },
  2: {
    headline: 'You Need Urgent Care',
    body: 'Your condition is serious and needs prompt medical attention. You will be seen soon. Please stay in your seat and alert staff if you feel worse.',
    icon: AlertCircle,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
  },
  3: {
    headline: 'You Will Be Seen Soon',
    body: 'Your condition needs medical evaluation today. You may need to wait a bit longer, but the doctors will see you. Let us know if you feel worse.',
    icon: Clock,
    colorClass: 'text-yellow-600',
    bgClass: 'bg-yellow-50',
    borderClass: 'border-yellow-200',
  },
  4: {
    headline: 'You Will Be Seen',
    body: 'Your condition can be evaluated in the normal waiting time. The doctors will see you today. You can relax while you wait.',
    icon: CheckCircle,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-50',
    borderClass: 'border-green-200',
  },
  5: {
    headline: 'You Are Being Seen',
    body: 'Your condition is mild. The doctors can help you today. You may wait in the general area while you wait for your turn.',
    icon: Shield,
    colorClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
  },
};

// Patient-Friendly Next Steps Guidance
export const ESI_PATIENT_NEXT_STEPS: Record<ESILevel, Array<{
  step: string;
  icon: ComponentType<{ className?: string }>;
  detail: string;
}>> = {
  1: [
    {
      step: 'Stay Put',
      icon: Armchair,
      detail: 'Stay exactly where you are. Do not move. Help is coming to you immediately.',
    },
    {
      step: 'Tell the Doctors Everything',
      icon: MessageCircle,
      detail: 'When doctors arrive, tell them exactly how you feel and what has been happening. Be honest about your pain level.',
    },
    {
      step: 'Call Your Family',
      icon: Smartphone,
      detail: 'Ask the nurse to call a family member for you. They should come to the hospital right now.',
    },
    {
      step: 'Nothing to Eat or Drink',
      icon: Ban,
      detail: 'Do not eat, drink, or chew anything. You may need emergency treatment soon.',
    },
  ],
  2: [
    {
      step: 'Stay Seated Safely',
      icon: Armchair,
      detail: 'Remain in a comfortable seat. Do not walk around. Stay calm and wait for your name to be called.',
    },
    {
      step: 'Press Call Button If Needed',
      icon: Bell,
      detail: 'If you feel much worse—more pain, trouble breathing, or confusion—press the call button immediately.',
    },
    {
      step: 'Bring Your Medicines',
      icon: Pill,
      detail: 'Show all your medicines to the doctor and nurse. Tell them if you have any allergies.',
    },
    {
      step: 'Tell Your Family',
      icon: Smartphone,
      detail: 'You can call your family to let them know where you are. Tell them the hospital name and that you are waiting for the doctor.',
    },
  ],
  3: [
    {
      step: 'Wait Your Turn',
      icon: Hourglass,
      detail: 'Your doctor will call your name soon. Stay in the waiting area and listen for your name.',
    },
    {
      step: 'Watch for Warning Signs',
      icon: Eye,
      detail: 'If you feel much worse, such as severe pain, trouble breathing, or chest pain, tell the nurse immediately.',
    },
    {
      step: 'Tests May Be Needed',
      icon: FlaskConical,
      detail: 'The doctor may ask for blood tests or urine tests. This helps them understand what is happening.',
    },
    {
      step: 'Keep Your Phone On',
      icon: Smartphone,
      detail: 'Keep your phone with you in case the hospital needs to call you or your family.',
    },
  ],
  4: [
    {
      step: 'Wait Patiently',
      icon: Smile,
      detail: 'You can wait in the waiting room. You may wait a while, but the doctor will see you.',
    },
    {
      step: 'You Can Eat and Drink',
      icon: GlassWater,
      detail: 'You can drink water or have a light snack while you wait. Try to stay comfortable.',
    },
    {
      step: 'Get Ready to Explain',
      icon: MessageSquare,
      detail: 'Think about your symptoms. When the doctor asks, explain when they started and how they feel.',
    },
    {
      step: 'Ask About Home Care',
      icon: Home,
      detail: 'Ask the doctor if you can go home to rest or if you need to stay for more care.',
    },
  ],
  5: [
    {
      step: 'Wait in the General Area',
      icon: Armchair,
      detail: 'You can wait in the general seating area. Listen for your name to be called.',
    },
    {
      step: 'Consider a Clinic Visit',
      icon: Hospital,
      detail: 'If you prefer, ask about visiting a nearby Primary Health Center (PHC) for non-emergency care.',
    },
    {
      step: 'Rest and Hydrate',
      icon: Droplets,
      detail: 'Drink water and rest while you wait. Taking care of yourself helps the doctor help you better.',
    },
    {
      step: 'Return If Worse',
      icon: RefreshCw,
      detail: 'If your symptoms get worse in the next few hours or days, come back to the hospital.',
    },
  ],
};

// Emergency Action Button Texts
export const ESI_EMERGENCY_ACTIONS: Record<1 | 2, {
  alertNurseText: string;
  alertNurseIcon: ComponentType<{ className?: string }>;
  familyCallText: string;
  familyCallIcon: ComponentType<{ className?: string }>;
  printText: string;
  printIcon: ComponentType<{ className?: string }>;
  bannerText: string;
  bannerBg: string;
  borderColor: string;
}> = {
  1: {
    alertNurseText: 'Alert Nurse Now',
    alertNurseIcon: CircleAlert,
    familyCallText: 'Call Family',
    familyCallIcon: Phone,
    printText: 'Print Results',
    printIcon: Printer,
    bannerText: 'CRITICAL: You need immediate medical attention. A doctor is being called to help you right away.',
    bannerBg: 'bg-red-600',
    borderColor: 'border-red-700',
  },
  2: {
    alertNurseText: 'Alert Nurse',
    alertNurseIcon: AlertCircle,
    familyCallText: 'Call Family',
    familyCallIcon: Phone,
    printText: 'Print Results',
    printIcon: Printer,
    bannerText: 'URGENT: You need prompt medical attention. You will be seen very soon.',
    bannerBg: 'bg-orange-600',
    borderColor: 'border-orange-700',
  },
};

// English Language Strings
export const STRINGS_EN = {
  // Titles
  'page.queue': 'Patient Queue',
  'page.triage': 'New Patient Triage',
  'page.patient': 'Patient Details',
  'page.admin': 'Admin Analytics',

  // Queue
  'queue.title': 'Patient Queue',
  'queue.totalPatients': 'Total Patients',
  'queue.empty': 'Queue is empty',
  'queue.call': 'Call Patient',
  'queue.markSeen': 'Mark Seen',

  // Triage
  'triage.title': 'Patient Triage',
  'triage.patientInfo': 'Patient Information',
  'triage.symptoms': 'Symptoms',
  'triage.vitals': 'Vital Signs',
  'triage.review': 'Review & Submit',
  'triage.voice': 'Voice Recording',
  'triage.addSymptom': 'Add Symptom',
  'triage.submitTriage': 'Submit Triage',

  // Vital Signs
  'vitals.systolic': 'Systolic BP',
  'vitals.diastolic': 'Diastolic BP',
  'vitals.temperature': 'Temperature',
  'vitals.heartRate': 'Heart Rate',
  'vitals.respiratoryRate': 'Respiratory Rate',
  'vitals.oxygenSaturation': 'Oxygen Saturation',

  // Results
  'result.esiLevel': 'ESI Level',
  'result.confidence': 'Confidence',
  'result.recommendations': 'Recommendations',
  'result.redFlags': 'Red Flags Detected',
  'result.explanation': 'AI Explanation',

  // Admin
  'admin.metrics': 'Queue Metrics',
  'admin.distribution': 'ESI Distribution',
  'admin.responseTime': 'Response Time',
  'admin.staffPerformance': 'Staff Performance',

  // Common
  'common.back': 'Back',
  'common.submit': 'Submit',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.edit': 'Edit',
  'common.delete': 'Delete',
  'common.next': 'Next',
  'common.previous': 'Previous',
  'common.loading': 'Loading...',
  'common.error': 'Error',
  'common.success': 'Success',
};

// Hindi Language Strings
export const STRINGS_HI = {
  // Titles
  'page.queue': 'रोगी कतार',
  'page.triage': 'नया रोगी छंटाई',
  'page.patient': 'रोगी विवरण',
  'page.admin': 'प्रशासन विश्लेषण',

  // Queue
  'queue.title': 'रोगी कतार',
  'queue.totalPatients': 'कुल रोगी',
  'queue.empty': 'कतार खाली है',
  'queue.call': 'रोगी को बुलाएं',
  'queue.markSeen': 'देखा हुआ चिह्नित करें',

  // Common
  'common.back': 'वापस',
  'common.submit': 'जमा करें',
  'common.cancel': 'रद्द करें',
  'common.loading': 'लोड हो रहा है...',
};

export default {
  ESI_COLORS,
  ESI_DESCRIPTIONS,
  ESI_PATIENT_DESCRIPTIONS,
  ESI_PATIENT_NEXT_STEPS,
  ESI_EMERGENCY_ACTIONS,
  SYMPTOM_CATEGORIES,
  COMMON_SYMPTOMS,
  RED_FLAGS,
  VITAL_RANGES,
  LANGUAGES,
  STRINGS_EN,
  STRINGS_HI,
};
