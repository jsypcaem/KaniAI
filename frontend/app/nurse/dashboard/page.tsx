'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { usePatients, useTriageResults, useQueue } from '@/lib/hooks/use-store';
import { ESI_COLORS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';
import { Users, CheckCircle, Clock } from 'lucide-react';

export default function NurseDashboard() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'staff' || user.position !== 'nurse') {
      router.push('/login');
    }
  }, [user, router]);

  const { data: patientsData } = usePatients();
  const { data: triageResultsData } = useTriageResults();
  const { data: queueItemsData } = useQueue();

  if (!user || user.role !== 'staff' || user.position !== 'nurse') {
    return null;
  }

  const patientsWithTriage = patientsData.map((patient) => {
    const triageResult = triageResultsData.find((t) => t.patientId === patient.id);
    const queueItem = queueItemsData.find((q) => q.patientId === patient.id);
    return {
      ...patient,
      triageResult,
      queueItem,
      hasBeenTriaged: !!triageResult,
    };
  });

  const untriagedCount = patientsWithTriage.filter((p) => !p.hasBeenTriaged).length;

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(204,75%,96%)]">
      {/* Geometric pattern overlay */}
      <div className="absolute top-60 right-0 w-60 h-60 opacity-[0.03] pointer-events-none">
        <div className="pattern-circuit w-full h-full" />
      </div>
      <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-heading font-bold text-gray-900 mb-2">Patient Triage</h1>
            <p className="text-gray-500">Welcome, {user.name}</p>
          </div>
          <Link href="/triage">
            <Button className="btn-press bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] h-12 px-6 text-lg rounded-xl shadow-md shadow-[hsl(204,75%,38%)]/20">
              Add New Patient
            </Button>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-[hsl(204,75%,38%)] animate-fade-in-up animate-hidden" style={{ animationDelay: '0ms' }}>
            <CardContent className="p-6">
              <div className="text-4xl font-heading font-bold text-[hsl(204,75%,25%)] mb-2">
                {patientsWithTriage.length}
              </div>
              <p className="text-[hsl(204,75%,38%)]">Total Patients</p>
            </CardContent>
          </Card>
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-[hsl(174,85%,36%)] animate-fade-in-up animate-hidden" style={{ animationDelay: '80ms' }}>
            <CardContent className="p-6">
              <div className="text-4xl font-heading font-bold text-[hsl(174,85%,20%)] mb-2">
                {patientsWithTriage.filter((p) => p.hasBeenTriaged).length}
              </div>
              <p className="text-[hsl(174,85%,36%)]">Triaged</p>
            </CardContent>
          </Card>
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-orange-500 animate-fade-in-up animate-hidden" style={{ animationDelay: '160ms' }}>
            <CardContent className="p-6">
              <div className="text-4xl font-heading font-bold text-orange-900 mb-2">
                {untriagedCount}
              </div>
              <p className="text-orange-700">Pending Triage</p>
            </CardContent>
          </Card>
        </div>

        {/* Patient List */}
        <Card className="border border-border shadow-sm rounded-xl">
          <CardHeader>
            <CardTitle className="font-heading">Patient Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {patientsWithTriage.map((patient, idx) => {
                const esiLevel = patient.triageResult?.esiLevel as ESILevel | undefined;
                const leftBorder = esiLevel ? {
                  1: 'border-l-4 border-l-red-500',
                  2: 'border-l-4 border-l-orange-500',
                  3: 'border-l-4 border-l-yellow-500',
                  4: 'border-l-4 border-l-green-500',
                  5: 'border-l-4 border-l-blue-500',
                }[esiLevel] : 'border-l-4 border-l-gray-300';
                return (
                  <div
                    key={patient.id}
                    className={`card-lift p-4 rounded-xl border border-border hover:border-[hsl(204,75%,38%)]/40 transition ${leftBorder} animate-fade-in-up animate-hidden ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-[hsl(204,75%,98%)]'}`}
                    style={{ animationDelay: `${idx * 80}ms` }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div>
                            <h3 className="font-bold text-gray-900">{patient.name}</h3>
                            <p className="text-sm text-gray-600">
                              ABHA: {patient.abhaId} • Age: {patient.age} • {patient.gender}
                            </p>
                          </div>
                        </div>

                        {patient.triageResult && (
                          <div className="flex items-center gap-2 mt-2">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-bold text-white ${
                                ESI_COLORS[patient.triageResult.esiLevel as ESILevel].bg
                              }`}
                            >
                              ESI {patient.triageResult.esiLevel}
                            </span>
                            <span className="text-xs text-gray-600">
                              Confidence: {(patient.triageResult.esiLevelConfidence * 100).toFixed(0)}%
                            </span>
                          </div>
                        )}

                        {!patient.hasBeenTriaged && (
                          <div className="mt-2">
                            <span className="px-3 py-1 rounded-full text-sm font-bold text-white bg-gray-400">
                              Not Triaged
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Link href={`/patient/${patient.triageResult?.id || 'new'}?patientId=${patient.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-xl"
                          >
                            {patient.hasBeenTriaged ? 'View' : 'Triage'}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Features Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border border-border shadow-sm rounded-xl overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
            <CardHeader>
              <CardTitle className="text-lg font-heading">Your Responsibilities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Collect patient symptoms and vital signs</li>
                <li>Record voice input for detailed notes</li>
                <li>Verify and confirm patient information</li>
                <li>Submit triage assessments</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border border-border shadow-sm rounded-xl overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
            <CardHeader>
              <CardTitle className="text-lg font-heading">Available Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>AI-powered ESI classification</li>
                <li>Vital sign inputs (BP, temp, heart rate, etc)</li>
                <li>Symptom categorization</li>
                <li>Voice note recording</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
