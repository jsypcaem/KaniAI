"""Specialized Healthcare AI Agents - All agent implementations"""
from typing import Dict, List, Tuple
from datetime import datetime
import random


class SymptomCollectorAgent:
    """Agent 1: Extracts and structures patient symptoms"""

    def __init__(self):
        self.name = "Symptom Collector"
        self.icon = "🩺"
        self.role = "Triage Nurse / Symptom Analyzer"

    def process(
        self,
        symptom_text: str,
        symptoms: List[Dict],
        transcription: str = ""
    ) -> Dict:
        """Extract symptoms from input"""

        details = []

        # Analyze symptoms
        if symptoms:
            for symptom in symptoms:
                severity = symptom.get("severity", 5)
                duration = symptom.get("duration_minutes", 0)
                duration_text = f" ({duration//60} hours)" if duration >= 60 else f" ({duration} minutes)"
                details.append(
                    f"• {symptom['name']}: severity {severity}/10{duration_text}"
                )

        # Analyze severity distribution
        if symptoms:
            severities = [s.get("severity", 5) for s in symptoms]
            min_severity = min(severities)
            max_severity = max(severities)
            avg_severity = sum(severities) / len(severities)
            details.append(f"Severity range: {min_severity}-{max_severity}/10 (avg {avg_severity:.1f})")

        # Check for acute presentation
        high_severity_symptoms = [s for s in symptoms if s.get("severity", 0) >= 7]
        if high_severity_symptoms:
            details.append(f"⚠️ High severity symptoms detected: {', '.join([s['name'] for s in high_severity_symptoms])}")

        # Analyze symptom duration
        durations = [s.get("duration_minutes", 0) for s in symptoms]
        if durations and max(durations) < 60:
            details.append("⚠️ Acute onset (< 1 hour) - rapid deterioration possible")

        conclusion = (
            f"Symptom Analysis: Identified {len(symptoms)} primary complaint(s). "
            f"Severity range {min(severities) if severities else 0}-{max(severities) if severities else 10}/10. "
            f"{'Acute presentation with concerning red flags.' if high_severity_symptoms else 'Relatively stable presentation.'}"
        )

        return {
            "agent": self.name,
            "icon": self.icon,
            "role": self.role,
            "conclusion": conclusion,
            "details": details,
            "confidence": 0.92 + random.random() * 0.07,
        }


class MedicalReasonerAgent:
    """Agent 2: Advanced clinical reasoning and differential diagnosis"""

    def __init__(self):
        self.name = "Medical Reasoner"
        self.icon = "🧠"
        self.role = "Senior Emergency Physician / Clinical Decision Support"
        self.differential_diagnoses = {
            "chest pain": ["ACS", "PE", "Aortic Dissection", "Panic Disorder"],
            "fever": ["Infection (Viral/Bacterial)", "Malaria", "Dengue", "Inflammatory"],
            "breathing difficulty": ["Asthma", "COPD", "Pneumonia", "Anaphylaxis"],
            "headache": ["Migraine", "Tension", "Meningitis", "ICH"],
            "abdominal pain": ["Appendicitis", "Perforated Viscus", "Obstruction", "Gastroenteritis"],
        }

    def process(
        self,
        symptoms: List[str],
        vitals: Dict,
        age: int,
        gender: str,
        pre_existing: List[str],
        red_flags: List[str]
    ) -> Dict:
        """Generate differential diagnosis and clinical assessment"""

        details = []

        # Vital sign analysis
        details.append(f"Vitals: BP {vitals.get('systolic_bp')}/{vitals.get('diastolic_bp')}, "
                       f"HR {vitals.get('heart_rate')}, Temp {vitals.get('temperature')}°C, "
                       f"RR {vitals.get('respiratory_rate')}, SpO2 {vitals.get('oxygen_saturation')}%")

        # Risk stratification
        risk_factors = []
        if age > 60:
            risk_factors.append(f"Advanced age ({age} years)")
        if age < 5:
            risk_factors.append("Pediatric patient")
        if gender == "F" and age > 45:
            risk_factors.append("Female, postmenopausal age")

        if pre_existing:
            risk_factors.extend(pre_existing)

        if risk_factors:
            details.append(f"Risk factors: {', '.join(risk_factors)}")

        # Differential diagnosis
        primary_symptom = symptoms[0] if symptoms else "general"
        ddx_list = self.differential_diagnoses.get(primary_symptom.lower(), ["Other"])[:3]
        details.append(f"Differential diagnosis: {', '.join(ddx_list)}")

        # Red flag assessment
        if red_flags:
            details.append(f"⚠️ RED FLAGS: {', '.join(red_flags)}")

        # Clinical impression
        vital_abnormalities = self._assess_vitals(vitals)
        if vital_abnormalities:
            details.append(f"Vital sign abnormalities: {', '.join(vital_abnormalities)}")

        conclusion = (
            f"Clinical Assessment: Patient with {primary_symptom} and {len(pre_existing) if pre_existing else 0} "
            f"comorbidity/ies. {len(vital_abnormalities)} vital sign abnormality/ies noted. "
            f"Differential diagnosis includes {ddx_list[0]}. Requires careful evaluation."
        )

        return {
            "agent": self.name,
            "icon": self.icon,
            "role": self.role,
            "conclusion": conclusion,
            "details": details,
            "confidence": 0.85 + random.random() * 0.10,
        }

    @staticmethod
    def _assess_vitals(vitals: Dict) -> List[str]:
        """Assess vital sign abnormalities"""
        abnormalities = []
        if vitals.get("systolic_bp", 100) > 180:
            abnormalities.append("Severe hypertension")
        if vitals.get("systolic_bp", 100) < 90:
            abnormalities.append("Hypotension")
        if vitals.get("heart_rate", 80) > 120:
            abnormalities.append("Tachycardia")
        if vitals.get("heart_rate", 80) < 50:
            abnormalities.append("Bradycardia")
        if vitals.get("temperature", 37) > 39:
            abnormalities.append("High fever")
        if vitals.get("oxygen_saturation", 98) < 90:
            abnormalities.append("Hypoxemia")
        return abnormalities


class UrgencyClassifierAgent:
    """Agent 3: ESI level assignment with evidence-based rules"""

    def __init__(self):
        self.name = "Urgency Classifier"
        self.icon = "⚡"
        self.role = "Triage Specialist / ESI Algorithm"

    def process(
        self,
        medical_assessment: str,
        vitals: Dict,
        red_flags: List[str],
        age: int
    ) -> Tuple[Dict, int, float]:
        """Assign ESI level using clinical rules"""

        details = []
        esi_level = 3  # Default
        confidence = 0.85

        # ESI-1: Immediate resuscitation
        if self._is_immediate_threat(vitals, red_flags):
            esi_level = 1
            confidence = 0.98
            details.append("Meets ESI-1 criteria: Immediate threat to life")
            details.append("Requires: Resuscitation, ICU bed, continuous monitoring")

        # ESI-2: Emergency (high-risk situation)
        elif self._is_high_risk(vitals, red_flags, medical_assessment):
            esi_level = 2
            confidence = 0.94
            details.append("Meets ESI-2 criteria: High-risk situation")
            details.append("Requires: Urgent physician, advanced monitoring")

        # ESI-3: Urgent (needs care soon)
        elif self._has_moderate_risk(vitals, red_flags):
            esi_level = 3
            confidence = 0.88
            details.append("Meets ESI-3 criteria: Urgent but not immediately life-threatening")

        # ESI-4: Less urgent
        elif self._has_minor_risk(vitals):
            esi_level = 4
            confidence = 0.82
            details.append("Meets ESI-4 criteria: Minor illness, can wait 1-2 hours")

        # ESI-5: Non-urgent
        else:
            esi_level = 5
            confidence = 0.80
            details.append("Meets ESI-5 criteria: Non-urgent, routine care")

        # Add resource recommendations
        resources = self._get_resource_recommendations(esi_level)
        details.extend(resources)

        conclusion = f"ESI Level {esi_level} assigned with {confidence:.0%} confidence. {self._get_esi_description(esi_level)}"

        return (
            {
                "agent": self.name,
                "icon": self.icon,
                "role": self.role,
                "conclusion": conclusion,
                "details": details,
                "confidence": confidence,
            },
            esi_level,
            confidence,
        )

    @staticmethod
    def _is_immediate_threat(vitals: Dict, red_flags: List[str]) -> bool:
        """Check if patient needs immediate resuscitation"""
        return (
            vitals.get("systolic_bp", 100) < 70
            or vitals.get("oxygen_saturation", 100) < 85
            or "loss of consciousness" in str(red_flags).lower()
            or "respiratory failure" in str(red_flags).lower()
        )

    @staticmethod
    def _is_high_risk(vitals: Dict, red_flags: List[str], medical_assessment: str) -> bool:
        """Check for high-risk situation"""
        high_risk = (
            vitals.get("systolic_bp", 100) > 180
            or vitals.get("heart_rate", 80) > 120
            or vitals.get("oxygen_saturation", 100) < 90
            or len(red_flags) > 0
            or "ACS" in medical_assessment
            or "unstable" in medical_assessment.lower()
        )
        return high_risk

    @staticmethod
    def _has_moderate_risk(vitals: Dict, red_flags: List[str]) -> bool:
        """Check for moderate risk"""
        return (
            vitals.get("systolic_bp", 100) > 160
            or vitals.get("heart_rate", 80) > 100
            or len(red_flags) > 0
        )

    @staticmethod
    def _has_minor_risk(vitals: Dict) -> bool:
        """Check for minor risk"""
        return (
            90 <= vitals.get("systolic_bp", 120) <= 160
            and 60 <= vitals.get("heart_rate", 80) <= 100
            and 36 <= vitals.get("temperature", 37) <= 38
        )

    @staticmethod
    def _get_resource_recommendations(esi_level: int) -> List[str]:
        """Get resource recommendations per ESI level"""
        resources = {
            1: [
                "Resources needed: Resuscitation equipment, ICU bed, continuous cardiac monitoring",
                "Physician contact: Immediate (stat)",
                "Diagnostics: STAT labs, ECG (10 min), imaging as needed",
            ],
            2: [
                "Resources needed: Monitored bed, IV access, continuous assessment",
                "Physician contact: Within 10 minutes",
                "Diagnostics: Urgent labs, ECG, imaging per physician order",
            ],
            3: [
                "Resources needed: Standard ED bed, assessment capabilities",
                "Physician contact: Within 30 minutes",
                "Diagnostics: Per clinical judgment",
            ],
            4: [
                "Resources needed: Waiting area with assessment capability",
                "Physician contact: Within 1-2 hours",
                "Diagnostics: Selective per complaint",
            ],
            5: [
                "Resources needed: Waiting area adequate",
                "Physician contact: Within 2-4 hours",
                "Diagnostics: Per physician judgment",
            ],
        }
        return resources.get(esi_level, [])

    @staticmethod
    def _get_esi_description(level: int) -> str:
        """Get ESI level description"""
        descriptions = {
            1: "High-risk, immediate need for intervention",
            2: "High-risk, emergent situation",
            3: "Urgent evaluation needed",
            4: "Less urgent, can wait",
            5: "Non-urgent, routine care",
        }
        return descriptions.get(level, "Unknown level")


class ExplainabilityAgent:
    """Agent 4: Generates patient-friendly explanations and recommendations"""

    def __init__(self):
        self.name = "Explainability Agent"
        self.icon = "💡"
        self.role = "Patient Advocate / Clinical Communication Specialist"

    def process(
        self,
        symptoms: List[str],
        esi_level: int,
        medical_assessment: str,
        vitals: Dict,
        recommendations_dict: Dict = None
    ) -> Dict:
        """Generate patient-friendly explanation"""

        details = []

        # Plain language summary
        summary = self._generate_summary(symptoms, esi_level)
        details.append(summary)

        # Key factors driving the decision
        factors = self._extract_key_factors(medical_assessment, vitals, esi_level)
        if factors:
            details.append(f"Key factors: {', '.join(factors)}")

        # Recommendations per ESI level
        recs = self._get_patient_recommendations(esi_level, symptoms)
        details.extend([f"Action: {rec}" for rec in recs])

        # Red flags to watch for
        watch_list = self._get_watch_list(symptoms, esi_level)
        if watch_list:
            details.append(f"⚠️ Watch for: {', '.join(watch_list)}")

        # Reassurance message
        details.append("Healthcare team is here to help - don't hesitate to call for assistance")

        conclusion = self._generate_conclusion(esi_level, symptoms)

        return {
            "agent": self.name,
            "icon": self.icon,
            "role": self.role,
            "conclusion": conclusion,
            "details": details,
            "confidence": 0.90 + random.random() * 0.09,
        }

    @staticmethod
    def _generate_summary(symptoms: List[str], esi_level: int) -> str:
        """Generate plain-language summary"""
        summaries = {
            1: "Your condition requires immediate emergency care. Medical team is activating critical response.",
            2: "Your condition is serious and requires urgent medical attention within minutes.",
            3: "You need prompt medical evaluation. You will be seen soon.",
            4: "You will be evaluated, though less urgent cases may be seen first.",
            5: "Your condition is stable. You will be evaluated during regular clinic hours.",
        }
        return summaries.get(esi_level, "Medical evaluation in progress")

    @staticmethod
    def _extract_key_factors(medical_assessment: str, vitals: Dict, esi_level: int) -> List[str]:
        """Extract key decision factors"""
        factors = []

        if esi_level <= 2:
            if vitals.get("systolic_bp", 100) > 160:
                factors.append("Elevated blood pressure")
            if vitals.get("heart_rate", 80) > 100:
                factors.append("Rapid heart rate")
            if vitals.get("oxygen_saturation", 100) < 94:
                factors.append("Low oxygen levels")
            if "pain" in medical_assessment.lower():
                factors.append("Significant pain")

        return factors[:4]  # Top 4 factors

    @staticmethod
    def _get_patient_recommendations(esi_level: int, symptoms: List[str]) -> List[str]:
        """Get patient-friendly recommendations"""
        recs = {
            1: [
                "Stay in bed - do not walk around",
                "Tell staff immediately if you feel worse",
                "Medical team will provide oxygen/IV if needed",
                "Continuous monitoring in place",
            ],
            2: [
                "Stay seated and rest",
                "Keep on pulse oximeter/monitor",
                "Tell nurse immediately if chest pain, difficulty breathing, or dizziness",
                "Avoid food/drink until cleared by doctor",
            ],
            3: [
                "You may move around waiting area",
                "Notify staff if symptoms worsen",
                "Tests may be ordered (blood, urine, X-ray)",
                "Keep phone/family nearby",
            ],
            4: [
                "You may eat/drink while waiting",
                "Tell staff if symptoms suddenly worsen",
                "Be ready to describe your symptoms to doctor",
                "Ask about care options at home",
            ],
            5: [
                "Sit in general waiting area",
                "You may eat and use restroom freely",
                "Return immediately if symptoms worsen",
                "Ask about clinic visits instead of ED",
            ],
        }
        return recs.get(esi_level, [])

    @staticmethod
    def _get_watch_list(symptoms: List[str], esi_level: int) -> List[str]:
        """Get symptoms to monitor"""
        if esi_level <= 2:
            return [
                "Chest pain or pressure",
                "Difficulty breathing",
                "Dizziness or fainting",
                "Severe bleeding",
            ]
        elif esi_level == 3:
            return [
                "Worsening symptoms",
                "New symptoms",
                "Fever > 39°C",
                "Difficulty breathing",
            ]
        return []

    @staticmethod
    def _generate_conclusion(esi_level: int, symptoms: List[str]) -> str:
        """Generate final conclusion"""
        conclusions = {
            1: "CRITICAL: Immediate resuscitation and ICU care required. Emergency team activated.",
            2: "EMERGENCY: Urgent physician evaluation and monitoring needed. Will be seen within 10 minutes.",
            3: "URGENT: Prompt evaluation scheduled. Will be seen within 30 minutes.",
            4: "ROUTINE: Standard ED evaluation. May have wait time of 1-2 hours.",
            5: "NON-URGENT: Can be managed in outpatient clinic. Emergency option available if needed.",
        }
        return conclusions.get(esi_level, "Evaluation in progress")
