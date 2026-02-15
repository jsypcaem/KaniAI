"""
CrewAI Multi-Agent Triage Pipeline
4 specialized agents orchestrated for comprehensive patient triage
"""

from crewai import Agent, Task, Crew, Process
from langchain_community.llms import Ollama
from langchain_anthropic import ChatAnthropic
import json
import os
from typing import Dict, List, Optional
from datetime import datetime


class TriageAgentsPipeline:
    """Multi-agent pipeline for medical triage."""

    def __init__(self, use_claude: bool = True):
        """Initialize agents with LLM backend."""
        self.use_claude = use_claude

        # Initialize LLM
        if use_claude:
            self.llm = ChatAnthropic(
                model="claude-opus-4-20250514",
                api_key=os.environ.get("ANTHROPIC_API_KEY")
            )
        else:
            # Fallback to local Ollama if available
            try:
                self.llm = Ollama(model="mistral")
            except:
                print("⚠️  Ollama not available, using mock responses")
                self.llm = None

    def create_symptom_collector_agent(self) -> Agent:
        """Agent 1: Empathetic Medical Interviewer."""
        return Agent(
            role="Empathetic Medical Interviewer",
            goal="Extract comprehensive, structured symptom information from patient input",
            backstory="""You are a compassionate triage nurse with 15 years of experience
            in busy Indian emergency departments. You understand how Indian patients
            describe symptoms - often using colloquial terms, metaphors, or indirect
            descriptions. You speak Hindi, Tamil, and English fluently. You are skilled
            at asking clarifying questions without causing anxiety.""",
            verbose=True,
            allow_delegation=False,
            llm=self.llm if self.use_claude else None
        )

    def create_medical_reasoner_agent(self) -> Agent:
        """Agent 2: Senior Emergency Physician."""
        return Agent(
            role="Senior Emergency Physician",
            goal="Generate differential diagnosis with probability-ranked conditions",
            backstory="""You are a senior emergency medicine physician trained at AIIMS
            with 20 years of experience. You specialize in tropical diseases endemic to
            India (dengue, malaria, TB, chikungunya) and understand seasonal patterns
            (monsoon-related illnesses). You follow ICMR guidelines and WHO protocols.
            You are particularly vigilant about red-flag symptoms that require immediate
            escalation.""",
            verbose=True,
            allow_delegation=False,
            llm=self.llm if self.use_claude else None
        )

    def create_urgency_classifier_agent(self) -> Agent:
        """Agent 3: Triage Classification Specialist."""
        return Agent(
            role="Triage Classification Specialist",
            goal="Assign accurate ESI level with confidence score",
            backstory="""You implement the Emergency Severity Index (ESI) v4 protocol
            with modifications for Indian healthcare context and resource constraints.
            You understand that Indian hospitals often have different resource
            availability than Western settings. You are trained to flag uncertain
            cases for human review rather than making overconfident predictions.""",
            verbose=True,
            allow_delegation=False,
            llm=self.llm if self.use_claude else None
        )

    def create_explainer_agent(self) -> Agent:
        """Agent 4: Clinical Communication Specialist."""
        return Agent(
            role="Clinical Communication Specialist",
            goal="Translate technical triage reasoning into clear explanations",
            backstory="""You bridge the gap between AI systems and human understanding.
            You can explain complex medical decisions in simple terms for patients
            (including those with limited health literacy) while also providing
            detailed technical explanations for clinicians. You present information
            visually when possible.""",
            verbose=True,
            allow_delegation=False,
            llm=self.llm if self.use_claude else None
        )

    def create_triage_tasks(self, patient_input: str, vitals: Dict, history: Dict) -> List[Task]:
        """Create sequential tasks for triage pipeline."""

        symptom_collector = self.create_symptom_collector_agent()
        medical_reasoner = self.create_medical_reasoner_agent()
        urgency_classifier = self.create_urgency_classifier_agent()
        explainer = self.create_explainer_agent()

        tasks = [
            Task(
                description=f"""Analyze the patient's input and extract:
                1. Primary complaint with severity (1-10)
                2. Secondary symptoms
                3. Onset and duration
                4. Aggravating/relieving factors
                5. Associated symptoms

                Patient input: {patient_input}
                Vitals: {json.dumps(vitals)}
                Medical history: {json.dumps(history)}
                """,
                expected_output="""
                {
                    "primary_complaint": {{"symptom": "...", "severity": 1-10}},
                    "secondary_symptoms": [...],
                    "onset": "...",
                    "duration": "...",
                    "aggravating_factors": [...],
                    "relieving_factors": [...],
                    "associated_symptoms": [...]
                }
                """,
                agent=symptom_collector
            ),
            Task(
                description=f"""Based on the structured symptoms, generate:
                1. Top 5 differential diagnoses with probability scores
                2. Red flag symptoms identified (if any)
                3. Supporting evidence from clinical guidelines
                4. Recommended immediate actions

                Use your knowledge of Indian healthcare patterns and tropical diseases.
                """,
                expected_output="""
                {
                    "differentials": [
                        {{"condition": "...", "probability": 0.XX, "evidence": [...]}}
                    ],
                    "red_flags": [...],
                    "guideline_references": [...],
                    "immediate_actions": [...]
                }
                """,
                agent=medical_reasoner
            ),
            Task(
                description="""Based on symptoms and differential diagnosis:
                1. Assign ESI level (1-5) per ESI v4 protocol
                2. Calculate confidence score (0-1)
                3. Flag if uncertainty exceeds threshold
                4. Recommend department routing
                5. Estimate wait time
                """,
                expected_output="""
                {
                    "esi_level": 1-5,
                    "confidence": 0.XX,
                    "uncertainty_flag": true/false,
                    "shap_explanation": {"feature": importance, ...},
                    "department": "...",
                    "estimated_wait_minutes": XX
                }
                """,
                agent=urgency_classifier
            ),
            Task(
                description="""Generate two explanations:
                1. Patient-friendly summary (simple language, reassuring tone)
                2. Clinician report (technical details, reasoning chain)

                Make the patient explanation warm and clear.
                Make the clinician explanation detailed and evidence-based.
                """,
                expected_output="""
                {
                    "patient_summary": "...",
                    "clinician_report": "...",
                    "key_points": [...],
                    "next_steps": [...]
                }
                """,
                agent=explainer
            )
        ]

        return tasks

    def run_pipeline(self, patient_input: str, vitals: Dict, history: Dict) -> Dict:
        """Execute complete triage pipeline."""
        print("\n" + "=" * 60)
        print("🏥 INITIATING KANIÁI TRIAGE PIPELINE")
        print("=" * 60)

        tasks = self.create_triage_tasks(patient_input, vitals, history)

        agents = [
            self.create_symptom_collector_agent(),
            self.create_medical_reasoner_agent(),
            self.create_urgency_classifier_agent(),
            self.create_explainer_agent()
        ]

        crew = Crew(
            agents=agents,
            tasks=tasks,
            process=Process.sequential,
            verbose=True,
            memory=True,
            max_rpm=10
        )

        try:
            result = crew.kickoff(
                inputs={
                    "patient_input": patient_input,
                    "vitals": vitals,
                    "history": history
                }
            )

            return {
                "status": "success",
                "pipeline_output": result,
                "timestamp": datetime.now().isoformat()
            }

        except Exception as e:
            print(f"⚠️  Pipeline error: {str(e)}")
            return {
                "status": "error",
                "error": str(e),
                "fallback_response": self._generate_fallback_response(patient_input, vitals)
            }

    def _generate_fallback_response(self, patient_input: str, vitals: Dict) -> Dict:
        """Generate fallback response if agents fail."""
        print("Using fallback triage logic...")

        # Simple rule-based fallback
        esi_level = 3  # Default to moderate

        # Red flags
        if vitals.get('systolic_bp', 0) < 90 or vitals.get('oxygen_saturation', 100) < 90:
            esi_level = 1
        elif vitals.get('heart_rate', 0) > 120 or vitals.get('temperature', 37) > 39:
            esi_level = 2
        elif vitals.get('pain_severity', 0) >= 7:
            esi_level = 2

        return {
            "esi_level": esi_level,
            "confidence": 0.65,
            "department": self._get_department_for_esi(esi_level),
            "patient_summary": f"Your condition requires prompt medical attention.",
            "reasoning": "Automated fallback triage based on vital signs"
        }

    def _get_department_for_esi(self, esi_level: int) -> str:
        """Map ESI level to department."""
        departments = {
            1: "Emergency/Resuscitation",
            2: "Emergency/Acute Care",
            3: "Urgent Care",
            4: "General OPD",
            5: "Primary Care/OPD"
        }
        return departments.get(esi_level, "General OPD")


# Example usage
def demonstrate_triage():
    """Demonstrate multi-agent triage pipeline."""

    # Initialize pipeline
    pipeline = TriageAgentsPipeline(use_claude=True)

    # Example patient case
    patient_input = "मुझे सीने में दर्द है और सांस लेने में कठिनाई हो रही है"  # Hindi: chest pain + SOB
    vitals = {
        "heart_rate": 105,
        "systolic_bp": 135,
        "diastolic_bp": 85,
        "temperature": 37.2,
        "oxygen_saturation": 94,
        "respiratory_rate": 22,
        "pain_severity": 7
    }
    history = {
        "age": 58,
        "gender": "M",
        "comorbidities": ["diabetes", "hypertension"],
        "medications": ["metformin", "enalapril"],
        "allergies": []
    }

    # Run pipeline
    result = pipeline.run_pipeline(patient_input, vitals, history)

    print("\n" + "=" * 60)
    print("TRIAGE RESULT")
    print("=" * 60)
    print(json.dumps(result, indent=2, default=str))

    return result


if __name__ == "__main__":
    demonstrate_triage()
