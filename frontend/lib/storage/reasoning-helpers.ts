import type { Symptom, VitalSigns, ESILevel, StoredReasoningStep } from '@/lib/types';

interface ESIResultInput {
  level: ESILevel;
  confidence: number;
  riskScore: number;
  reasoning: string;
  redFlags: string[];
  primaryFactors: { factor: string; importance: number }[];
}

export function generateReasoningChain(
  esiResult: ESIResultInput,
  symptoms: Symptom[],
  vitals: VitalSigns
): StoredReasoningStep[] {
  const symptomNames = symptoms.map((s) => s.name).join(', ');
  const maxSeverity = Math.max(...symptoms.map((s) => s.severity || 1));
  const symptomDurations = symptoms
    .filter((s) => s.duration)
    .map((s) => `${s.name}: ${s.duration}`)
    .join('; ');

  // Step 1: Symptom Collector
  const collector: StoredReasoningStep = {
    agent: 'Symptom Collector',
    iconName: 'Stethoscope',
    role: 'Symptom Analyzer',
    conclusion: buildCollectorConclusion(symptoms, maxSeverity),
    details: [
      `Primary symptoms: ${symptomNames}`,
      `Max severity: ${maxSeverity}/5`,
      symptomDurations ? `Durations: ${symptomDurations}` : 'Duration information not specified',
      `Total symptoms reported: ${symptoms.length}`,
    ],
    confidence: Math.min(0.98, 0.8 + symptoms.length * 0.04),
  };

  // Step 2: Medical Reasoner
  const reasoner: StoredReasoningStep = {
    agent: 'Medical Reasoner',
    iconName: 'Brain',
    role: 'Clinical Decision Support',
    conclusion: buildReasonerConclusion(esiResult.level, symptoms, vitals),
    details: [
      `Vital signs: BP ${vitals.systolic}/${vitals.diastolic}, HR ${vitals.heartRate}, Temp ${vitals.temperature}°C`,
      `O₂ Saturation: ${vitals.oxygenSaturation}%, RR: ${vitals.respiratoryRate}`,
      `Red flags: ${esiResult.redFlags.length > 0 ? esiResult.redFlags.join(', ') : 'None identified'}`,
      `Risk assessment: ${esiResult.riskScore >= 0.7 ? 'High' : esiResult.riskScore >= 0.4 ? 'Moderate' : 'Low'} risk profile`,
    ],
    confidence: Math.min(0.96, esiResult.confidence - 0.03),
  };

  // Step 3: Urgency Classifier
  const classifier: StoredReasoningStep = {
    agent: 'Urgency Classifier',
    iconName: 'Zap',
    role: 'ESI Level Assessment',
    conclusion: buildClassifierConclusion(esiResult.level, esiResult.riskScore),
    details: [
      `Assigned ESI Level: ${esiResult.level}`,
      `Risk Score: ${esiResult.riskScore.toFixed(2)}/1.0`,
      `Confidence: ${(esiResult.confidence * 100).toFixed(0)}%`,
      `Primary factors: ${esiResult.primaryFactors.map((f) => f.factor).join(', ')}`,
    ],
    confidence: esiResult.confidence,
  };

  // Step 4: Explainability Agent
  const explainer: StoredReasoningStep = {
    agent: 'Explainability Agent',
    iconName: 'Lightbulb',
    role: 'Decision Transparency',
    conclusion: buildExplainerConclusion(esiResult.level, symptoms),
    details: buildExplainerDetails(esiResult),
    confidence: Math.min(0.95, esiResult.confidence - 0.01),
  };

  return [collector, reasoner, classifier, explainer];
}

function buildCollectorConclusion(symptoms: Symptom[], maxSeverity: number): string {
  if (maxSeverity >= 5) {
    return `CRITICAL: ${symptoms.length} symptom(s) identified with maximum severity. Acute, life-threatening presentation requiring immediate evaluation.`;
  }
  if (maxSeverity >= 4) {
    return `High-severity symptoms identified: ${symptoms.map((s) => s.name).join(', ')}. Patient reports significant distress requiring urgent evaluation.`;
  }
  if (maxSeverity >= 3) {
    return `Moderate symptoms identified: ${symptoms.map((s) => s.name).join(', ')}. Patient presents with concerning findings needing clinical evaluation.`;
  }
  return `Mild symptoms identified: ${symptoms.map((s) => s.name).join(', ')}. Patient presents with manageable complaints suitable for standard evaluation.`;
}

function buildReasonerConclusion(level: ESILevel, symptoms: Symptom[], vitals: VitalSigns): string {
  switch (level) {
    case 1:
      return 'LIFE-THREATENING: Critical vital sign abnormalities with severe symptoms. Immediate intervention and continuous monitoring required.';
    case 2:
      return `High-acuity presentation with ${symptoms.length} concerning symptoms. Vital signs show abnormalities requiring urgent physician evaluation. Advanced workup recommended.`;
    case 3:
      return `Clinical presentation consistent with moderate-acuity illness. Vital signs ${vitals.oxygenSaturation >= 95 ? 'mostly stable' : 'show some abnormalities'}. Standard evaluation and investigations warranted.`;
    case 4:
      return 'Mild clinical presentation with mostly normal vital signs. Low risk for acute deterioration. Routine evaluation appropriate.';
    case 5:
      return 'Minimal acuity presentation with stable vital signs. No concerning features identified. Suitable for brief evaluation and self-care guidance.';
  }
}

function buildClassifierConclusion(level: ESILevel, riskScore: number): string {
  switch (level) {
    case 1:
      return `ESI LEVEL 1: IMMEDIATE THREAT TO LIFE. Risk score ${riskScore.toFixed(2)}/1.0. Requires immediate evaluation and aggressive resuscitation.`;
    case 2:
      return `ESI Level 2: High-risk situation. Risk score ${riskScore.toFixed(2)}/1.0. Requires urgent physician evaluation and continuous monitoring.`;
    case 3:
      return `ESI Level 3: Acute illness, stable vitals. Risk score ${riskScore.toFixed(2)}/1.0. Requires standard evaluation but not high acuity care.`;
    case 4:
      return `ESI Level 4: Non-urgent condition. Risk score ${riskScore.toFixed(2)}/1.0. Routine clinical evaluation with minimal resource needs.`;
    case 5:
      return `ESI Level 5: Non-emergent. Risk score ${riskScore.toFixed(2)}/1.0. Minimal intervention needed, suitable for self-care guidance.`;
  }
}

function buildExplainerConclusion(level: ESILevel, symptoms: Symptom[]): string {
  switch (level) {
    case 1:
      return 'ACTIVATE EMERGENCY PROTOCOL: ICU admission, continuous monitoring, stat diagnostics. Begin resuscitation protocols immediately.';
    case 2:
      return `Urgent evaluation recommended for ${symptoms[0]?.name || 'presenting complaint'}. Expedite to physician, obtain necessary diagnostics promptly.`;
    case 3:
      return `Standard evaluation for ${symptoms[0]?.name || 'presenting complaint'}. Patient can safely wait in moderate-acuity queue with monitoring.`;
    case 4:
      return 'Routine evaluation appropriate. Patient can wait in standard queue. Provide comfort measures and discharge planning.';
    case 5:
      return 'Minimal intervention needed. Consider self-care guidance and follow-up instructions. Brief physician encounter sufficient.';
  }
}

function buildExplainerDetails(esiResult: ESIResultInput): string[] {
  const details: string[] = [];

  if (esiResult.redFlags.length > 0) {
    details.push(`Red flags: ${esiResult.redFlags.join(', ')}`);
  } else {
    details.push('No red flags identified - reassuring for safe waiting');
  }

  details.push(
    `Key driving factors: ${esiResult.primaryFactors.map((f) => `${f.factor} (${(f.importance * 100).toFixed(0)}%)`).join(', ')}`
  );

  if (esiResult.level <= 2) {
    details.push('Recommendation: Expedite evaluation, obtain urgent diagnostics');
    details.push('Monitor: Continuous vital sign monitoring recommended');
  } else {
    details.push('Recommendation: Standard evaluation pathway');
    details.push('Follow-up: Return if symptoms worsen or new symptoms develop');
  }

  return details;
}
