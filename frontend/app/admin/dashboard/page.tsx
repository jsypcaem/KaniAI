'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/components/auth/auth-provider';
import { useQueue, useHospitals, useStaff } from '@/lib/hooks/use-store';
import { ESI_COLORS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';
import { Users, AlertTriangle, AlertCircle, Clock, Award, Cpu, Stethoscope, CheckCircle, XCircle, Plus } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'staff' || user.position !== 'admin') {
      router.push('/login');
    }
  }, [user, router]);

  const { data: queueItemsData } = useQueue();
  const { data: hospitals } = useHospitals();
  const { data: staffData } = useStaff();

  if (!user || user.role !== 'staff' || user.position !== 'admin') {
    return null;
  }

  const hospital = hospitals.find((h) => h.id === user.hospitalId);
  const queueStats = {
    total: queueItemsData.length,
    level1: queueItemsData.filter((q) => q.esiLevel === 1).length,
    level2: queueItemsData.filter((q) => q.esiLevel === 2).length,
    level3: queueItemsData.filter((q) => q.esiLevel === 3).length,
    level4: queueItemsData.filter((q) => q.esiLevel === 4).length,
    level5: queueItemsData.filter((q) => q.esiLevel === 5).length,
  };

  const avgWaitTime = queueItemsData.length > 0
    ? Math.round(queueItemsData.reduce((sum, q) => sum + q.estimatedWaitTime, 0) / queueItemsData.length)
    : 0;

  // Filter staff by hospital
  const hospitalStaff = staffData.filter((staff) => staff.hospitalId === user.hospitalId);
  const doctors = hospitalStaff.filter((staff) => staff.position === 'doctor');
  const nurses = hospitalStaff.filter((staff) => staff.position === 'nurse');

  const stats = [
    { label: 'Total Patients', value: queueStats.total, borderColor: 'border-l-[hsl(204,75%,38%)]', gradientBg: 'bg-[hsl(204,75%,96%)]' },
    { label: 'Critical (ESI 1)', value: queueStats.level1, borderColor: 'border-l-red-500', gradientBg: 'bg-red-50' },
    { label: 'Urgent (ESI 2)', value: queueStats.level2, borderColor: 'border-l-orange-500', gradientBg: 'bg-orange-50' },
    { label: 'Avg Wait Time', value: `${avgWaitTime}m`, borderColor: 'border-l-[hsl(174,85%,36%)]', gradientBg: 'bg-[hsl(174,85%,95%)]' },
  ];

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,97%)]">
      {/* Geometric pattern overlay */}
      <div className="absolute top-40 right-0 w-60 h-60 opacity-[0.03] pointer-events-none">
        <div className="pattern-cross-grid w-full h-full" />
      </div>
      <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-gray-900 mb-2">Hospital Analytics</h1>
          <p className="text-gray-600">
            {hospital?.name} • {hospital?.location}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx} className={`card-lift border border-border shadow-sm rounded-xl border-l-4 ${stat.borderColor} bg-gradient-to-br from-white to-[hsl(204,75%,98%)] animate-fade-in-up animate-hidden`} style={{ animationDelay: `${idx * 80}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                    <p className="text-4xl font-heading font-bold text-gray-900 mt-2 animate-count-up">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${stat.gradientBg} flex items-center justify-center`}>
                    <div className={`w-4 h-4 rounded-full ${stat.borderColor.replace('border-l-', 'bg-')}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ESI Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* ESI Distribution */}
          <Card className="border border-border shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle className="font-heading">ESI Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {([1, 2, 3, 4, 5] as ESILevel[]).map((level) => {
                  const count = queueStats[`level${level}` as keyof typeof queueStats];
                  const percentage = queueStats.total > 0 ? (count / queueStats.total) * 100 : 0;
                  return (
                    <div key={level}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">ESI Level {level}</span>
                        <span className="text-sm font-bold text-gray-900">{count} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${ESI_COLORS[level].bg}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Hospital Info */}
          <Card className="border border-border shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle className="font-heading">Hospital Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-[hsl(204,75%,96%)] rounded-xl">
                  <p className="text-sm text-gray-600">Hospital Name</p>
                  <p className="text-lg font-bold text-gray-900 mt-1">{hospital?.name}</p>
                </div>
                <div className="p-4 bg-[hsl(174,85%,95%)] rounded-xl">
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="text-lg font-bold text-gray-900 mt-1">{hospital?.location}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[hsl(204,75%,96%)] rounded-xl">
                    <p className="text-sm text-gray-600">Total Staff</p>
                    <p className="text-2xl font-heading font-bold text-gray-900 mt-1">{hospital?.totalStaff}</p>
                  </div>
                  <div className="p-4 bg-[hsl(174,85%,95%)] rounded-xl">
                    <p className="text-sm text-gray-600">Total Beds</p>
                    <p className="text-2xl font-heading font-bold text-gray-900 mt-1">{hospital?.totalBeds}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Metrics */}
        <Card className="border border-border shadow-sm rounded-xl mb-8">
          <CardHeader>
            <CardTitle className="font-heading">Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-[hsl(174,85%,95%)] rounded-xl border border-[hsl(174,85%,36%)]/15">
                <p className="text-sm text-[hsl(174,85%,25%)] font-medium">Average Triage Time</p>
                <p className="text-3xl font-heading font-bold text-[hsl(174,85%,20%)] mt-2 animate-count-up">1m 32s</p>
              </div>
              <div className="p-4 bg-[hsl(204,75%,96%)] rounded-xl border border-[hsl(204,75%,38%)]/15">
                <p className="text-sm text-[hsl(204,75%,30%)] font-medium">Patient Satisfaction</p>
                <p className="text-3xl font-heading font-bold text-[hsl(204,75%,25%)] mt-2 animate-count-up">4.8/5</p>
              </div>
              <div className="p-4 bg-[hsl(82,55%,95%)] rounded-xl border border-[hsl(82,55%,48%)]/15">
                <p className="text-sm text-[hsl(82,55%,30%)] font-medium">AI Accuracy</p>
                <p className="text-3xl font-heading font-bold text-[hsl(82,55%,25%)] mt-2 animate-count-up">98%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Staff Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Nurses List */}
          <Card className="border border-border shadow-sm rounded-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-heading flex items-center gap-2">
                <Users className="w-5 h-5 text-[hsl(174,85%,36%)]" />
                Nurses ({nurses.length})
              </CardTitle>
              <Link href="/admin/staff/add?role=nurse">
                <button className="p-2 bg-[hsl(174,85%,36%)] hover:bg-[hsl(174,85%,30%)] text-white rounded-xl transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {nurses.length > 0 ? (
                  nurses.map((nurse) => (
                    <div
                      key={nurse.id}
                      className="p-4 bg-[hsl(174,85%,95%)] rounded-xl border border-[hsl(174,85%,36%)]/15 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{nurse.name}</p>
                        <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {nurse.shiftStart} - {nurse.shiftEnd}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-[hsl(174,85%,36%)] text-white text-xs font-medium rounded-full">
                        Nurse
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-600 text-center py-4">No nurses assigned</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Doctors List */}
          <Card className="border border-border shadow-sm rounded-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-heading flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-[hsl(204,75%,38%)]" />
                Doctors ({doctors.length})
              </CardTitle>
              <Link href="/admin/staff/add?role=doctor">
                <button className="p-2 bg-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,33%)] text-white rounded-xl transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {doctors.length > 0 ? (
                  doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="p-4 bg-[hsl(204,75%,96%)] rounded-xl border border-[hsl(204,75%,38%)]/15 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{doctor.name}</p>
                        <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {doctor.shiftStart} - {doctor.shiftEnd}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {doctor.isAvailable ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                              Available
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-gray-400" />
                            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                              Unavailable
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-600 text-center py-4">No doctors assigned</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
