'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Save, AlertTriangle } from 'lucide-react';
import { ProgressStepper } from '@/components/triage/progress-stepper';
import { PatientInfo } from '@/components/triage/patient-info';
import { SymptomSelector } from '@/components/triage/symptom-selector';
import { VitalSignsInput } from '@/components/triage/vital-signs-input';
import { useAuth } from '@/components/auth/auth-provider';
import { useTriageResults, usePatients } from '@/lib/hooks/use-store';
import { updateTriageResult, updateQueueItem, getQueueItemByTriageResultId } from '@/lib/storage/local-storage';
import { calculateESI } from '@/lib/esi-calculator';
import { generateReasoningChain } from '@/lib/storage/reasoning-helpers';
import { RECOMMENDATIONS_BY_ESI } from '@/lib/constants';
import type { Symptom, VitalSigns } from '@/lib/types';

const TRIAGE_STEPS = ['Patient Info', 'Symptoms', 'Vitals', 'Review'];

interface TriageFormData {
  patientInfo: {
    abhaId: string;
    name: string;
    age: string;
    gender: 'M' | 'F' | 'Other';
    phone: string;
  };
  symptoms: Symptom[];
  vitals: {
    systolic: string;
    diastolic: string;
    temperature: string;
    heartRate: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
}

export default function DoctorEditTriagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const { data: triageResultsData } = useTriageResults();
  const { data: patientsData } = usePatients();
  const triageResult = triageResultsData.find((t) => t.id === id);
  const patient = triageResult ? patientsData.find((p) => p.id === triageResult.patientId) : null;

  const [formData, setFormData] = useState<TriageFormData>({
    patientInfo: {
      abhaId: patient?.abhaId || '',
      name: patient?.name || '',
      age: patient?.age.toString() || '',
      gender: (patient?.gender as 'M' | 'F' | 'Other') || 'M',
      phone: patient?.phone || '',
    },
    symptoms: triageResult?.symptoms || [],
    vitals: {
      systolic: triageResult?.vitalSigns.systolic.toString() || '',
      diastolic: triageResult?.vitalSigns.diastolic.toString() || '',
      temperature: triageResult?.vitalSigns.temperature.toString() || '',
      heartRate: triageResult?.vitalSigns.heartRate.toString() || '',
      respiratoryRate: triageResult?.vitalSigns.respiratoryRate.toString() || '',
      oxygenSaturation: triageResult?.vitalSigns.oxygenSaturation.toString() || '',
    },
  });

  if (!user || user.role !== 'staff' || user.position !== 'doctor') {
    return null;
  }

  if (!triageResult || !patient) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(82,55%,97%)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-2 border-red-200 bg-red-50 rounded-xl">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <p className="text-lg font-semibold text-red-900 mb-4">Triage Record Not Found</p>
            <Link href="/">
              <Button className="bg-red-600 hover:bg-red-600 rounded-xl">Back to Queue</Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    );
  }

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

  const handleSave = async () => {
    setIsSaving(true);

    // Parse vitals
    const vitals: VitalSigns = {
      systolic: parseFloat(formData.vitals.systolic) || 120,
      diastolic: parseFloat(formData.vitals.diastolic) || 80,
      temperature: parseFloat(formData.vitals.temperature) || 36.5,
      heartRate: parseFloat(formData.vitals.heartRate) || 72,
      respiratoryRate: parseFloat(formData.vitals.respiratoryRate) || 16,
      oxygenSaturation: parseFloat(formData.vitals.oxygenSaturation) || 98,
      recordedAt: new Date(),
    };

    // Recalculate ESI
    const esiResult = calculateESI({
      symptoms: formData.symptoms,
      vitals,
      age: parseInt(formData.patientInfo.age, 10) || 30,
    });

    // Regenerate reasoning chain
    const reasoningChain = generateReasoningChain(esiResult, formData.symptoms, vitals);

    // Update triage result
    updateTriageResult(id, {
      esiLevel: esiResult.level,
      esiLevelConfidence: esiResult.confidence,
      symptoms: formData.symptoms,
      vitalSigns: { ...vitals, recordedAt: vitals.recordedAt.toISOString() } as any,
      redFlags: esiResult.redFlags,
      recommendations: RECOMMENDATIONS_BY_ESI[esiResult.level],
      aiExplanation: {
        primaryFactors: esiResult.primaryFactors,
        riskScore: esiResult.riskScore,
        reasoning: esiResult.reasoning,
      },
      reasoningChain,
    });

    // Update queue item ESI level if changed
    const queueItem = getQueueItemByTriageResultId(id);
    if (queueItem) {
      updateQueueItem(queueItem.id, { esiLevel: esiResult.level });
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSaving(false);
    router.push(`/patient/${id}`);
  };

  const handleAddSymptom = (symptom: Symptom) => {
    setFormData({
      ...formData,
      symptoms: [...formData.symptoms, symptom],
    });
  };

  const handleRemoveSymptom = (symptomName: string) => {
    setFormData({
      ...formData,
      symptoms: formData.symptoms.filter((s) => s.name !== symptomName),
    });
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(82,55%,97%)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href={`/patient/${id}`}>
              <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)]">
                <ChevronLeft className="w-4 h-4 mr-1" /> Back
              </Button>
            </Link>
            <h1 className="text-xl font-heading font-bold text-gray-900">Edit Triage</h1>
            <div className="w-10" />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* Progress Stepper */}
        <div className="mb-8">
          <ProgressStepper steps={TRIAGE_STEPS} currentStep={currentStep} />
        </div>

        {/* Step Content */}
        <Card className="border border-border rounded-xl shadow-sm mb-6 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            {currentStep === 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-bold text-gray-900">Patient Information</h2>
                <p className="text-sm text-gray-600 mb-4">Review patient details</p>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <p className="text-gray-900 font-medium">{formData.patientInfo.name}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                      <p className="text-gray-900 font-medium">{formData.patientInfo.age}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <p className="text-gray-900 font-medium">{formData.patientInfo.gender}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ABHA ID</label>
                    <p className="text-gray-900 font-medium">{formData.patientInfo.abhaId}</p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-lg font-heading font-bold text-gray-900">Symptoms</h2>
                <SymptomSelector
                  symptoms={formData.symptoms}
                  onAddSymptom={handleAddSymptom}
                  onRemoveSymptom={handleRemoveSymptom}
                />
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-lg font-heading font-bold text-gray-900">Vital Signs</h2>
                <VitalSignsInput
                  data={formData.vitals}
                  onChange={(vitals) => setFormData({ ...formData, vitals })}
                />
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-bold text-gray-900">Review Changes</h2>
                <div className="space-y-4">
                  <Card className="bg-[hsl(204,75%,96%)] border-l-4 border-[hsl(204,75%,38%)]">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Symptoms Reported</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700">{formData.symptoms.length} symptom(s) recorded</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-[hsl(174,85%,95%)] border-l-4 border-[hsl(174,85%,36%)]">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Vital Signs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                        <p>BP: {formData.vitals.systolic}/{formData.vitals.diastolic} mmHg</p>
                        <p>Temp: {formData.vitals.temperature}°C</p>
                        <p>HR: {formData.vitals.heartRate} bpm</p>
                        <p>O₂: {formData.vitals.oxygenSaturation}%</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          {currentStep > 0 && (
            <Button
              onClick={handlePreviousStep}
              variant="outline"
              className="flex-1 rounded-xl border-[hsl(204,75%,38%)]/30"
            >
              Previous
            </Button>
          )}

          {currentStep < TRIAGE_STEPS.length - 1 ? (
            <Button
              onClick={handleNextStep}
              className="flex-1 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white rounded-xl shadow-md shadow-[hsl(204,75%,38%)]/20"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl shadow-md shadow-green-500/20"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}
