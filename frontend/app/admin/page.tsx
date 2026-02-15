'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ESI_COLORS } from '@/lib/constants';
import { FLStatusCard } from '@/components/admin/fl-status-card';
import { Users, AlertTriangle, Clock, Activity } from 'lucide-react';
import { useQueue, useTriageResults, useStaff, useFLStatus } from '@/lib/hooks/use-store';
import {
  computeESIDistribution,
  computeQueueMetrics,
  computeResponseTimes,
  computeStaffPerformance,
  computeDashboardMetrics,
} from '@/lib/analytics';

const metricLeftBorders = ['border-l-[hsl(204,75%,38%)]', 'border-l-[hsl(174,85%,36%)]', 'border-l-[hsl(82,55%,48%)]', 'border-l-[hsl(174,85%,36%)]'];

export default function AdminPage() {
  const { data: queueItems } = useQueue();
  const { data: triageResults } = useTriageResults();
  const { data: staff } = useStaff();
  const { data: flStatus } = useFLStatus();

  const esiDistributionData = computeESIDistribution(triageResults);
  const queueMetricsData = computeQueueMetrics(queueItems);
  const responseTimeData = computeResponseTimes(queueItems);
  const staffPerformanceData = computeStaffPerformance(triageResults);
  const metrics = computeDashboardMetrics(queueItems, triageResults, staff);

  const totalPatients = metrics.totalPatients;
  const currentQueueLength = metrics.queueLength;
  const avgWaitTime = metrics.avgWaitTime;

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(82,55%,97%)]">
      {/* Subtle hex pattern */}
      <div className="absolute top-60 right-0 w-72 h-72 opacity-[0.02] pointer-events-none">
        <div className="pattern-hex w-full h-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Hospital triage analytics</p>
            </div>
            <Link href="/">
              <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)] hover:bg-[hsl(204,75%,96%)]">Back to Queue</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Patients', value: totalPatients, sub: 'Today' },
            { label: 'Queue Length', value: currentQueueLength, sub: 'Currently waiting' },
            { label: 'Avg Wait Time', value: `${avgWaitTime}m`, sub: 'Average' },
            { label: 'System Uptime', value: '99.9%', sub: 'Last 30 days', green: true },
          ].map((metric, idx) => (
            <Card key={idx} className={`card-lift border border-border shadow-sm rounded-xl border-l-4 ${metricLeftBorders[idx]} animate-fade-in-up animate-hidden`} style={{ animationDelay: `${idx * 80}ms` }}>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 font-medium">{metric.label}</p>
                <p className={`text-3xl font-heading font-bold mt-2 ${metric.green ? 'text-[hsl(174,85%,36%)]' : 'text-gray-900'}`}>{metric.value}</p>
                <p className="text-xs text-gray-500 mt-2">{metric.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Queue Metrics Chart */}
          <Card className="border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
            <CardHeader>
              <CardTitle className="text-base font-heading">Queue Metrics Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={queueMetricsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="hsl(204,75%,38%)"
                    name="Total Queue"
                    strokeWidth={2}
                    animationDuration={800}
                    animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* ESI Distribution Pie Chart */}
          <Card className="border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
            <CardHeader>
              <CardTitle className="text-base font-heading">ESI Level Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={esiDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    animationDuration={800}
                    animationEasing="ease-out"
                  >
                    {esiDistributionData.map((entry) => (
                      <Cell
                        key={`cell-${entry.esiLevel}`}
                        fill={ESI_COLORS[entry.esiLevel].hex}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Response Time Chart */}
          <Card className="border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-[hsl(82,55%,48%)] to-[hsl(204,75%,38%)]" />
            <CardHeader>
              <CardTitle className="text-base font-heading">Average Response Time by ESI Level</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="esi" />
                  <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="avgTime" fill="hsl(174,85%,36%)" name="Actual Time" animationDuration={800} animationEasing="ease-out" />
                  <Bar dataKey="target" fill="#d1d5db" name="Target Time" animationDuration={800} animationEasing="ease-out" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Staff Performance Table */}
          <Card className="border border-border rounded-xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-heading">Staff Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {staffPerformanceData.map((staff, idx) => {
                  const borderColor = staff.accuracy >= 90 ? 'border-l-[hsl(174,85%,36%)]' : staff.accuracy >= 85 ? 'border-l-[hsl(82,55%,48%)]' : 'border-l-[hsl(204,75%,38%)]';
                  return (
                    <div key={idx} className={`p-3 bg-gray-50 rounded-xl border border-border border-l-4 ${borderColor}`}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">{staff.staff}</p>
                        <span className="text-xs font-bold text-[hsl(174,85%,36%)]">
                          {staff.accuracy}% Accuracy
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] bar-animate"
                            style={{ '--bar-width': `${staff.accuracy}%` } as React.CSSProperties}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">{staff.triages} triages</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Federated Learning Status */}
        {flStatus && (
          <div className="mb-6">
            <FLStatusCard
              currentRound={flStatus.currentRound}
              totalRounds={flStatus.totalRounds}
              hospitals={flStatus.hospitals.map((h) => ({ ...h, lastUpdate: new Date(h.lastUpdate) }))}
              previousAccuracy={flStatus.previousAccuracy}
              currentAccuracy={flStatus.currentAccuracy}
            />
          </div>
        )}

        {/* System Health */}
        <Card className="border border-border rounded-xl shadow-sm bg-gradient-to-r from-[hsl(174,85%,95%)] to-[hsl(82,55%,95%)]">
          <CardHeader>
            <CardTitle className="text-base font-heading">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-600 font-medium">API Response Time</p>
                <p className="text-2xl font-heading font-bold text-[hsl(174,85%,36%)] mt-2">45ms</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Database Latency</p>
                <p className="text-2xl font-heading font-bold text-[hsl(174,85%,36%)] mt-2">12ms</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Error Rate</p>
                <p className="text-2xl font-heading font-bold text-[hsl(174,85%,36%)] mt-2">0.02%</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Active Users</p>
                <p className="text-2xl font-heading font-bold text-[hsl(174,85%,36%)] mt-2">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
