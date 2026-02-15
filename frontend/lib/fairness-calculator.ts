/**
 * Fairness & Bias Metrics Calculator
 * Analyzes demographic disparities in ESI classification
 */

export type ESILevel = 1 | 2 | 3 | 4 | 5;
export type Gender = 'M' | 'F' | 'Other';
export type AgeGroup = '0-17' | '18-30' | '31-45' | '46-60' | '61+';

export interface TriageRecord {
  patientId: string;
  gender: Gender;
  age: number;
  esiLevel: ESILevel;
  symptoms: string[];
}

export interface DemographicMetrics {
  totalCount: number;
  esiDistribution: Record<ESILevel, number>;
  esiPercentages: Record<ESILevel, number>;
  averageESI: number;
  criticalCount: number; // ESI 1 & 2
  emergencyPercentage: number;
}

export interface FairnessMetrics {
  genderMetrics: {
    M: DemographicMetrics;
    F: DemographicMetrics;
    Other: DemographicMetrics;
  };
  ageMetrics: {
    '0-17': DemographicMetrics;
    '18-30': DemographicMetrics;
    '31-45': DemographicMetrics;
    '46-60': DemographicMetrics;
    '61+': DemographicMetrics;
  };
  disparityRatios: {
    gender: {
      ratio: number; // highest ESI 1-2 rate / lowest
      groups: [Gender, Gender]; // which groups compared
      disparity: number; // percentage difference
    };
    age: {
      ratio: number;
      groups: [AgeGroup, AgeGroup];
      disparity: number;
    };
  };
  equityScore: number; // 0-100 (100 = perfectly fair)
  riskIndicators: BiasIndicator[];
  recommendations: FairnessRecommendation[];
}

export interface BiasIndicator {
  type: 'critical' | 'warning' | 'info';
  demographic: string;
  metric: string;
  value: number;
  expectedRange: [number, number];
  affectedPatients: number;
  description: string;
}

export interface FairnessRecommendation {
  id: string;
  priority: 1 | 2 | 3;
  category: 'process' | 'training' | 'monitoring' | 'policy';
  title: string;
  description: string;
  estimatedImpact: number;
}

/**
 * Convert age number to age group
 */
function getAgeGroup(age: number): AgeGroup {
  if (age < 18) return '0-17';
  if (age < 30) return '18-30';
  if (age < 45) return '31-45';
  if (age < 60) return '46-60';
  return '61+';
}

/**
 * Calculate metrics for a demographic group
 */
function calculateDemographicMetrics(records: TriageRecord[]): DemographicMetrics {
  const esiDistribution: Record<ESILevel, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  records.forEach((record) => {
    esiDistribution[record.esiLevel]++;
  });

  const total = records.length;
  const esiPercentages: Record<ESILevel, number> = {
    1: (esiDistribution[1] / total) * 100,
    2: (esiDistribution[2] / total) * 100,
    3: (esiDistribution[3] / total) * 100,
    4: (esiDistribution[4] / total) * 100,
    5: (esiDistribution[5] / total) * 100,
  };

  const averageESI =
    (1 * esiDistribution[1] +
      2 * esiDistribution[2] +
      3 * esiDistribution[3] +
      4 * esiDistribution[4] +
      5 * esiDistribution[5]) /
    total;

  const criticalCount = esiDistribution[1] + esiDistribution[2];

  return {
    totalCount: total,
    esiDistribution,
    esiPercentages,
    averageESI,
    criticalCount,
    emergencyPercentage: (criticalCount / total) * 100,
  };
}

/**
 * Find disparity ratio between two values
 */
function calculateDisparityRatio(value1: number, value2: number): number {
  if (value1 === 0 || value2 === 0) return 0;
  return Math.max(value1, value2) / Math.min(value1, value2);
}

/**
 * Calculate percentage difference
 */
function calculatePercentageDifference(value1: number, value2: number): number {
  const avg = (value1 + value2) / 2;
  return Math.abs((value1 - value2) / avg) * 100;
}

/**
 * Generate fairness metrics from triage records
 */
export function calculateFairnessMetrics(records: TriageRecord[]): FairnessMetrics {
  // Group by gender
  const genderMetrics: FairnessMetrics['genderMetrics'] = {
    M: calculateDemographicMetrics(records.filter((r) => r.gender === 'M')),
    F: calculateDemographicMetrics(records.filter((r) => r.gender === 'F')),
    Other: calculateDemographicMetrics(records.filter((r) => r.gender === 'Other')),
  };

  // Group by age
  const ageMetrics: FairnessMetrics['ageMetrics'] = {
    '0-17': calculateDemographicMetrics(records.filter((r) => getAgeGroup(r.age) === '0-17')),
    '18-30': calculateDemographicMetrics(records.filter((r) => getAgeGroup(r.age) === '18-30')),
    '31-45': calculateDemographicMetrics(records.filter((r) => getAgeGroup(r.age) === '31-45')),
    '46-60': calculateDemographicMetrics(records.filter((r) => getAgeGroup(r.age) === '46-60')),
    '61+': calculateDemographicMetrics(records.filter((r) => getAgeGroup(r.age) === '61+')),
  };

  // Calculate gender disparity
  const genderRates = {
    M: genderMetrics.M.emergencyPercentage,
    F: genderMetrics.F.emergencyPercentage,
    Other: genderMetrics.Other.emergencyPercentage,
  };

  const genderDisparityEntries = Object.entries(genderRates).sort(
    ([, a], [, b]) => b - a
  ) as [Gender, number][];
  const [highestGenderGroup, highestGenderRate] = genderDisparityEntries[0];
  const [lowestGenderGroup, lowestGenderRate] = genderDisparityEntries[
    genderDisparityEntries.length - 1
  ];

  // Calculate age disparity
  const ageRates = {
    '0-17': ageMetrics['0-17'].emergencyPercentage,
    '18-30': ageMetrics['18-30'].emergencyPercentage,
    '31-45': ageMetrics['31-45'].emergencyPercentage,
    '46-60': ageMetrics['46-60'].emergencyPercentage,
    '61+': ageMetrics['61+'].emergencyPercentage,
  };

  const ageDisparityEntries = Object.entries(ageRates).sort(
    ([, a], [, b]) => b - a
  ) as [AgeGroup, number][];
  const [highestAgeGroup, highestAgeRate] = ageDisparityEntries[0];
  const [lowestAgeGroup, lowestAgeRate] = ageDisparityEntries[
    ageDisparityEntries.length - 1
  ];

  const genderRatio = calculateDisparityRatio(highestGenderRate, lowestGenderRate);
  const ageRatio = calculateDisparityRatio(highestAgeRate, lowestAgeRate);

  // Calculate equity score (0-100)
  // Perfect equity = all groups have similar ESI distributions
  const avgEmergencyRate = (highestGenderRate + lowestGenderRate) / 2;
  const genderEquity = Math.max(0, 100 - calculatePercentageDifference(highestGenderRate, lowestGenderRate) * 1.5);
  const ageEquity = Math.max(0, 100 - calculatePercentageDifference(highestAgeRate, lowestAgeRate));
  const equityScore = (genderEquity + ageEquity) / 2;

  // Identify risk indicators
  const riskIndicators: BiasIndicator[] = [];
  const NORMAL_EMERGENCY_RATE = 20; // 20% is considered normal for ESI 1-2

  // Check gender disparities
  if (genderRatio > 1.3) {
    riskIndicators.push({
      type: 'critical',
      demographic: `Gender (${highestGenderGroup} vs ${lowestGenderGroup})`,
      metric: 'Emergency Triage Rate Disparity',
      value: genderRatio,
      expectedRange: [0.9, 1.1],
      affectedPatients: genderMetrics[highestGenderGroup as Gender].criticalCount,
      description: `${highestGenderGroup === 'M' ? 'Males' : 'Females'} are triaged as emergency ${(genderRatio * 100 - 100).toFixed(1)}% more often`,
    });
  }

  // Check age disparities
  if (ageRatio > 1.4) {
    riskIndicators.push({
      type: 'warning',
      demographic: `Age (${highestAgeGroup} vs ${lowestAgeGroup})`,
      metric: 'Emergency Triage Rate Disparity',
      value: ageRatio,
      expectedRange: [0.9, 1.2],
      affectedPatients: ageMetrics[highestAgeGroup].criticalCount,
      description: `Age group ${highestAgeGroup} has ${((ageRatio - 1) * 100).toFixed(1)}% higher emergency rate`,
    });
  }

  // Check if any group is underrepresented
  const totalPatients = records.length;
  Object.entries(genderMetrics).forEach(([gender, metrics]) => {
    const representation = (metrics.totalCount / totalPatients) * 100;
    if (representation < 5 && metrics.totalCount > 0) {
      riskIndicators.push({
        type: 'info',
        demographic: `Gender: ${gender}`,
        metric: 'Sample Representation',
        value: representation,
        expectedRange: [10, 50],
        affectedPatients: metrics.totalCount,
        description: `Group is underrepresented (${representation.toFixed(1)}%) - results may not be reliable`,
      });
    }
  });

  // Generate recommendations
  const recommendations: FairnessRecommendation[] = [];

  if (genderRatio > 1.3) {
    recommendations.push({
      id: 'gender-bias-training',
      priority: 1,
      category: 'training',
      title: 'Implement Gender Bias Training',
      description: `Significant disparity detected between ${highestGenderGroup === 'M' ? 'male' : 'female'} and ${lowestGenderGroup === 'M' ? 'male' : 'female'} triage rates. Staff training on unconscious bias recommended.`,
      estimatedImpact: 15,
    });
  }

  if (ageRatio > 1.4) {
    recommendations.push({
      id: 'age-protocol-review',
      priority: 1,
      category: 'process',
      title: 'Review Age-Based Triage Protocols',
      description: `Age group ${highestAgeGroup} shows ${((ageRatio - 1) * 100).toFixed(1)}% higher emergency classification. Review triage protocols for potential age-related over/under-triage.`,
      estimatedImpact: 20,
    });
  }

  recommendations.push({
    id: 'fairness-monitoring',
    priority: 2,
    category: 'monitoring',
    title: 'Establish Ongoing Fairness Monitoring',
    description: 'Set up monthly fairness audits to track demographic disparities over time.',
    estimatedImpact: 10,
  });

  recommendations.push({
    id: 'inclusive-data',
    priority: 2,
    category: 'process',
    title: 'Increase Data Diversity',
    description: 'Ensure balanced demographic representation in triage dataset to improve model generalization.',
    estimatedImpact: 25,
  });

  return {
    genderMetrics,
    ageMetrics,
    disparityRatios: {
      gender: {
        ratio: genderRatio,
        groups: [highestGenderGroup, lowestGenderGroup],
        disparity: calculatePercentageDifference(highestGenderRate, lowestGenderRate),
      },
      age: {
        ratio: ageRatio,
        groups: [highestAgeGroup, lowestAgeGroup],
        disparity: calculatePercentageDifference(highestAgeRate, lowestAgeRate),
      },
    },
    equityScore,
    riskIndicators,
    recommendations,
  };
}

/**
 * Generate mock triage data with realistic demographic biases
 * Used for demonstration purposes
 */
export function generateMockFairnessData(sampleSize: number = 500): TriageRecord[] {
  const records: TriageRecord[] = [];
  const genders: Gender[] = ['M', 'F', 'Other'];
  const symptoms = [
    'Chest Pain',
    'Shortness of Breath',
    'Fever',
    'Headache',
    'Abdominal Pain',
    'Back Pain',
  ];

  for (let i = 0; i < sampleSize; i++) {
    const gender = genders[Math.floor(Math.random() * genders.length)];
    const age = Math.floor(Math.random() * 85) + 5; // 5-85 years old
    const ageGroup = getAgeGroup(age);

    let esiLevel: ESILevel;

    // Introduce realistic biases in mock data:
    // 1. Older patients (61+) are triaged as more emergent
    // 2. Female patients have slightly different patterns
    // 3. Rare "Other" gender is under-represented

    const baseEmergencyRate = 0.2; // 20% baseline

    let emergencyProb = baseEmergencyRate;

    // Age bias: 61+ get higher emergency rate
    if (ageGroup === '61+') {
      emergencyProb = 0.35; // 35% emergency rate
    } else if (ageGroup === '46-60') {
      emergencyProb = 0.25;
    }

    // Gender bias: Slight variation (females slightly higher)
    if (gender === 'F') {
      emergencyProb *= 1.1; // 10% more likely to be emergent
    }

    // Generate ESI based on probability
    const rand = Math.random();
    if (rand < emergencyProb * 0.2) {
      esiLevel = 1;
    } else if (rand < emergencyProb) {
      esiLevel = 2;
    } else if (rand < 0.5) {
      esiLevel = 3;
    } else if (rand < 0.8) {
      esiLevel = 4;
    } else {
      esiLevel = 5;
    }

    const symptom = symptoms[Math.floor(Math.random() * symptoms.length)];

    records.push({
      patientId: `patient_${i}`,
      gender,
      age,
      esiLevel,
      symptoms: [symptom],
    });
  }

  return records;
}
