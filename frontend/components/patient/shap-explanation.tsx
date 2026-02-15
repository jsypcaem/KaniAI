'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, AlertTriangle, CircleDot, CircleCheck } from 'lucide-react';

interface SHAPFactorProps {
  factor: string;
  value: number;
  maxValue: number;
  isPositive: boolean;
}

function SHAPFactor({ factor, value, maxValue, isPositive }: SHAPFactorProps) {
  const barWidth = Math.round((Math.abs(value) / maxValue) * 100);

  return (
    <div className="space-y-1.5 animate-fade-in-up animate-hidden">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-800 flex-1">{factor}</span>
        <span
          className={`text-sm font-bold w-16 text-right ${
            isPositive ? 'text-red-600' : 'text-blue-600'
          }`}
        >
          {value > 0 ? '+' : ''}{value.toFixed(2)}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-6 bg-[hsl(204,75%,96%)] rounded border border-[hsl(204,75%,90%)] overflow-hidden">
          <div
            className={`h-full rounded transition-all ${
              isPositive
                ? 'bg-gradient-to-r from-red-400 to-red-500'
                : 'bg-gradient-to-r from-blue-400 to-blue-500'
            }`}
            style={{ width: `${barWidth}%` }}
          />
        </div>
        <div className="w-12 text-right">
          <span className="text-xs text-gray-500">{barWidth}%</span>
        </div>
      </div>
    </div>
  );
}

interface SHAPExplanationProps {
  factors: { factor: string; importance: number }[];
  riskScore: number;
  reasoning: string;
}

export function SHAPExplanation({
  factors,
  riskScore,
  reasoning,
}: SHAPExplanationProps) {
  // Convert importance scores to SHAP-like values for waterfall
  const sortedFactors = [...factors]
    .sort((a, b) => b.importance - a.importance)
    .slice(0, 8);

  const maxImportance = Math.max(...sortedFactors.map((f) => f.importance), 0.5);

  return (
    <div className="space-y-6">
      {/* SHAP Waterfall Chart */}
      <Card className="border border-border rounded-xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><BarChart3 className="w-5 h-5" /> SHAP Waterfall Explanation</CardTitle>
          <p className="text-sm text-gray-600 mt-2">
            How each factor contributed to the ESI classification
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Base Value */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">
                Base Value (Average Patient)
              </span>
              <span className="text-sm font-bold text-gray-900">ESI 3.0</span>
            </div>
            <div className="h-1 bg-gray-200 rounded-full"></div>
          </div>

          {/* Separator */}
          <div className="border-t-2 border-gray-300 pt-4">
            <p className="text-xs font-semibold text-gray-600 mb-4">
              Contributing Factors (Impact on Classification)
            </p>

            {/* SHAP Bars - Waterfall Style */}
            <div className="space-y-4">
              {sortedFactors.map((item, idx) => (
                <div key={idx} className={`animate-fade-in-up animate-hidden rounded-lg p-2 ${idx % 2 === 1 ? 'bg-[hsl(204,75%,98%)]' : ''}`} style={{ animationDelay: `${idx * 100}ms` }}>
                  <SHAPFactor
                    factor={item.factor}
                    value={item.importance}
                    maxValue={maxImportance}
                    isPositive={item.importance > 0}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Separator */}
          <div className="border-t-2 border-dashed border-gray-300 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">Final Prediction</span>
              <span className="text-lg font-bold text-gray-900">
                ESI {(3.0 + riskScore).toFixed(1)}
              </span>
            </div>
            <div className="h-1 bg-gray-300 rounded-full mt-2"></div>
          </div>

          {/* Clinical Summary */}
          <div className="p-4 bg-gradient-to-br from-[hsl(204,75%,96%)] to-[hsl(174,85%,95%)] border border-[hsl(204,75%,38%)]/15 rounded-xl">
            <h4 className="text-sm font-semibold text-[hsl(204,75%,25%)] mb-2">Clinical Summary</h4>
            <p className="text-sm text-[hsl(204,75%,30%)]">
              The AI identified <span className="font-semibold">{sortedFactors[0]?.factor}</span> as
              the strongest indicator, followed by{' '}
              <span className="font-semibold">{sortedFactors[1]?.factor}</span>. Combined with
              other factors, this resulted in an ESI classification with{' '}
              <span className="font-semibold">{Math.round(riskScore * 100)}%</span> confidence.
            </p>
          </div>

          {/* Info Footer */}
          <div className="p-3 bg-[hsl(204,75%,97%)] border border-[hsl(204,75%,38%)]/10 rounded-xl">
            <p className="text-xs text-gray-600">
              <span className="font-semibold">What is SHAP?</span> SHAP (SHapley Additive
              exPlanations) shows how each patient feature contributes to the ESI classification.
              Red (positive) values increase urgency; blue (negative) values decrease it.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Risk Score Gauge */}
      <Card className="border border-border rounded-xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Overall Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="text-4xl font-bold text-gray-900">
              {Math.round(riskScore * 100)}%
            </div>
            <div className="flex-1">
              <div className="w-full h-4 bg-[hsl(204,75%,94%)] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    riskScore > 0.7
                      ? 'bg-red-600'
                      : riskScore > 0.4
                        ? 'bg-yellow-500'
                        : 'bg-green-600'
                  }`}
                  style={{ width: `${riskScore * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 flex items-center gap-1.5">
            {riskScore > 0.7
              ? <><AlertTriangle className="w-4 h-4 text-red-500" /> High Risk - Immediate attention needed</>
              : riskScore > 0.4
                ? <><CircleDot className="w-4 h-4 text-orange-500" /> Moderate Risk - Timely evaluation required</>
                : <><CircleCheck className="w-4 h-4 text-green-500" /> Lower Risk - Standard assessment</>}
          </p>
        </CardContent>
      </Card>

      {/* AI Reasoning */}
      <Card className="border border-[hsl(204,75%,38%)]/15 bg-[hsl(204,75%,96%)] rounded-xl">
        <CardHeader>
          <CardTitle className="text-base text-[hsl(204,75%,25%)]">AI Clinical Reasoning</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{reasoning}</p>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <p className="text-xs text-yellow-800">
          <strong>Important Disclaimer:</strong> This AI assessment is a decision-support
          tool and should not replace clinical judgment. Always consult with qualified healthcare
          professionals for final diagnosis and treatment decisions. The AI model provides
          evidence-based recommendations that must be validated by medical professionals.
        </p>
      </div>
    </div>
  );
}
