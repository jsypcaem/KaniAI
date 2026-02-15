'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/components/auth/auth-provider';
import { usePatients, useTriageResults } from '@/lib/hooks/use-store';
import { ESI_PATIENT_DESCRIPTIONS } from '@/lib/constants';
import { Activity } from 'lucide-react';

export default function PatientDashboard() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'patient') {
      router.push('/login');
    }
  }, [user, router]);

  const { data: patients } = usePatients();
  const { data: triageResults } = useTriageResults();

  if (!user || user.role !== 'patient') {
    return null;
  }

  // Find patient's triage result
  const patient = patients.find((p) => p.abhaId === user.abhaId);
  const storedResult = patient ? triageResults.find((t) => t.patientId === patient.id) : null;
  const triageResult = storedResult ? {
    ...storedResult,
    createdAt: new Date(storedResult.createdAt),
    vitalSigns: {
      ...storedResult.vitalSigns,
      recordedAt: new Date(storedResult.vitalSigns.recordedAt),
    },
  } : null;

  if (!patient || !triageResult) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,96%)]">
        <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <Card className="border-2 border-yellow-200 bg-yellow-50 rounded-xl">
            <CardContent className="p-6 text-center">
              <p className="text-lg font-semibold text-yellow-900 mb-2">No Triage Results Yet</p>
              <p className="text-yellow-800">
                You haven't been triaged yet. Please visit the hospital and complete the triage process.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  const description = ESI_PATIENT_DESCRIPTIONS[triageResult.esiLevel];

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,96%)]">
      {/* Subtle geometric bg */}
      <div className="absolute top-40 right-0 w-60 h-60 opacity-[0.03] pointer-events-none">
        <div className="pattern-cross-grid w-full h-full" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Card */}
        <Card className="mb-6 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] border-0 rounded-xl shadow-md animate-fade-in-down">
          <CardContent className="p-6">
            <h1 className="text-3xl font-heading font-bold text-white mb-2">
              Welcome, {user.name}!
            </h1>
            <p className="text-white/80">
              Here's your triage assessment and what happens next
            </p>
          </CardContent>
        </Card>

        {/* ESI Priority Card */}
        <Card className={`mb-6 border-2 ${description.borderClass} ${description.bgClass} rounded-xl shadow-md animate-scale-in animate-hidden`} style={{ animationDelay: '200ms' }}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <description.icon className="w-12 h-12" />
              <div className="flex-1">
                <h2 className={`text-3xl font-heading font-bold ${description.colorClass} mb-2`}>
                  {description.headline}
                </h2>
                <p className="text-lg text-gray-700 mb-4">
                  {description.body}
                </p>
                <div className={`inline-block px-4 py-2 rounded-full font-bold text-white ${
                  triageResult.esiLevel === 1 ? 'bg-red-600' :
                  triageResult.esiLevel === 2 ? 'bg-orange-600' :
                  triageResult.esiLevel === 3 ? 'bg-yellow-600' :
                  triageResult.esiLevel === 4 ? 'bg-green-600' :
                  'bg-blue-600'
                }`}>
                  Priority Level {triageResult.esiLevel} of 5
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Your Condition */}
        <Card className="mb-6 border border-border shadow-sm rounded-xl">
          <CardHeader>
            <CardTitle className="font-heading">Your Reported Symptoms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {triageResult.symptoms.map((symptom, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-xl border-l-4 border-l-[hsl(204,75%,38%)] border border-border animate-fade-in-up animate-hidden" style={{ animationDelay: `${idx * 80}ms` }}>
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-gray-900">{symptom.name}</p>
                    <span className="inline-block px-2 py-1 bg-[hsl(204,75%,96%)] text-[hsl(204,75%,38%)] text-xs font-bold rounded-lg">
                      Severity {symptom.severity}/5
                    </span>
                  </div>
                  {symptom.duration && (
                    <p className="text-sm text-gray-600">Duration: {symptom.duration}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Vital Signs */}
        <Card className="mb-6 border border-border shadow-sm rounded-xl">
          <CardHeader>
            <CardTitle className="font-heading">Your Vital Signs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-[hsl(204,75%,96%)] rounded-xl animate-fade-in-up animate-hidden" style={{ animationDelay: '0ms' }}>
                <p className="text-xs text-gray-600 font-semibold">Blood Pressure</p>
                <p className="text-2xl font-heading font-bold text-gray-900 mt-1">
                  {triageResult.vitalSigns.systolic}/{triageResult.vitalSigns.diastolic}
                </p>
                <p className="text-xs text-gray-500">mmHg</p>
              </div>
              <div className="p-4 bg-[hsl(174,85%,95%)] rounded-xl animate-fade-in-up animate-hidden" style={{ animationDelay: '80ms' }}>
                <p className="text-xs text-gray-600 font-semibold">Temperature</p>
                <p className="text-2xl font-heading font-bold text-gray-900 mt-1">
                  {triageResult.vitalSigns.temperature}
                </p>
                <p className="text-xs text-gray-500">°C</p>
              </div>
              <div className="p-4 bg-[hsl(204,75%,96%)] rounded-xl animate-fade-in-up animate-hidden" style={{ animationDelay: '160ms' }}>
                <p className="text-xs text-gray-600 font-semibold">Heart Rate</p>
                <p className="text-2xl font-heading font-bold text-gray-900 mt-1">
                  {triageResult.vitalSigns.heartRate}
                </p>
                <p className="text-xs text-gray-500">bpm</p>
              </div>
              <div className="p-4 bg-[hsl(174,85%,95%)] rounded-xl animate-fade-in-up animate-hidden" style={{ animationDelay: '240ms' }}>
                <p className="text-xs text-gray-600 font-semibold">Respiratory Rate</p>
                <p className="text-2xl font-heading font-bold text-gray-900 mt-1">
                  {triageResult.vitalSigns.respiratoryRate}
                </p>
                <p className="text-xs text-gray-500">breaths/min</p>
              </div>
              <div className="p-4 bg-[hsl(82,55%,95%)] rounded-xl animate-fade-in-up animate-hidden" style={{ animationDelay: '320ms' }}>
                <p className="text-xs text-gray-600 font-semibold">O₂ Saturation</p>
                <p className="text-2xl font-heading font-bold text-gray-900 mt-1">
                  {triageResult.vitalSigns.oxygenSaturation}
                </p>
                <p className="text-xs text-gray-500">%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-3 mb-6">
          <button
            onClick={() => router.push('/patient/sync-vitals')}
            className="btn-press h-12 bg-gradient-to-r from-[hsl(82,55%,38%)] to-[hsl(82,55%,48%)] hover:from-[hsl(82,55%,33%)] hover:to-[hsl(82,55%,43%)] text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Activity className="w-5 h-5" />
            Sync Your Vitals
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="btn-press flex-1 h-12 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] text-white font-semibold rounded-xl shadow-md transition-all"
            >
              Print Results
            </button>
            <button
              onClick={() => window.location.href = `tel:${user.phone}`}
              className="btn-press flex-1 h-12 bg-gradient-to-r from-[hsl(174,85%,32%)] to-[hsl(174,85%,42%)] hover:from-[hsl(174,85%,28%)] hover:to-[hsl(174,85%,38%)] text-white font-semibold rounded-xl shadow-md transition-all"
            >
              Call Hospital
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <Card className="border border-[hsl(82,55%,48%)]/20 bg-[hsl(82,55%,95%)] rounded-xl">
          <CardContent className="p-4 text-center">
            <p className="text-lg text-[hsl(82,55%,25%)] font-semibold">
              The hospital team is here to help you. You're in good hands.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
