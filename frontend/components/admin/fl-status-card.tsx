'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HospitalStatus } from './hospital-status';

interface Hospital {
  id: string;
  name: string;
  status: 'contributing' | 'offline' | 'pending';
  lastUpdate: Date;
  patientsContributed: number;
}

interface FLStatusCardProps {
  currentRound: number;
  totalRounds: number;
  hospitals: Hospital[];
  previousAccuracy: number;
  currentAccuracy: number;
}

export function FLStatusCard({
  currentRound,
  totalRounds,
  hospitals,
  previousAccuracy,
  currentAccuracy,
}: FLStatusCardProps) {
  const progressPercentage = (currentRound / totalRounds) * 100;
  const accuracyImprovement = currentAccuracy - previousAccuracy;
  const contributingHospitals = hospitals.filter((h) => h.status === 'contributing').length;
  const offlineHospitals = hospitals.filter((h) => h.status === 'offline').length;

  return (
    <Card className="border border-border rounded-xl shadow-sm bg-gradient-to-br from-[hsl(204,75%,96%)] to-[hsl(174,85%,95%)]">
      <CardHeader>
        <CardTitle className="text-base font-heading flex items-center gap-2">
          Federated Learning Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-700">Training Round</p>
            <p className="text-sm font-bold text-[hsl(204,75%,38%)]">
              {currentRound} / {totalRounds}
            </p>
          </div>
          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">{Math.round(progressPercentage)}% complete</p>
        </div>

        {/* Accuracy Improvement */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 bg-white rounded-xl border border-border">
            <p className="text-xs text-gray-600 font-medium">Previous Accuracy</p>
            <p className="text-lg font-heading font-bold text-gray-900 mt-1">{previousAccuracy.toFixed(1)}%</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-border">
            <p className="text-xs text-gray-600 font-medium">Current Accuracy</p>
            <p className="text-lg font-heading font-bold text-[hsl(204,75%,38%)] mt-1">{currentAccuracy.toFixed(1)}%</p>
          </div>
          <div className="p-3 bg-[hsl(82,55%,95%)] rounded-xl border border-[hsl(82,55%,48%)]/20">
            <p className="text-xs text-[hsl(82,55%,30%)] font-medium">Improvement</p>
            <p className="text-lg font-heading font-bold text-[hsl(82,55%,38%)] mt-1">
              {accuracyImprovement > 0 ? '+' : ''}
              {accuracyImprovement.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Hospital Connectivity Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Connected Hospitals</h3>
            <div className="flex gap-3 text-xs">
              <span className="px-2 py-1 bg-[hsl(174,85%,95%)] text-[hsl(174,85%,25%)] rounded-full font-medium">
                {contributingHospitals} Contributing
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                {offlineHospitals} Offline
              </span>
            </div>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto">
            {hospitals.map((hospital) => (
              <HospitalStatus
                key={hospital.id}
                name={hospital.name}
                status={hospital.status}
                patientsContributed={hospital.patientsContributed}
                lastUpdate={hospital.lastUpdate}
              />
            ))}
          </div>
        </div>

        {/* Learning Insights */}
        <div className="p-3 bg-white rounded-xl border border-[hsl(204,75%,38%)]/15">
          <p className="text-xs font-semibold text-[hsl(204,75%,25%)] mb-2">Learning Insight</p>
          <p className="text-xs text-[hsl(204,75%,30%)]">
            Model trained collaboratively across {contributingHospitals} hospitals without sharing patient data.
            Each hospital improves its local triage accuracy using the global model.
          </p>
        </div>

        {/* FL Features Badge */}
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-[hsl(204,75%,96%)] text-[hsl(204,75%,30%)] text-xs font-medium rounded-full">
            Privacy-Preserving
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-[hsl(174,85%,95%)] text-[hsl(174,85%,25%)] text-xs font-medium rounded-full">
            Decentralized
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-[hsl(82,55%,95%)] text-[hsl(82,55%,30%)] text-xs font-medium rounded-full">
            DPDP Compliant
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
