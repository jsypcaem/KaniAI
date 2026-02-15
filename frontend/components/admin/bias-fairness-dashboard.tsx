'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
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
import {
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  Download,
  Info,
} from 'lucide-react';
import {
  calculateFairnessMetrics,
  generateMockFairnessData,
  FairnessMetrics,
} from '@/lib/fairness-calculator';
import type { ESILevel } from '@/lib/types';

const ESI_COLORS = {
  1: '#EF4444',
  2: '#F97316',
  3: '#EAB308',
  4: '#22C55E',
  5: '#3B82F6',
};

const GENDER_COLORS = {
  M: '#3B82F6',
  F: '#EC4899',
  Other: '#8B5CF6',
};

interface BiasFairnessDashboardProps {
  recordsCount?: number;
}

export function BiasFairnessDashboard({ recordsCount = 500 }: BiasFairnessDashboardProps) {
  const metrics = useMemo(() => {
    const records = generateMockFairnessData(recordsCount);
    return calculateFairnessMetrics(records);
  }, [recordsCount]);

  // Prepare chart data for gender distribution
  const genderChartData = Object.entries(metrics.genderMetrics).map(
    ([gender, data]) => ({
      name: gender === 'M' ? 'Male' : gender === 'F' ? 'Female' : 'Other',
      value: data.totalCount,
    })
  );

  // Prepare chart data for ESI by gender
  const esiByGenderData = (['1', '2', '3', '4', '5'] as const).map((esiLevel) => ({
    esi: `ESI ${esiLevel}`,
    Male: metrics.genderMetrics.M.esiDistribution[esiLevel as ESILevel] || 0,
    Female: metrics.genderMetrics.F.esiDistribution[esiLevel as ESILevel] || 0,
    Other: metrics.genderMetrics.Other.esiDistribution[esiLevel as ESILevel] || 0,
  }));

  // Prepare chart data for ESI by age group
  const esiByAgeData = [
    { age: '0-17', ...metrics.ageMetrics['0-17'].esiDistribution },
    { age: '18-30', ...metrics.ageMetrics['18-30'].esiDistribution },
    { age: '31-45', ...metrics.ageMetrics['31-45'].esiDistribution },
    { age: '46-60', ...metrics.ageMetrics['46-60'].esiDistribution },
    { age: '61+', ...metrics.ageMetrics['61+'].esiDistribution },
  ].map((item) => ({
    name: item.age,
    'ESI 1-2': (item[1] || 0) + (item[2] || 0),
    'ESI 3': item[3] || 0,
    'ESI 4-5': (item[4] || 0) + (item[5] || 0),
  }));

  // Emergency rates by gender
  const emergencyByGenderData = Object.entries(metrics.genderMetrics).map(
    ([gender, data]) => ({
      name: gender === 'M' ? 'Male' : gender === 'F' ? 'Female' : 'Other',
      'Emergency %': parseFloat(data.emergencyPercentage.toFixed(1)),
    })
  );

  // Emergency rates by age
  const emergencyByAgeData = Object.entries(metrics.ageMetrics).map(
    ([age, data]) => ({
      name: age,
      'Emergency %': parseFloat(data.emergencyPercentage.toFixed(1)),
    })
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">
          Fairness & Bias Analysis
        </h1>
        <p className="text-gray-600">
          Monitor demographic disparities in triage outcomes
        </p>
      </div>

      {/* Equity Score Card */}
      <Card className="border border-border rounded-xl bg-gradient-to-r from-[hsl(204,75%,96%)] to-[hsl(174,85%,95%)]">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="text-5xl font-heading font-bold text-[hsl(204,75%,38%)] mb-2">
              {metrics.equityScore.toFixed(1)}
            </div>
            <p className="text-gray-600 mb-4">Overall Fairness Score</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all ${
                  metrics.equityScore >= 80
                    ? 'bg-green-600'
                    : metrics.equityScore >= 60
                      ? 'bg-yellow-600'
                      : 'bg-red-600'
                }`}
                style={{ width: `${metrics.equityScore}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {metrics.equityScore >= 80
                ? 'Excellent - Minimal demographic disparities'
                : metrics.equityScore >= 60
                  ? 'Good - Some disparities detected'
                  : 'Fair - Significant disparities detected'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Risk Indicators */}
      {metrics.riskIndicators.length > 0 && (
        <Card className="border border-red-200 bg-red-50 rounded-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-900">
              <AlertTriangle className="w-5 h-5" />
              Disparities Detected
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {metrics.riskIndicators.map((indicator, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border ${
                  indicator.type === 'critical'
                    ? 'border-red-300 bg-red-100'
                    : indicator.type === 'warning'
                      ? 'border-orange-300 bg-orange-100'
                      : 'border-blue-300 bg-blue-100'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-sm font-semibold ${
                      indicator.type === 'critical'
                        ? 'text-red-900'
                        : indicator.type === 'warning'
                          ? 'text-orange-900'
                          : 'text-blue-900'
                    }`}>
                      {indicator.description}
                    </p>
                    <p className={`text-xs mt-1 ${
                      indicator.type === 'critical'
                        ? 'text-red-700'
                        : indicator.type === 'warning'
                          ? 'text-orange-700'
                          : 'text-blue-700'
                    }`}>
                      Affects {indicator.affectedPatients} patients
                    </p>
                  </div>
                  <span className={`text-lg font-bold ${
                    indicator.type === 'critical'
                      ? 'text-red-900'
                      : indicator.type === 'warning'
                        ? 'text-orange-900'
                        : 'text-blue-900'
                  }`}>
                    {indicator.value.toFixed(2)}x
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gender Distribution */}
        <Card className="border border-border rounded-xl">
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={genderChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genderChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={Object.values(GENDER_COLORS)[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} patients`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Emergency Rate by Gender */}
        <Card className="border border-border rounded-xl">
          <CardHeader>
            <CardTitle>Emergency Triage Rate by Gender</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={emergencyByGenderData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: '%', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => `${value}%`} />
                <Bar dataKey="Emergency %" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* ESI Distribution by Gender */}
        <Card className="border border-border rounded-xl">
          <CardHeader>
            <CardTitle>ESI Level Distribution by Gender</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={esiByGenderData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="esi" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Male" fill={GENDER_COLORS.M} />
                <Bar dataKey="Female" fill={GENDER_COLORS.F} />
                <Bar dataKey="Other" fill={GENDER_COLORS.Other} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Emergency Rate by Age */}
        <Card className="border border-border rounded-xl">
          <CardHeader>
            <CardTitle>Emergency Triage Rate by Age Group</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={emergencyByAgeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: '%', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => `${value}%`} />
                <Bar dataKey="Emergency %" fill="#F97316" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      {metrics.recommendations.length > 0 && (
        <Card className="border border-border rounded-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[hsl(82,55%,48%)]" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-border rounded-lg hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className={`px-2 py-1 rounded text-xs font-semibold text-white ${
                      rec.priority === 1
                        ? 'bg-red-600'
                        : rec.priority === 2
                          ? 'bg-orange-600'
                          : 'bg-yellow-600'
                    }`}>
                      P{rec.priority}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{rec.title}</p>
                      <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Category: <span className="font-medium capitalize">{rec.category}</span>
                        {' '} • Estimated Impact: {rec.estimatedImpact}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-border rounded-xl">
          <CardContent className="p-6">
            <p className="text-gray-600 text-sm mb-2">Gender Disparity Ratio</p>
            <p className="text-3xl font-bold text-gray-900">
              {metrics.disparityRatios.gender.ratio.toFixed(2)}x
            </p>
            <p className="text-xs text-gray-500 mt-2">
              {metrics.disparityRatios.gender.groups[0]} vs {metrics.disparityRatios.gender.groups[1]}
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border rounded-xl">
          <CardContent className="p-6">
            <p className="text-gray-600 text-sm mb-2">Age Disparity Ratio</p>
            <p className="text-3xl font-bold text-gray-900">
              {metrics.disparityRatios.age.ratio.toFixed(2)}x
            </p>
            <p className="text-xs text-gray-500 mt-2">
              {metrics.disparityRatios.age.groups[0]} vs {metrics.disparityRatios.age.groups[1]}
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border rounded-xl">
          <CardContent className="p-6">
            <p className="text-gray-600 text-sm mb-2">Critical Indicators</p>
            <p className="text-3xl font-bold text-red-600">
              {metrics.riskIndicators.filter(r => r.type === 'critical').length}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Requiring immediate attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Export Button */}
      <div className="flex gap-2">
        <Button className="bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white rounded-xl flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
        <Button variant="outline" className="rounded-xl">
          Share Analysis
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="border border-blue-200 bg-blue-50 rounded-xl">
        <CardContent className="p-4 flex gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-blue-900 mb-1">About Fairness Analysis</p>
            <p className="text-xs text-blue-700">
              This dashboard analyzes demographic disparities in triage outcomes. A fairness score of 100 indicates perfect equity across demographics. Disparities detected are highlighted to help identify and address potential biases in the triage process.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
