'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/components/auth/auth-provider';
import { usePatients, useTriageResults, useStaffAssignments } from '@/lib/hooks/use-store';
import { ESI_COLORS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';
import { Users, AlertTriangle, AlertCircle, Activity, Inbox, FileText, ArrowRight } from 'lucide-react';

export default function DoctorDashboard() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'staff' || user.position !== 'doctor') {
      router.push('/login');
    }
  }, [user, router]);

  const { data: patientsData } = usePatients();
  const { data: triageResultsData } = useTriageResults();
  const { data: assignments } = useStaffAssignments();

  if (!user || user.role !== 'staff' || user.position !== 'doctor') {
    return null;
  }

  // Get patients assigned to this doctor
  const assignment = assignments.find((a) => a.doctorId === user.id);
  const assignedPatientIds = assignment?.assignedPatients || [];

  const assignedPatients = patientsData
    .filter((p) => assignedPatientIds.includes(p.id))
    .map((patient) => {
      const triageResult = triageResultsData.find((t) => t.patientId === patient.id);
      return {
        ...patient,
        triageResult,
      };
    });

  const criticalCount = assignedPatients.filter(
    (p) => p.triageResult && p.triageResult.esiLevel === 1
  ).length;

  const urgentCount = assignedPatients.filter(
    (p) => p.triageResult && p.triageResult.esiLevel === 2
  ).length;

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,96%)]">
      {/* Subtle circuit pattern */}
      <div className="absolute top-60 right-0 w-64 h-64 opacity-[0.03] pointer-events-none">
        <div className="pattern-circuit w-full h-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-gray-900 mb-2">My Patients</h1>
          <p className="text-gray-500">Dr. {user.name} • Your assigned patients</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-[hsl(204,75%,38%)] animate-fade-in-up animate-hidden" style={{ animationDelay: '0ms' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-heading font-bold text-gray-900 mb-2">
                    {assignedPatients.length}
                  </div>
                  <p className="text-gray-600">Total Patients</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[hsl(204,75%,96%)] flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[hsl(204,75%,38%)]" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-red-500 animate-fade-in-up animate-hidden" style={{ animationDelay: '80ms' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-heading font-bold text-red-900 mb-2">
                    {criticalCount}
                  </div>
                  <p className="text-red-700">Critical (ESI 1)</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-orange-500 animate-fade-in-up animate-hidden" style={{ animationDelay: '160ms' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-heading font-bold text-orange-900 mb-2">
                    {urgentCount}
                  </div>
                  <p className="text-orange-700">Urgent (ESI 2)</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="card-lift border border-border shadow-sm rounded-xl border-l-4 border-l-[hsl(174,85%,36%)] animate-fade-in-up animate-hidden" style={{ animationDelay: '240ms' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-heading font-bold text-gray-900 mb-2">
                    {assignedPatients.filter((p) => p.triageResult).length}
                  </div>
                  <p className="text-gray-600">Triaged</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[hsl(174,85%,95%)] flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[hsl(174,85%,36%)]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload Document Section */}
        <div className="mb-8">
          <Link href="/doctor/document-upload">
            <Card className="card-lift border border-border shadow-sm rounded-xl bg-gradient-to-br from-[hsl(204,75%,96%)] to-[hsl(174,85%,96%)] hover:shadow-md transition cursor-pointer overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] flex items-center justify-center">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Upload Patient Documents</h3>
                      <p className="text-gray-600 text-sm">Upload and extract data from EHR/EMR documents (PDF)</p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-[hsl(204,75%,38%)]">
                    <span className="font-semibold">Upload</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Patient Details */}
        {assignedPatients.length === 0 ? (
          <Card className="border-2 border-dashed border-gray-300 rounded-xl">
            <CardContent className="p-8 text-center">
              <Inbox className="w-12 h-12 mx-auto mb-4 text-gray-400 animate-float" />
              <p className="text-lg font-semibold text-gray-900 mb-2">No Patients Assigned</p>
              <p className="text-gray-600">You currently have no patients assigned to you.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {assignedPatients.map((patient, idx) => {
              const esiLevel = patient.triageResult?.esiLevel as ESILevel | undefined;
              const leftBorder = esiLevel ? {
                1: 'border-l-4 border-l-red-500',
                2: 'border-l-4 border-l-orange-500',
                3: 'border-l-4 border-l-yellow-500',
                4: 'border-l-4 border-l-green-500',
                5: 'border-l-4 border-l-blue-500',
              }[esiLevel] : '';
              return (
                <Link key={patient.id} href={`/patient/${patient.triageResult?.id}`}>
                  <Card className={`card-lift border border-border shadow-sm rounded-xl bg-gradient-to-br from-white to-[hsl(174,85%,98%)] hover:border-[hsl(204,75%,38%)] hover:shadow-md transition cursor-pointer ${leftBorder} animate-fade-in-up animate-hidden`} style={{ animationDelay: `${idx * 80}ms` }}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          {/* Patient Info */}
                          <div className="mb-3">
                            <h3 className="text-lg font-bold text-gray-900">{patient.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              ABHA: {patient.abhaId} • Age: {patient.age} • {patient.gender}
                            </p>
                            <p className="text-sm text-gray-600">
                              Phone: {patient.phone} • Village: {patient.villageId}
                            </p>
                          </div>

                          {/* ESI & Symptoms */}
                          {patient.triageResult && (
                            <div className="space-y-3">
                              <div>
                                <span
                                  className={`inline-block px-4 py-2 rounded-full text-sm font-bold text-white ${
                                    ESI_COLORS[patient.triageResult.esiLevel as ESILevel].bg
                                  }`}
                                >
                                  ESI Level {patient.triageResult.esiLevel}
                                </span>
                                <span className="ml-2 text-sm text-gray-600">
                                  Confidence: {(patient.triageResult.esiLevelConfidence * 100).toFixed(0)}%
                                </span>
                              </div>

                              {patient.triageResult.symptoms.length > 0 && (
                                <div>
                                  <p className="text-sm font-semibold text-gray-700 mb-2">Symptoms:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {patient.triageResult.symptoms.map((symptom, idx) => (
                                      <span
                                        key={idx}
                                        className="px-2 py-1 bg-[hsl(204,75%,96%)] text-gray-700 text-xs rounded-lg"
                                      >
                                        {symptom.name} (Severity {symptom.severity})
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {patient.triageResult.redFlags.length > 0 && (
                                <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                                  <p className="text-sm font-semibold text-red-900 mb-1">Red Flags:</p>
                                  <ul className="text-sm text-red-800 space-y-1">
                                    {patient.triageResult.redFlags.map((flag, idx) => (
                                      <li key={idx}>• {flag}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}

                          {!patient.triageResult && (
                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-xl">
                              <p className="text-sm text-yellow-800">Triage assessment pending</p>
                            </div>
                          )}
                        </div>

                        {/* Action Button */}
                        <div className="ml-4">
                          <button className="btn-press px-4 py-2 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] text-white font-semibold rounded-xl transition shadow-md shadow-[hsl(204,75%,38%)]/20">
                            View Details
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}

        {/* Help Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border border-border shadow-sm rounded-xl overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
            <CardHeader>
              <CardTitle className="text-lg font-heading">Your Role</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Review assigned patient assessments</li>
                <li>Approve or adjust ESI classifications</li>
                <li>View detailed symptom and vital sign data</li>
                <li>Access AI reasoning for each diagnosis</li>
                <li>Provide clinical notes and recommendations</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border border-border shadow-sm rounded-xl overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
            <CardHeader>
              <CardTitle className="text-lg font-heading">Patient Information</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Complete medical history</li>
                <li>Current vital signs</li>
                <li>Reported symptoms & severity</li>
                <li>AI confidence scores</li>
                <li>SHAP explanation visualizations</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
