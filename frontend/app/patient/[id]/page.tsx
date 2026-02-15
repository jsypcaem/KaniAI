'use client';

import { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ESIResultCard } from '@/components/patient/esi-result-card';
import { SHAPExplanation } from '@/components/patient/shap-explanation';
import { ReasoningChain } from '@/components/patient/reasoning-chain';
import { PatientSimpleCard } from '@/components/patient/patient-simple-card';
import { NextStepsGuide } from '@/components/patient/next-steps-guide';
import { EmergencyActionBar } from '@/components/patient/emergency-action-bar';
import { useAuth } from '@/components/auth/auth-provider';
import { useTriageResults, usePatients, useQueue } from '@/lib/hooks/use-store';
import { resolveReasoningIcons } from '@/lib/storage/local-storage';
import { AlertTriangle, Printer, Pencil, ArrowLeft, Activity, Stethoscope, HeartPulse, ClipboardList } from 'lucide-react';

export default function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { data: triageResults } = useTriageResults();
  const { data: patients } = usePatients();
  const { data: queueItems } = useQueue();

  const storedTriageResult = triageResults.find((t) => t.id === id);
  const patient = storedTriageResult ? patients.find((p) => p.id === storedTriageResult.patientId) : null;
  const queueItem = storedTriageResult
    ? queueItems.find((q) => q.triageResultId === storedTriageResult.id)
    : null;

  // Resolve icon names to actual components for the reasoning chain
  const triageResult = storedTriageResult ? {
    ...storedTriageResult,
    reasoningChain: resolveReasoningIcons(storedTriageResult.reasoningChain),
    createdAt: new Date(storedTriageResult.createdAt),
    vitalSigns: {
      ...storedTriageResult.vitalSigns,
      recordedAt: new Date(storedTriageResult.vitalSigns.recordedAt),
    },
  } : null;

  const handleEditTriage = () => {
    if (user?.role === 'staff' && user.position === 'nurse') {
      router.push(`/nurse/triage/edit/${id}`);
    } else if (user?.role === 'staff' && user.position === 'doctor') {
      router.push(`/doctor/triage/edit/${id}`);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!triageResult || !patient) {
    return (
      <main suppressHydrationWarning className="min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(82,55%,97%)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-2 border-red-200 bg-red-50 rounded-xl">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <p className="text-lg font-semibold text-red-900 mb-4">Patient Not Found</p>
            <Link href="/">
              <Button className="bg-red-600 hover:bg-red-600 rounded-xl">Back to Queue</Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,95%)] via-[hsl(204,75%,98%)] to-[hsl(174,85%,96%)] mx-auto max-w-md overflow-hidden">
      {/* ── Decorative background layer ── */}

      {/* Full-width gradient band behind header area */}
      <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-br from-[hsl(204,75%,92%)] via-[hsl(204,75%,96%)] to-[hsl(174,85%,93%)] pointer-events-none" />

      {/* Medical cross grid - top left */}
      <div className="absolute top-28 left-0 w-72 h-72 opacity-[0.04] pointer-events-none">
        <div className="pattern-cross-grid w-full h-full" />
      </div>

      {/* Hex pattern - right side */}
      <div className="absolute top-[400px] right-0 w-64 h-64 opacity-[0.035] pointer-events-none">
        <div className="pattern-hex w-full h-full" />
      </div>

      {/* Circuit pattern - bottom left */}
      <div className="absolute bottom-40 left-0 w-56 h-56 opacity-[0.04] pointer-events-none">
        <div className="pattern-circuit w-full h-full" />
      </div>

      {/* Static SVG — connected nodes top right */}
      <svg className="absolute top-32 right-6 opacity-[0.06] pointer-events-none" width="120" height="100" viewBox="0 0 120 100" fill="none">
        <circle cx="15" cy="20" r="3" fill="hsl(204,75%,38%)" />
        <circle cx="60" cy="10" r="2.5" fill="hsl(174,85%,36%)" />
        <circle cx="105" cy="25" r="3" fill="hsl(82,55%,48%)" />
        <circle cx="35" cy="65" r="2.5" fill="hsl(204,75%,38%)" />
        <circle cx="80" cy="80" r="3" fill="hsl(174,85%,36%)" />
        <line x1="15" y1="20" x2="60" y2="10" stroke="hsl(204,75%,38%)" strokeWidth="0.7" />
        <line x1="60" y1="10" x2="105" y2="25" stroke="hsl(174,85%,36%)" strokeWidth="0.7" />
        <line x1="15" y1="20" x2="35" y2="65" stroke="hsl(204,75%,38%)" strokeWidth="0.7" />
        <line x1="105" y1="25" x2="80" y2="80" stroke="hsl(82,55%,48%)" strokeWidth="0.7" />
        <line x1="35" y1="65" x2="80" y2="80" stroke="hsl(174,85%,36%)" strokeWidth="0.7" />
      </svg>

      {/* Static SVG — medical cross bottom right */}
      <svg className="absolute bottom-60 right-8 opacity-[0.05] pointer-events-none" width="60" height="60" viewBox="0 0 50 50" fill="none">
        <rect x="19" y="5" width="12" height="40" rx="3" fill="hsl(174,85%,36%)" />
        <rect x="5" y="19" width="40" height="12" rx="3" fill="hsl(174,85%,36%)" />
      </svg>

      {/* Radial gradient orb - mid-page */}
      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] rounded-full bg-[hsl(204,75%,38%)]/[0.025] blur-[100px] pointer-events-none" />

      {/* Static SVG — heartbeat line across page */}
      <svg className="absolute top-[55%] left-0 w-full h-8 opacity-[0.04] pointer-events-none" viewBox="0 0 1000 32" fill="none" preserveAspectRatio="none">
        <path d="M0 16 H300 L320 4 L340 28 L360 16 H600 L620 4 L640 28 L660 16 H1000" stroke="hsl(174,85%,36%)" strokeWidth="1.5" />
        <circle cx="300" cy="16" r="2.5" fill="hsl(174,85%,36%)" />
        <circle cx="600" cy="16" r="2.5" fill="hsl(204,75%,38%)" />
      </svg>

      {/* Grid dots - bottom section */}
      <div className="absolute bottom-20 left-1/4 w-80 h-48 opacity-[0.03] pointer-events-none">
        <div className="pattern-grid-dots w-full h-full" />
      </div>

      {/* Wave separator between header and content */}
      <svg className="absolute top-[270px] left-0 right-0 w-full pointer-events-none" viewBox="0 0 1440 40" fill="none" preserveAspectRatio="none">
        <path d="M0 20 Q360 0 720 25 T1440 15 L1440 40 L0 40 Z" fill="hsl(204,75%,98%)" fillOpacity="0.5" />
      </svg>

      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="w-full px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Patient avatar circle */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] flex items-center justify-center text-white font-heading font-bold text-lg shadow-md shadow-[hsl(204,75%,38%)]/20">
                {patient.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900">{patient.name}</h1>
                <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[hsl(174,85%,36%)]" />
                  ABHA: {patient.abhaId} &bull; Age {patient.age} &bull; {patient.gender}
                </p>
              </div>
            </div>
            {user?.role === 'staff' && user.position === 'nurse' && (
              <Link href="/">
                <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)]">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Queue
                </Button>
              </Link>
            )}
            {user?.role === 'staff' && user.position === 'doctor' && (
              <Link href="/doctor/dashboard">
                <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)]">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <div className="relative z-10 w-full px-4 py-6 sm:px-6 pb-24">

        {/* Red Flags Alert */}
        {triageResult.redFlags.length > 0 && (
          <Card className="mb-6 border-2 border-red-300 bg-gradient-to-r from-red-50 to-red-100/60 rounded-xl animate-scale-in shadow-sm">
            <CardContent className="p-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-red-900">Red Flags Detected</p>
                  <ul className="mt-2 space-y-1">
                    {triageResult.redFlags.map((flag, idx) => (
                      <li key={idx} className="text-sm text-red-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Emergency Action Bar - Visible for ESI 1-2 */}
        {(triageResult.esiLevel === 1 || triageResult.esiLevel === 2) && (
          <EmergencyActionBar
            level={triageResult.esiLevel as 1 | 2}
            patientPhone={patient.phone}
          />
        )}

        {/* ESI Result */}
        <div className="mb-6">
          <ESIResultCard level={triageResult.esiLevel} confidence={triageResult.esiLevelConfidence} />
        </div>

        {/* ── Colored section separator ── */}
        <div className="relative mb-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[hsl(204,75%,80%)] to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 -top-3 bg-[hsl(204,75%,98%)] px-4">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] flex items-center justify-center">
              <Activity className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>

        {/* Tabs for detailed information */}
        <Tabs defaultValue="explanation" className="mb-6">
          <TabsList className="grid w-full grid-cols-5 bg-gradient-to-r from-[hsl(204,75%,96%)] to-[hsl(174,85%,96%)] rounded-xl p-1">
            <TabsTrigger value="explanation" className="rounded-lg text-xs sm:text-sm">
              <Activity className="w-3 h-3 mr-1 hidden sm:inline" />
              AI Explanation
            </TabsTrigger>
            <TabsTrigger value="reasoning" className="rounded-lg text-xs sm:text-sm">
              <Stethoscope className="w-3 h-3 mr-1 hidden sm:inline" />
              Reasoning
            </TabsTrigger>
            <TabsTrigger value="symptoms" className="rounded-lg text-xs sm:text-sm">
              <ClipboardList className="w-3 h-3 mr-1 hidden sm:inline" />
              Symptoms
            </TabsTrigger>
            <TabsTrigger value="vitals" className="rounded-lg text-xs sm:text-sm">
              <HeartPulse className="w-3 h-3 mr-1 hidden sm:inline" />
              Vitals
            </TabsTrigger>
            <TabsTrigger value="patient" className="rounded-lg text-xs sm:text-sm">For Patient</TabsTrigger>
          </TabsList>

          <TabsContent value="explanation" className="mt-6">
            <div className="animate-fade-in-up">
              <SHAPExplanation
                factors={triageResult.aiExplanation.primaryFactors}
                riskScore={triageResult.aiExplanation.riskScore}
                reasoning={triageResult.aiExplanation.reasoning}
              />
            </div>
          </TabsContent>

          <TabsContent value="reasoning" className="mt-6">
            <div className="animate-fade-in-up">
              <ReasoningChain steps={triageResult.reasoningChain} />
            </div>
          </TabsContent>

          <TabsContent value="symptoms" className="mt-6">
            <div className="animate-fade-in-up">
              <Card className="border border-border rounded-xl shadow-sm bg-gradient-to-br from-white to-[hsl(204,75%,98%)] overflow-hidden">
                <div className="h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
                <CardHeader>
                  <CardTitle className="text-base font-heading flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-[hsl(204,75%,38%)]" />
                    Reported Symptoms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {triageResult.symptoms.map((symptom, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-xl border border-border border-l-4 border-l-[hsl(204,75%,38%)] ${idx % 2 === 0 ? 'bg-[hsl(204,75%,97%)]' : 'bg-[hsl(174,85%,97%)]'}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-semibold text-gray-900">{symptom.name}</p>
                          <span className="inline-block px-2 py-1 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white text-xs font-bold rounded-lg shadow-sm">
                            Severity {symptom.severity}/5
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Category: {symptom.category}
                          {symptom.duration && ` • Duration: ${symptom.duration}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vitals" className="mt-6">
            <div className="animate-fade-in-up">
              <Card className="border border-border rounded-xl shadow-sm bg-gradient-to-br from-white to-[hsl(174,85%,98%)] overflow-hidden">
                <div className="h-0.5 bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
                <CardHeader>
                  <CardTitle className="text-base font-heading flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-[hsl(174,85%,36%)]" />
                    Vital Signs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Systolic BP', value: triageResult.vitalSigns.systolic, unit: 'mmHg', bg: 'bg-gradient-to-br from-[hsl(204,75%,96%)] to-[hsl(204,75%,92%)]', border: 'border-l-[hsl(204,75%,38%)]' },
                      { label: 'Diastolic BP', value: triageResult.vitalSigns.diastolic, unit: 'mmHg', bg: 'bg-gradient-to-br from-[hsl(174,85%,95%)] to-[hsl(174,85%,91%)]', border: 'border-l-[hsl(174,85%,36%)]' },
                      { label: 'Temperature', value: triageResult.vitalSigns.temperature, unit: '°C', bg: 'bg-gradient-to-br from-[hsl(204,75%,96%)] to-[hsl(204,75%,92%)]', border: 'border-l-[hsl(204,75%,38%)]' },
                      { label: 'Heart Rate', value: triageResult.vitalSigns.heartRate, unit: 'bpm', bg: 'bg-gradient-to-br from-[hsl(174,85%,95%)] to-[hsl(174,85%,91%)]', border: 'border-l-[hsl(174,85%,36%)]' },
                      { label: 'Respiratory Rate', value: triageResult.vitalSigns.respiratoryRate, unit: 'breaths/min', bg: 'bg-gradient-to-br from-[hsl(82,55%,95%)] to-[hsl(82,55%,91%)]', border: 'border-l-[hsl(82,55%,48%)]' },
                      { label: 'O₂ Saturation', value: triageResult.vitalSigns.oxygenSaturation, unit: '%', bg: 'bg-gradient-to-br from-[hsl(204,75%,96%)] to-[hsl(204,75%,92%)]', border: 'border-l-[hsl(204,75%,38%)]' },
                    ].map((vital, idx) => (
                      <div key={idx} className={`p-4 ${vital.bg} rounded-xl border-l-4 ${vital.border} shadow-sm animate-fade-in-up animate-hidden`} style={{ animationDelay: `${idx * 80}ms` }}>
                        <p className="text-xs text-gray-600 font-semibold">{vital.label}</p>
                        <p className="text-2xl font-heading font-bold text-gray-900 mt-1">
                          {vital.value}
                        </p>
                        <p className="text-xs text-gray-500">{vital.unit}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="patient" className="mt-6">
            <div className="animate-fade-in-up">
              <div className="space-y-6">
                <PatientSimpleCard
                  level={triageResult.esiLevel}
                  patientName={patient.name}
                  waitTimeMinutes={queueItem?.estimatedWaitTime}
                />
                <NextStepsGuide level={triageResult.esiLevel} />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* ── Colored section separator ── */}
        <div className="relative mb-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[hsl(174,85%,70%)] to-transparent" />
        </div>

        {/* Triage Notes */}
        {triageResult.triageNotes && (
          <Card className="border border-border rounded-xl shadow-sm mb-6 bg-gradient-to-br from-white to-[hsl(82,55%,98%)] overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(82,55%,48%)] to-[hsl(174,85%,36%)]" />
            <CardHeader>
              <CardTitle className="text-base font-heading flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[hsl(82,55%,40%)]" />
                Triage Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{triageResult.triageNotes}</p>
            </CardContent>
          </Card>
        )}

        {/* Staff Info */}
        <Card className="border border-border rounded-xl shadow-sm bg-gradient-to-r from-[hsl(204,75%,96%)] via-white to-[hsl(174,85%,96%)] overflow-hidden">
          <div className="h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
          <CardContent className="p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {(triageResult.triageStaff || 'U').charAt(0)}
              </div>
              <div>
                <p className="text-xs text-gray-500">Triaged by</p>
                <p className="font-semibold text-gray-900">{triageResult.triageStaff || 'Unknown'}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Time</p>
              <p className="font-semibold text-gray-900">
                {triageResult.createdAt.toLocaleTimeString()}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3 mb-6">
          <Button onClick={handleEditTriage} className="btn-press flex-1 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] rounded-xl shadow-md shadow-[hsl(204,75%,38%)]/20">
            <Pencil className="w-4 h-4 mr-2" />
            Edit Triage
          </Button>
          <Button onClick={handlePrint} variant="outline" className="btn-press flex-1 rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)]">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>

        {/* Bottom decorative band */}
        <div className="mt-4 mb-2 p-4 bg-gradient-to-r from-[hsl(204,75%,96%)] via-[hsl(174,85%,96%)] to-[hsl(82,55%,96%)] rounded-xl border border-[hsl(204,75%,38%)]/10">
          <p className="text-center text-sm text-[hsl(204,75%,30%)] font-medium">
            AI-powered triage assessment &bull; KaniAI Clinical Decision Support
          </p>
        </div>
      </div>
    </main>
  );
}
