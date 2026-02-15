'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { QueueCard } from '@/components/queue/queue-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useTriageContext } from '@/components/providers';
import { useAuth } from '@/components/auth/auth-provider';
import { useQueue, usePatients } from '@/lib/hooks/use-store';
import { updateQueueItem } from '@/lib/storage/local-storage';
import { Inbox } from 'lucide-react';
import { ESI_COLORS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';

export default function QueueDashboard() {
  const { getString } = useTriageContext();
  const { user } = useAuth();
  const { data: queueItems, refresh: refreshQueue } = useQueue();
  const { data: patients } = usePatients();

  const stats = useMemo(() => ({
    total: queueItems.length,
    level1: queueItems.filter((q) => q.esiLevel === 1).length,
    level2: queueItems.filter((q) => q.esiLevel === 2).length,
    level3: queueItems.filter((q) => q.esiLevel === 3).length,
    level4: queueItems.filter((q) => q.esiLevel === 4).length,
    level5: queueItems.filter((q) => q.esiLevel === 5).length,
  }), [queueItems]);

  const handleCall = (id: string) => {
    updateQueueItem(id, { status: 'in-progress', calledAt: new Date() });
    refreshQueue();
  };

  const handleMarkSeen = (id: string) => {
    updateQueueItem(id, { status: 'completed', completedAt: new Date() });
    refreshQueue();
  };

  const getPatient = (patientId: string) => {
    return patients.find((p) => p.id === patientId);
  };

  const sortedQueue = useMemo(() => {
    return [...queueItems]
      .filter((q) => q.status !== 'completed')
      .sort((a, b) => a.esiLevel - b.esiLevel);
  }, [queueItems]);

  const quickStats = [
    { label: 'Total', value: stats.total, level: null as any },
    { label: 'ESI 1', value: stats.level1, level: 1 },
    { label: 'ESI 2', value: stats.level2, level: 2 },
    { label: 'ESI 3', value: stats.level3, level: 3 },
    { label: 'ESI 4', value: stats.level4, level: 4 },
    { label: 'ESI 5', value: stats.level5, level: 5 },
  ];

  const getStatTopBar = (level: number | null) => {
    if (!level) return 'bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]';
    const colors: Record<number, string> = {
      1: 'bg-red-500',
      2: 'bg-orange-500',
      3: 'bg-yellow-500',
      4: 'bg-green-500',
      5: 'bg-blue-500',
    };
    return colors[level] || 'bg-gray-400';
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,97%)]">
      {/* Subtle geometric bg */}
      <div className="absolute top-1/2 left-0 w-64 h-64 opacity-[0.03] pointer-events-none">
        <div className="pattern-cross-grid w-full h-full" />
      </div>
      <div className="absolute bottom-20 right-0 w-48 h-48 opacity-[0.04] pointer-events-none">
        <div className="pattern-circuit w-full h-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900">
                Patient Queue
              </h1>
              <p className="text-sm text-gray-600 mt-1">Real-time triage management</p>
            </div>
            <Link href="/triage">
              <Button className="bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] text-white font-semibold h-10 px-4 sm:px-6 rounded-xl shadow-md shadow-[hsl(204,75%,38%)]/20">
                New Patient
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {quickStats.map((stat, idx) => (
            <Card key={stat.label} className="card-lift animate-fade-in-up animate-hidden border border-border shadow-sm rounded-xl overflow-hidden" style={{ animationDelay: `${idx * 60}ms` }}>
              <div className={`h-1 ${getStatTopBar(stat.level)}`} />
              <CardContent className="p-3 text-center">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">
                  {stat.label}
                </div>
                {stat.level && (
                  <div className="mt-2">
                    <div className={`w-full h-1 rounded-full ${ESI_COLORS[stat.level as ESILevel].bg}`}></div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Queue List */}
        <div className="mb-6">
          <div className="mb-4">
            <h2 className="text-lg font-heading font-semibold text-gray-900">
              Queue ({sortedQueue.length} waiting)
            </h2>
            <p className="text-sm text-gray-600">Sorted by ESI priority level</p>
          </div>

          {sortedQueue.length === 0 ? (
            <Card className="border-2 border-dashed border-gray-300 rounded-xl">
              <CardContent className="p-8 text-center">
                <Inbox className="mx-auto h-12 w-12 text-gray-300 animate-float mb-3" />
                <div className="text-gray-400 text-lg font-medium">All clear!</div>
                <p className="text-gray-500 text-sm mt-2">
                  No patients are waiting right now. Start a new triage when ready.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {sortedQueue.map((item, idx) => {
                const patient = getPatient(item.patientId);
                return patient ? (
                  <div key={item.id} className="animate-fade-in-up animate-hidden" style={{ animationDelay: `${idx * 60}ms` }}>
                    <QueueCard
                      queueItem={item}
                      patient={patient}
                      onCall={handleCall}
                      onMarkSeen={handleMarkSeen}
                    />
                  </div>
                ) : null;
              })}
            </div>
          )}
        </div>

        {/* Admin Link - Only visible to admins */}
        {user?.role === 'staff' && user.position === 'admin' && (
          <div className="mb-6 flex justify-center">
            <Link href="/admin/dashboard">
              <Button variant="outline" className="text-[hsl(204,75%,38%)] border-[hsl(204,75%,38%)]/30 hover:border-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)] rounded-xl">
                View Analytics
              </Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
