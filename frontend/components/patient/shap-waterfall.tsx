'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';

export interface SHAPValue {
  feature: string;
  value: number;
}

interface SHAPWaterfallProps {
  shapValues: Record<string, number>;
  baseValue: number;
  finalValue: number;
  esiLevel: number;
  confidence: number;
}

export function SHAPWaterfall({
  shapValues,
  baseValue,
  finalValue,
  esiLevel,
  confidence,
}: SHAPWaterfallProps) {
  // Sort by absolute value (most important first)
  const sortedValues = Object.entries(shapValues)
    .map(([feature, value]) => ({ feature, value }))
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
    .slice(0, 8); // Show top 8 features

  // Calculate max absolute value for scaling
  const maxAbsValue = Math.max(
    ...sortedValues.map((v) => Math.abs(v.value)),
    Math.abs(baseValue)
  );

  // Normalize values for bar width (0-100%)
  const normalize = (value: number) => {
    return (Math.abs(value) / maxAbsValue) * 100;
  };

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2"><BarChart3 className="w-5 h-5" /> Why This ESI Level? (SHAP Explanation)</CardTitle>
        <p className="text-sm text-gray-600 mt-2">
          How each factor influenced the ESI {esiLevel} classification
          <span className="ml-2 font-semibold text-gray-900">
            Confidence: {(confidence * 100).toFixed(0)}%
          </span>
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Base Value */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              Base Value (Average Patient)
            </span>
            <span className="text-sm font-bold text-gray-900">
              ESI {baseValue.toFixed(1)}
            </span>
          </div>
          <div className="h-1 bg-gray-200 rounded-full"></div>
        </div>

        {/* Separator */}
        <div className="border-t-2 border-gray-300 pt-4">
          <p className="text-xs font-semibold text-gray-600 mb-4">
            Contributing Factors (Impact on Classification)
          </p>

          {/* SHAP Bars */}
          <div className="space-y-4">
            {sortedValues.map((item, idx) => {
              const isPositive = item.value > 0;
              const barWidth = normalize(item.value);

              return (
                <div key={idx} className="space-y-1 animate-fade-in-up animate-hidden" style={{ animationDelay: `${idx * 100}ms` }}>
                  {/* Feature Name and Value */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-800 flex-1">
                      {item.feature}
                    </span>
                    <span
                      className={`text-sm font-bold w-20 text-right ${
                        isPositive ? 'text-red-600' : 'text-blue-600'
                      }`}
                    >
                      {isPositive ? '+' : ''}{item.value.toFixed(2)}
                    </span>
                  </div>

                  {/* Bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-6 bg-gray-100 rounded border border-gray-200 overflow-hidden">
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
                      <span className="text-xs text-gray-500">
                        {barWidth.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator */}
        <div className="border-t-2 border-dashed border-gray-300 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-gray-900">Final Prediction</span>
            <span className="text-lg font-bold text-gray-900">
              ESI {finalValue.toFixed(1)}
            </span>
          </div>
          <div className="h-1 bg-gray-300 rounded-full mt-2"></div>
        </div>

        {/* Clinical Interpretation */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">📋 Clinical Summary</h4>
          <p className="text-sm text-blue-800">
            The AI identified <span className="font-semibold">{sortedValues[0]?.feature}</span> as the
            strongest indicator of ESI {esiLevel} (High Risk), followed by{' '}
            <span className="font-semibold">{sortedValues[1]?.feature}</span>. Combined with other
            factors, this classification achieved <span className="font-semibold">{(confidence * 100).toFixed(0)}%</span> confidence.
          </p>
        </div>

        {/* Info Footer */}
        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs text-gray-600">
            <span className="font-semibold">What is SHAP?</span> SHAP (SHapley Additive exPlanations)
            shows how each patient feature contributes to the final ESI classification. Positive
            values increase urgency; negative values decrease it.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
