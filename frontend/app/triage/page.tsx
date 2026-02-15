'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ArrowRight, Send } from 'lucide-react';
import { ProgressStepper } from '@/components/triage/progress-stepper';
import { PatientInfo } from '@/components/triage/patient-info';
import { SymptomSelector } from '@/components/triage/symptom-selector';
import { VitalSignsInput } from '@/components/triage/vital-signs-input';
import { VoiceRecorder } from '@/components/triage/voice-recorder';
import { LanguageSelector } from '@/components/triage/language-selector';
import { ProcessingOverlay } from '@/components/triage/processing-overlay';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/components/auth/auth-provider';
import type { Symptom, VitalSigns } from '@/lib/types';
import { calculateESI } from '@/lib/esi-calculator';
import { generateReasoningChain } from '@/lib/storage/reasoning-helpers';
import { RECOMMENDATIONS_BY_ESI } from '@/lib/constants';
import {
  getPatientByAbhaId,
  createPatient,
  createTriageResult,
  createQueueItem,
} from '@/lib/storage/local-storage';

const TRIAGE_STEPS = ['Patient Info', 'Symptoms & Voice', 'Vitals', 'Review'];

interface TriageFormData {
  patientInfo: {
    abhaId: string;
    name: string;
    age: string;
    gender: 'M' | 'F' | 'Other';
    phone: string;
  };
  symptoms: Symptom[];
  language: string;
  transcription?: string;
  audioBlob?: Blob;
  vitals: {
    systolic: string;
    diastolic: string;
    temperature: string;
    heartRate: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
}

export default function TriagePage() {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState<TriageFormData>({
    patientInfo: {
      abhaId: '',
      name: '',
      age: '',
      gender: 'M',
      phone: '',
    },
    symptoms: [],
    language: 'en',
    transcription: '',
    vitals: {
      systolic: '',
      diastolic: '',
      temperature: '',
      heartRate: '',
      respiratoryRate: '',
      oxygenSaturation: '',
    },
  });

  const handleNextStep = () => {
    if (currentStep < TRIAGE_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getRedirectUrl = () => {
    if (user?.role === 'staff') {
      if (user.position === 'nurse') {
        return '/queue';
      } else if (user.position === 'doctor') {
        return '/doctor/dashboard';
      } else if (user.position === 'admin') {
        return '/admin/dashboard';
      }
    }
    return '/patient/dashboard';
  };

  const addSymptom = (symptom: Symptom) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: [...prev.symptoms, symptom],
    }));
  };

  const removeSymptom = (symptomName: string) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.filter((s) => s.name !== symptomName),
    }));
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 0:
        return formData.patientInfo.name && formData.patientInfo.age && formData.patientInfo.abhaId;
      case 1:
        return formData.symptoms.length > 0 && formData.audioBlob;
      case 2:
        return formData.vitals.systolic && formData.vitals.temperature && formData.vitals.heartRate;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const handleRecordComplete = (audioBlob: Blob, transcript?: string) => {
    if (transcript) {
      const transcriptData = JSON.parse(transcript);
      setFormData((prev) => ({
        ...prev,
        audioBlob,
        transcription: transcriptData.translated,
      }));
    }
  };

  const handleFinalSubmit = async () => {
    setIsProcessing(true);

    // 1. Find or create patient
    let patient = getPatientByAbhaId(formData.patientInfo.abhaId);
    if (!patient) {
      patient = createPatient({
        abhaId: formData.patientInfo.abhaId,
        name: formData.patientInfo.name,
        age: parseInt(formData.patientInfo.age, 10),
        gender: formData.patientInfo.gender,
        phone: formData.patientInfo.phone,
      });
    }

    // 2. Parse vitals
    const vitals: VitalSigns = {
      systolic: parseFloat(formData.vitals.systolic) || 120,
      diastolic: parseFloat(formData.vitals.diastolic) || 80,
      temperature: parseFloat(formData.vitals.temperature) || 36.5,
      heartRate: parseFloat(formData.vitals.heartRate) || 72,
      respiratoryRate: parseFloat(formData.vitals.respiratoryRate) || 16,
      oxygenSaturation: parseFloat(formData.vitals.oxygenSaturation) || 98,
      recordedAt: new Date(),
    };

    // 3. Calculate ESI
    const esiResult = calculateESI({
      symptoms: formData.symptoms,
      vitals,
      age: patient.age,
    });

    // 4. Generate reasoning chain
    const reasoningChain = generateReasoningChain(esiResult, formData.symptoms, vitals);

    // 5. Get staff name from auth
    const staffName = user?.role === 'staff' ? user.name : undefined;

    // 6. Create triage result
    const triageResult = createTriageResult({
      patientId: patient.id,
      esiLevel: esiResult.level,
      esiLevelConfidence: esiResult.confidence,
      symptoms: formData.symptoms,
      vitalSigns: { ...vitals, recordedAt: vitals.recordedAt } as any,
      redFlags: esiResult.redFlags,
      recommendations: RECOMMENDATIONS_BY_ESI[esiResult.level],
      aiExplanation: {
        primaryFactors: esiResult.primaryFactors,
        riskScore: esiResult.riskScore,
        reasoning: esiResult.reasoning,
      },
      reasoningChain,
      triageStaff: staffName,
    });
    // Serialize recordedAt in the stored result
    const storedVitals = triageResult.vitalSigns as any;
    if (storedVitals.recordedAt instanceof Date) {
      storedVitals.recordedAt = storedVitals.recordedAt.toISOString();
    }

    // 7. Create queue item
    const waitTimes: Record<number, number> = { 1: 0, 2: 15, 3: 45, 4: 90, 5: 120 };
    createQueueItem({
      patientId: patient.id,
      triageResultId: triageResult.id,
      esiLevel: esiResult.level,
      estimatedWaitTime: waitTimes[esiResult.level] || 60,
      status: esiResult.level === 1 ? 'in-progress' : 'waiting',
      position: 0,
    });

    // Simulate processing animation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    window.location.href = getRedirectUrl();
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,97%)]">
      {/* Subtle geometric bg */}
      <div className="absolute top-40 right-0 w-60 h-60 opacity-[0.03] pointer-events-none">
        <div className="pattern-hex w-full h-full" />
      </div>
      <div className="absolute bottom-40 left-0 w-48 h-48 opacity-[0.04] pointer-events-none">
        <div className="pattern-circuit w-full h-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900">Patient Triage</h1>
              <p className="text-sm text-gray-600 mt-1">Multi-step assessment form</p>
            </div>
            <Link href="/">
              <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)]">Back</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 py-6 sm:px-6 lg:px-8 pb-44">
        {/* Progress Stepper */}
        <Card className="mb-6 border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
          <CardContent className="p-6">
            <ProgressStepper steps={TRIAGE_STEPS} currentStep={currentStep} />
          </CardContent>
        </Card>

        {/* Form Sections */}
        <Card className="border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="h-0.5 bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
          <CardHeader className="border-b border-border">
            <CardTitle className="text-xl font-heading">{TRIAGE_STEPS[currentStep]}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div key={currentStep} className="animate-fade-in-up">
            {currentStep === 0 && (
              <PatientInfo
                data={formData.patientInfo}
                onChange={(data) => setFormData({ ...formData, patientInfo: data })}
              />
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <LanguageSelector
                  selected={formData.language}
                  onChange={(lang) => setFormData({ ...formData, language: lang })}
                />

                <div className="border-t pt-6">
                  <h3 className="text-base font-semibold text-gray-900 mb-4">
                    Describe Symptoms
                  </h3>
                  <VoiceRecorder
                    onRecordComplete={handleRecordComplete}
                    language={formData.language}
                  />
                </div>

                <div className="border-t pt-6">
                  <SymptomSelector
                    symptoms={formData.symptoms}
                    onAddSymptom={addSymptom}
                    onRemoveSymptom={removeSymptom}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <VitalSignsInput
                data={formData.vitals}
                onChange={(data) => setFormData({ ...formData, vitals: data })}
              />
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="bg-[hsl(204,75%,96%)] border border-[hsl(204,75%,38%)]/15 rounded-xl p-4">
                  <h3 className="font-semibold text-[hsl(204,75%,25%)] mb-3">Review Information</h3>

                  <Tabs defaultValue="patient" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="patient">Patient</TabsTrigger>
                      <TabsTrigger value="symptoms">Symptoms</TabsTrigger>
                      <TabsTrigger value="vitals">Vitals</TabsTrigger>
                    </TabsList>

                    <TabsContent value="patient" className="mt-4 space-y-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">ABHA ID</p>
                          <p className="font-semibold">{formData.patientInfo.abhaId}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Name</p>
                          <p className="font-semibold">{formData.patientInfo.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Age</p>
                          <p className="font-semibold">{formData.patientInfo.age}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Gender</p>
                          <p className="font-semibold">{formData.patientInfo.gender}</p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="symptoms" className="mt-4">
                      <div className="space-y-2">
                        {formData.symptoms.map((symptom, idx) => (
                          <div
                            key={idx}
                            className="p-3 bg-white border border-border rounded-xl"
                          >
                            <p className="font-semibold">{symptom.name}</p>
                            <p className="text-xs text-gray-600">
                              {symptom.category} • Severity: {symptom.severity}/5
                            </p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="vitals" className="mt-4 space-y-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">BP</p>
                          <p className="font-semibold">
                            {formData.vitals.systolic}/{formData.vitals.diastolic} mmHg
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Temperature</p>
                          <p className="font-semibold">{formData.vitals.temperature}°C</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Heart Rate</p>
                          <p className="font-semibold">{formData.vitals.heartRate} bpm</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">O₂ Saturation</p>
                          <p className="font-semibold">{formData.vitals.oxygenSaturation}%</p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Buttons - Fixed at bottom */}
        <div className="fixed bottom-20 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-border shadow-lg rounded-t-2xl">
          <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex gap-3 justify-between">
            <Button
              variant="outline"
              onClick={handlePreviousStep}
              disabled={currentStep === 0}
              className="flex-1 sm:flex-none rounded-xl btn-press"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            {currentStep < TRIAGE_STEPS.length - 1 ? (
              <Button
                onClick={handleNextStep}
                disabled={!canProceedToNext()}
                className="flex-1 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] rounded-xl shadow-md shadow-primary/20 btn-press"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button
                onClick={handleFinalSubmit}
                className="flex-1 bg-gradient-to-r from-[hsl(82,55%,42%)] to-[hsl(82,55%,48%)] hover:from-[hsl(82,55%,38%)] hover:to-[hsl(82,55%,43%)] rounded-xl shadow-md btn-press"
              >
                <Send className="w-4 h-4 mr-1" />
                Submit Triage
              </Button>
            )}
          </div>
        </div>

        {/* Processing Overlay */}
        <ProcessingOverlay
          isVisible={isProcessing}
          onComplete={() => {
            setIsProcessing(false);
            window.location.href = getRedirectUrl();
          }}
        />
      </div>
    </main>
  );
}
