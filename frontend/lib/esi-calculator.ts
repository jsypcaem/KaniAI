import type { Symptom, VitalSigns, ESILevel } from './types';
import { RED_FLAGS, VITAL_RANGES } from './constants';

interface ESICalculationInput {
  symptoms: Symptom[];
  vitals: VitalSigns;
  age: number;
}

interface ESIResult {
  level: ESILevel;
  confidence: number;
  riskScore: number;
  reasoning: string;
  redFlags: string[];
  primaryFactors: { factor: string; importance: number }[];
}

/**
 * Calculate ESI level based on patient symptoms and vitals
 * This is a simplified mock algorithm - real implementation would use ML
 */
export function calculateESI(input: ESICalculationInput): ESIResult {
  const { symptoms, vitals, age } = input;
  const redFlags: string[] = [];
  const primaryFactors: { factor: string; importance: number }[] = [];
  let riskScore = 0;

  // Check for critical vitals that indicate ESI-1
  const criticalVitals = checkCriticalVitals(vitals);
  if (criticalVitals.length > 0) {
    primaryFactors.push({
      factor: 'Critical vital sign abnormalities',
      importance: 0.5,
    });
    riskScore += 0.5;
    redFlags.push(...criticalVitals);
  }

  // Check for high-risk symptoms
  const highRiskSymptoms = symptoms.filter(
    (s) => s.severity === 5 || RED_FLAGS.some((rf) => s.name.toLowerCase().includes(rf.toLowerCase()))
  );

  if (highRiskSymptoms.length > 0) {
    primaryFactors.push({
      factor: 'Severe or critical symptoms',
      importance: 0.35,
    });
    riskScore += 0.35;
    redFlags.push(
      ...highRiskSymptoms.map((s) => `${s.name} (Severity: ${s.severity}/5)`)
    );
  }

  // Check for abnormal vitals
  const abnormalVitals = checkAbnormalVitals(vitals);
  if (abnormalVitals.length > 0) {
    primaryFactors.push({
      factor: 'Multiple abnormal vital signs',
      importance: 0.15,
    });
    riskScore += 0.15;
    redFlags.push(...abnormalVitals);
  }

  // Age factor
  if (age > 65) {
    primaryFactors.push({
      factor: 'Advanced age (>65 years)',
      importance: 0.05,
    });
    riskScore += 0.05;
  }

  // Determine ESI level based on risk score
  let esiLevel: ESILevel = 5;
  let confidence = 0.85;

  if (riskScore >= 0.8 || criticalVitals.length > 0) {
    esiLevel = 1;
    confidence = 0.98;
  } else if (riskScore >= 0.6 || highRiskSymptoms.length > 2) {
    esiLevel = 2;
    confidence = 0.92;
  } else if (riskScore >= 0.3 || highRiskSymptoms.length > 0 || abnormalVitals.length > 2) {
    esiLevel = 3;
    confidence = 0.85;
  } else if (riskScore >= 0.1 || abnormalVitals.length > 0) {
    esiLevel = 4;
    confidence = 0.78;
  } else {
    esiLevel = 5;
    confidence = 0.72;
  }

  const reasoning = generateReasoning(esiLevel, symptoms, vitals);

  return {
    level: esiLevel,
    confidence,
    riskScore,
    reasoning,
    redFlags,
    primaryFactors,
  };
}

function checkCriticalVitals(vitals: VitalSigns): string[] {
  const critical: string[] = [];

  if (vitals.systolic < 90 || vitals.systolic > 180) {
    critical.push(`Critical systolic BP: ${vitals.systolic} mmHg`);
  }

  if (vitals.heartRate > 130 || vitals.heartRate < 40) {
    critical.push(`Critical heart rate: ${vitals.heartRate} bpm`);
  }

  if (vitals.oxygenSaturation < 90) {
    critical.push(`Critical O₂ saturation: ${vitals.oxygenSaturation}%`);
  }

  if (vitals.respiratoryRate > 30 || vitals.respiratoryRate < 8) {
    critical.push(`Critical respiratory rate: ${vitals.respiratoryRate} breaths/min`);
  }

  return critical;
}

function checkAbnormalVitals(vitals: VitalSigns): string[] {
  const abnormal: string[] = [];

  if (vitals.systolic < VITAL_RANGES.systolic.min || vitals.systolic > VITAL_RANGES.systolic.max) {
    abnormal.push(`Abnormal systolic BP: ${vitals.systolic} mmHg`);
  }

  if (vitals.temperature < VITAL_RANGES.temperature.min || vitals.temperature > VITAL_RANGES.temperature.max) {
    abnormal.push(`Abnormal temperature: ${vitals.temperature}°C`);
  }

  if (vitals.heartRate < VITAL_RANGES.heartRate.min || vitals.heartRate > VITAL_RANGES.heartRate.max) {
    abnormal.push(`Abnormal heart rate: ${vitals.heartRate} bpm`);
  }

  if (vitals.oxygenSaturation < VITAL_RANGES.oxygenSaturation.min) {
    abnormal.push(`Low O₂ saturation: ${vitals.oxygenSaturation}%`);
  }

  return abnormal;
}

function generateReasoning(level: ESILevel, symptoms: Symptom[], vitals: VitalSigns): string {
  const criticalSymptoms = symptoms.filter((s) => s.severity >= 4);

  switch (level) {
    case 1:
      return 'Patient presents with life-threatening symptoms or critical vital signs requiring immediate emergency intervention and continuous monitoring.';
    case 2:
      return `Patient has high-acuity symptoms (${criticalSymptoms.length} severe findings) with abnormal vital signs requiring urgent physician evaluation.`;
    case 3:
      return 'Patient has moderate-acuity symptoms with some abnormal findings requiring standard clinical evaluation and investigations.';
    case 4:
      return 'Patient has mild symptoms with mostly normal vital signs requiring routine clinical evaluation.';
    case 5:
      return 'Patient has minimal or no acute symptoms with stable vital signs suitable for minimal intervention and self-care guidance.';
  }
}
