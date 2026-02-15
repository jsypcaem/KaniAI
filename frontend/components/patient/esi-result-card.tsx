'use client';

import { ESI_COLORS, ESI_DESCRIPTIONS, RECOMMENDATIONS_BY_ESI } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, AlertCircle, Info, CheckCircle, Shield } from 'lucide-react';

interface ESIResultCardProps {
  level: ESILevel;
  confidence: number;
}

export function ESIResultCard({ level, confidence }: ESIResultCardProps) {
  const colors = ESI_COLORS[level];
  const description = ESI_DESCRIPTIONS[level];
  const recommendations = RECOMMENDATIONS_BY_ESI[level];

  return (
    <div className="space-y-4 animate-scale-in">
      {/* Main Result Card */}
      <Card className={`border-2 rounded-2xl shadow-md ${colors.bg}`}>
        <CardContent className="p-8 text-center">
          <div className={`inline-block px-6 py-3 rounded-full ${colors.bg} ${colors.text} mb-4`}>
            <div className="text-5xl font-bold">ESI {level}</div>
          </div>

          <h2 className={`text-2xl font-bold ${colors.text} mb-2`}>
            {description}
          </h2>

          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-center gap-2">
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${colors.bg} bar-animate`}
                  style={{ '--bar-width': `${confidence * 100}%` } as React.CSSProperties}
                ></div>
              </div>
              <span className="text-lg font-bold text-gray-900">
                {Math.round(confidence * 100)}%
              </span>
            </div>
            <p className="text-sm text-gray-600">Confidence Score</p>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <div className="bg-gradient-to-br from-[hsl(204,75%,98%)] to-[hsl(174,85%,97%)] rounded-xl p-6 border border-[hsl(204,75%,38%)]/10">
        <h3 className="font-heading font-bold text-gray-900 mb-4 text-lg">Recommended Actions</h3>
        <ul className="space-y-3">
          {recommendations.map((rec, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white flex items-center justify-center text-sm font-bold">
                {idx + 1}
              </span>
              <span className="text-gray-700 pt-0.5">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Priority Indicator */}
      <div className={`rounded-xl p-4 ${colors.bg} text-center`}>
        <p className={`text-sm font-semibold ${colors.text}`}>
          {level === 1 && <><AlertTriangle className="w-4 h-4 inline mr-1" /> IMMEDIATE CARE REQUIRED</>}
          {level === 2 && <><AlertCircle className="w-4 h-4 inline mr-1" /> HIGH PRIORITY</>}
          {level === 3 && <><Info className="w-4 h-4 inline mr-1" /> STANDARD PRIORITY</>}
          {level === 4 && <><CheckCircle className="w-4 h-4 inline mr-1" /> LOW PRIORITY</>}
          {level === 5 && <><Shield className="w-4 h-4 inline mr-1" /> MINIMAL PRIORITY</>}
        </p>
      </div>
    </div>
  );
}
