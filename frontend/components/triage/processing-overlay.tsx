'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Loader, CheckCircle2, Stethoscope, Brain, Zap, Lightbulb } from 'lucide-react';
import type { ComponentType } from 'react';

interface ProcessingStep {
  id: string;
  agent: string;
  icon: ComponentType<{ className?: string }>;
  description: string;
  status: 'pending' | 'processing' | 'complete';
}

interface ProcessingOverlayProps {
  isVisible: boolean;
  onComplete?: () => void;
}

export function ProcessingOverlay({ isVisible, onComplete }: ProcessingOverlayProps) {
  const [steps, setSteps] = useState<ProcessingStep[]>([
    {
      id: '1',
      agent: 'Symptom Collector',
      icon: Stethoscope,
      description: 'Extracting and normalizing symptoms...',
      status: 'processing',
    },
    {
      id: '2',
      agent: 'Medical Reasoner',
      icon: Brain,
      description: 'Analyzing medical history and guidelines...',
      status: 'pending',
    },
    {
      id: '3',
      agent: 'Urgency Classifier',
      icon: Zap,
      description: 'Calculating ESI level and risk score...',
      status: 'pending',
    },
    {
      id: '4',
      agent: 'Explainability Agent',
      icon: Lightbulb,
      description: 'Generating reasoning chain and recommendations...',
      status: 'pending',
    },
  ]);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let currentStep = 0;
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += Math.random() * 30;

      if (currentProgress >= 100) {
        currentProgress = 100;
      }

      setProgress(Math.min(currentProgress, 100));

      // Advance steps
      if (currentProgress > 25 && currentStep === 0) {
        currentStep = 1;
        setSteps((prev) =>
          prev.map((s, i) =>
            i === 0 ? { ...s, status: 'complete' } : i === 1 ? { ...s, status: 'processing' } : s
          )
        );
      } else if (currentProgress > 50 && currentStep === 1) {
        currentStep = 2;
        setSteps((prev) =>
          prev.map((s, i) =>
            i === 1 ? { ...s, status: 'complete' } : i === 2 ? { ...s, status: 'processing' } : s
          )
        );
      } else if (currentProgress > 75 && currentStep === 2) {
        currentStep = 3;
        setSteps((prev) =>
          prev.map((s, i) =>
            i === 2 ? { ...s, status: 'complete' } : i === 3 ? { ...s, status: 'processing' } : s
          )
        );
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setSteps((prev) => prev.map((s) => ({ ...s, status: 'complete' })));
          setTimeout(() => {
            onComplete?.();
          }, 500);
        }, 500);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-2xl animate-scale-in">
        <CardContent className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
              <Loader className="w-8 h-8 text-accent animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Analyzing Patient</h2>
            <p className="text-sm text-gray-600 mt-2">Running AI triage pipeline...</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent to-accent/80 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2 text-center font-semibold">
              {Math.round(progress)}% Complete
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className={`
                  p-4 rounded-xl border-2 transition-all
                  animate-fade-in-up animate-hidden
                  ${
                    step.status === 'complete'
                      ? 'border-green-300 bg-green-50'
                      : step.status === 'processing'
                        ? 'border-accent/30 bg-accent/5'
                        : 'border-gray-200 bg-gray-50'
                  }
                `}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className="mt-1"><step.icon className="w-6 h-6" /></div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{step.agent}</h3>
                    <p className="text-xs text-gray-600 mt-1">{step.description}</p>
                  </div>

                  {/* Status */}
                  <div className="flex-shrink-0">
                    {step.status === 'complete' ? (
                      <div className="flex items-center justify-center w-6 h-6 animate-check-pop">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      </div>
                    ) : step.status === 'processing' ? (
                      <div className="flex items-center justify-center w-6 h-6">
                        <Loader className="w-4 h-4 text-accent animate-spin" />
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-6 h-6 border-2 border-gray-300 rounded-full">
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Timing info */}
          <p className="text-xs text-gray-500 text-center mt-6">
            Estimated time remaining: {Math.max(0, Math.round((100 - progress) / 25))} seconds
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
