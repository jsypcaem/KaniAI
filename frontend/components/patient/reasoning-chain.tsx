'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronDown, Link2 } from 'lucide-react';
import type { ComponentType } from 'react';

interface ReasoningStep {
  agent: string;
  icon: ComponentType<{ className?: string }>;
  role: string;
  conclusion: string;
  details?: string[];
  confidence?: number;
}

interface ReasoningChainProps {
  steps: ReasoningStep[];
}

export function ReasoningChain({ steps }: ReasoningChainProps) {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <Card className="border border-border rounded-xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Link2 className="w-5 h-5" /> AI Reasoning Chain
        </CardTitle>
        <p className="text-sm text-gray-600 mt-1">
          Step-by-step breakdown of how the AI arrived at this diagnosis
        </p>
      </CardHeader>

      <CardContent className="space-y-0">
        {steps.map((step, index) => (
          <div key={index} className="animate-fade-in-up animate-hidden" style={{ animationDelay: `${index * 120}ms` }}>
            {/* Connector line before (except first) */}
            {index > 0 && (
              <div className="flex justify-center mb-0">
                <div className="w-1 h-4 bg-gradient-to-b from-gray-300 to-transparent"></div>
              </div>
            )}

            {/* Step Card */}
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
              className="w-full text-left transition-all"
            >
              <div
                className={`
                  p-4 rounded-xl border-2 transition-all
                  ${
                    expandedIndex === index
                      ? 'border-[hsl(174,85%,36%)] bg-[hsl(174,85%,95%)]'
                      : 'border-gray-200 bg-white hover:border-[hsl(174,85%,36%)]/50'
                  }
                `}
              >
                <div className="flex items-start gap-4">
                  {/* Agent Icon and Number */}
                  <div className="flex flex-col items-center gap-2">
                    <step.icon className="w-7 h-7" />
                    <div className="w-8 h-8 rounded-full bg-[hsl(174,85%,36%)] text-white text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900">{step.agent}</h3>
                    <p className="text-xs text-[hsl(174,85%,36%)] font-semibold mt-1">{step.role}</p>

                    {/* Conclusion - always visible */}
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                      {step.conclusion}
                    </p>

                    {/* Expanded details */}
                    {expandedIndex === index && step.details && (
                      <div className="mt-3 space-y-2 pt-3 border-t border-[hsl(174,85%,36%)]/20">
                        <p className="text-xs font-semibold text-gray-900">Evidence & Reasoning:</p>
                        <ul className="space-y-1">
                          {step.details.map((detail, i) => (
                            <li key={i} className="text-xs text-gray-700 flex gap-2">
                              <span className="text-[hsl(174,85%,36%)] font-bold">•</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Confidence score if available */}
                    {step.confidence !== undefined && (
                      <div className="mt-3 flex items-center gap-2">
                        <div className="text-xs font-semibold text-gray-700">Confidence:</div>
                        <div className="flex-1 max-w-xs h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(174,85%,30%)] rounded-full"
                            style={{ width: `${step.confidence * 100}%` }}
                          />
                        </div>
                        <div className="text-xs font-bold text-gray-900">
                          {Math.round(step.confidence * 100)}%
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Expand/Collapse Indicator */}
                  {step.details && (
                    <div className="flex-shrink-0">
                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          expandedIndex === index ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  )}
                </div>
              </div>
            </button>

            {/* Connector line after (except last) */}
            {index < steps.length - 1 && (
              <div className="flex justify-center py-0">
                <div className="w-1 h-3 bg-gradient-to-b from-transparent to-gray-300"></div>
              </div>
            )}
          </div>
        ))}

        {/* Summary footer */}
        <div className="mt-6 p-4 bg-[hsl(204,75%,96%)] rounded-xl border border-[hsl(204,75%,38%)]/15">
          <p className="text-sm text-[hsl(204,75%,25%)]">
            <span className="font-semibold">How this works:</span> The AI uses multiple specialized agents in sequence,
            each building on the previous analysis. This multi-agent approach ensures robust and explainable triage
            decisions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
