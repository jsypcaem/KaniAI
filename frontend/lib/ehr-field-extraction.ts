/**
 * EHR Field Extraction
 * Maps PDF text to triage form fields with confidence scoring
 */

export interface ExtractedEHRData {
  patientName?: string;
  dateOfBirth?: string;
  age?: string;
  gender?: string;
  phone?: string;
  address?: string;
  medicalHistory: string[];
  currentMedications: string[];
  allergies: string[];
  vitals?: {
    systolic?: string;
    diastolic?: string;
    temperature?: string;
    heartRate?: string;
    respiratoryRate?: string;
    oxygenSaturation?: string;
  };
  diagnosticCodes?: string[];
  extractionConfidence: Record<string, number>;
}

// Regex patterns for field extraction
const EXTRACTION_PATTERNS = {
  // Patient name - look for "Name: John Doe" or "Patient Name: John Doe"
  patientName:
    /(?:patient\s+)?(?:name|pt name)[\s:]*([A-Za-z\s]+?)(?:\n|$|\||Age)/i,

  // Date of birth - multiple formats
  dateOfBirth:
    /(?:date\s+of\s+birth|dob|birth\s+date)[\s:]*(\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4})/i,

  // Age
  age: /(?:age)[\s:]*(\d{1,3})\s*(?:years?|yrs?|y\.o\.)?/i,

  // Gender
  gender: /(?:gender|sex)[\s:]*([MF]|Male|Female|Other)/i,

  // Phone number
  phone: /(?:phone|contact|tel)[\s:]*(\+?[\d\s\-\(\)]{10,})/i,

  // Blood pressure
  systolic: /(?:systolic|bp|blood\s+pressure)[\s:]*(\d{2,3})\s*(?:\/|mmHg)/i,
  diastolic: /\/\s*(\d{2,3})\s*(?:mmhg)?/i,

  // Temperature
  temperature:
    /(?:temperature|temp)[\s:]*(\d{2}\.\d|\d{2})[\s]*(?:°?C|celsius|°f|fahrenheit)?/i,

  // Heart rate
  heartRate: /(?:heart\s+rate|pulse|hr)[\s:]*(\d{2,3})\s*(?:bpm)?/i,

  // Respiratory rate
  respiratoryRate:
    /(?:respiratory\s+rate|rr|resp\s+rate)[\s:]*(\d{1,2})\s*(?:breaths?\/min)?/i,

  // Oxygen saturation
  oxygenSaturation: /(?:oxygen\s+saturation|o2\s+sat|spo2)[\s:]*(\d{2,3})\s*(?:%)?/i,

  // Medical history conditions
  medicalHistory:
    /(?:medical\s+history|past\s+medical\s+history|pmh)[\s:]*(.+?)(?:\n\n|current|medications|allergies|vital)/i,

  // Medications
  medications:
    /(?:current\s+)?(?:medications|drugs|medicines)[\s:]*(.+?)(?:\n\n|allergies|vital|examination)/i,

  // Allergies
  allergies:
    /(?:allergies|drug\s+allergies|nkda)[\s:]*(.+?)(?:\n\n|medications|vital|examination|$)/i,
};

/**
 * Extract EHR data from PDF text
 */
export function extractEHRData(pdfText: string): ExtractedEHRData {
  const confidence: Record<string, number> = {};

  // Extract patient name
  let patientName: string | undefined;
  const nameMatch = pdfText.match(EXTRACTION_PATTERNS.patientName);
  if (nameMatch) {
    patientName = nameMatch[1].trim().replace(/\s+/g, ' ');
    confidence.patientName = 0.85; // High confidence pattern match
  }

  // Extract date of birth
  let dateOfBirth: string | undefined;
  const dobMatch = pdfText.match(EXTRACTION_PATTERNS.dateOfBirth);
  if (dobMatch) {
    dateOfBirth = dobMatch[1];
    confidence.dateOfBirth = 0.9;
  }

  // Extract age
  let age: string | undefined;
  const ageMatch = pdfText.match(EXTRACTION_PATTERNS.age);
  if (ageMatch) {
    age = ageMatch[1];
    confidence.age = 0.95;
  }

  // Extract gender
  let gender: string | undefined;
  const genderMatch = pdfText.match(EXTRACTION_PATTERNS.gender);
  if (genderMatch) {
    const genderValue = genderMatch[1].toUpperCase();
    gender =
      genderValue === 'M' || genderValue === 'MALE'
        ? 'M'
        : genderValue === 'F' || genderValue === 'FEMALE'
          ? 'F'
          : 'Other';
    confidence.gender = 0.9;
  }

  // Extract phone
  let phone: string | undefined;
  const phoneMatch = pdfText.match(EXTRACTION_PATTERNS.phone);
  if (phoneMatch) {
    phone = phoneMatch[1].replace(/\s+/g, '').replace(/[^\d+]/g, '').slice(-10);
    confidence.phone = 0.7; // Lower confidence for phone (can have noise)
  }

  // Extract vitals
  const vitals: ExtractedEHRData['vitals'] = {};

  const systolicMatch = pdfText.match(EXTRACTION_PATTERNS.systolic);
  if (systolicMatch) {
    vitals.systolic = systolicMatch[1];
    confidence.vitals_systolic = 0.95;
  }

  const diastolicMatch = pdfText.match(EXTRACTION_PATTERNS.diastolic);
  if (diastolicMatch) {
    vitals.diastolic = diastolicMatch[1];
    confidence.vitals_diastolic = 0.9;
  }

  const temperatureMatch = pdfText.match(EXTRACTION_PATTERNS.temperature);
  if (temperatureMatch) {
    vitals.temperature = temperatureMatch[1];
    confidence.vitals_temperature = 0.85;
  }

  const heartRateMatch = pdfText.match(EXTRACTION_PATTERNS.heartRate);
  if (heartRateMatch) {
    vitals.heartRate = heartRateMatch[1];
    confidence.vitals_heartRate = 0.9;
  }

  const respRateMatch = pdfText.match(EXTRACTION_PATTERNS.respiratoryRate);
  if (respRateMatch) {
    vitals.respiratoryRate = respRateMatch[1];
    confidence.vitals_respiratoryRate = 0.85;
  }

  const o2SatMatch = pdfText.match(EXTRACTION_PATTERNS.oxygenSaturation);
  if (o2SatMatch) {
    vitals.oxygenSaturation = o2SatMatch[1];
    confidence.vitals_oxygenSaturation = 0.9;
  }

  // Extract medical history
  const medicalHistory: string[] = [];
  const historyMatch = pdfText.match(EXTRACTION_PATTERNS.medicalHistory);
  if (historyMatch) {
    const historyText = historyMatch[1];
    // Split by common separators and clean up
    const conditions = historyText
      .split(/[,;-]\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 2 && s.length < 100);
    medicalHistory.push(...conditions.slice(0, 5)); // Limit to 5 items
    confidence.medicalHistory = 0.7; // Lower confidence for extracted lists
  }

  // Extract medications
  const medications: string[] = [];
  const medsMatch = pdfText.match(EXTRACTION_PATTERNS.medications);
  if (medsMatch) {
    const medsText = medsMatch[1];
    const meds = medsText
      .split(/[\n,;]\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 2 && s.length < 100)
      .map((s) => {
        // Extract just the drug name (remove dosages)
        const match = s.match(/^([A-Za-z]+)/);
        return match ? match[1] : s;
      });
    medications.push(...meds.slice(0, 5));
    confidence.medications = 0.65; // Variable confidence depending on format
  }

  // Extract allergies
  const allergies: string[] = [];
  const allergiesMatch = pdfText.match(EXTRACTION_PATTERNS.allergies);
  if (allergiesMatch) {
    const allergiesText = allergiesMatch[1];
    const allergy = allergiesText
      .split(/[,;]\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 1 && s.length < 50);
    allergies.push(...allergy.slice(0, 5));
    confidence.allergies = 0.8;
  }

  return {
    patientName,
    dateOfBirth,
    age,
    gender,
    phone,
    medicalHistory,
    currentMedications: medications,
    allergies,
    vitals: Object.keys(vitals).length > 0 ? vitals : undefined,
    extractionConfidence: confidence,
  };
}

/**
 * Get extraction quality score (0-100)
 */
export function getExtractionQualityScore(data: ExtractedEHRData): number {
  const scores = Object.values(data.extractionConfidence);
  if (scores.length === 0) return 0;
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100);
}

/**
 * Merge extracted data with existing form data
 */
export function mergeExtractedWithForm(
  extracted: ExtractedEHRData,
  existingData: any
): any {
  return {
    patientInfo: {
      ...existingData.patientInfo,
      ...(extracted.patientName && { name: extracted.patientName }),
      ...(extracted.age && { age: extracted.age }),
      ...(extracted.gender && { gender: extracted.gender }),
      ...(extracted.phone && { phone: extracted.phone }),
    },
    vitals: {
      ...existingData.vitals,
      ...(extracted.vitals?.systolic && { systolic: extracted.vitals.systolic }),
      ...(extracted.vitals?.diastolic && { diastolic: extracted.vitals.diastolic }),
      ...(extracted.vitals?.temperature && {
        temperature: extracted.vitals.temperature,
      }),
      ...(extracted.vitals?.heartRate && { heartRate: extracted.vitals.heartRate }),
      ...(extracted.vitals?.respiratoryRate && {
        respiratoryRate: extracted.vitals.respiratoryRate,
      }),
      ...(extracted.vitals?.oxygenSaturation && {
        oxygenSaturation: extracted.vitals.oxygenSaturation,
      }),
    },
  };
}
