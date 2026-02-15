import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ESI_PATIENT_NEXT_STEPS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';
import { AlertTriangle } from 'lucide-react';

interface NextStepsGuideProps {
  level: ESILevel;
}

export function NextStepsGuide({ level }: NextStepsGuideProps) {
  const steps = ESI_PATIENT_NEXT_STEPS[level];

  return (
    <div className="space-y-6">
      {/* Main Steps Card */}
      <Card className="border border-border rounded-xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-heading">What to do right now</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {steps.map((step, idx) => (
              <div key={idx} className="relative pb-8 last:pb-0 animate-fade-in-up animate-hidden" style={{ animationDelay: `${idx * 150}ms` }}>
                {/* Connector Line */}
                {idx < steps.length - 1 && (
                  <div className="absolute left-5 top-12 w-0.5 h-8 bg-gray-300" />
                )}

                {/* Step Content */}
                <div className="flex items-start gap-4">
                  {/* Icon Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] flex items-center justify-center border-4 border-white shadow-sm text-white">
                      <step.icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Step Text */}
                  <div className="flex-1 pt-0.5">
                    <p className="text-lg font-bold text-gray-900">
                      {step.step}
                    </p>
                    <p className="text-gray-700 mt-1 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Safety Reminder Card */}
      <Card className="border-2 border-amber-200 bg-amber-50 rounded-xl">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div>
              <p className="font-bold text-amber-900">
                Important: If you feel much worse, go to the nurse immediately
              </p>
              <p className="text-sm text-amber-800 mt-1">
                Do not wait. Tell the nurse right away if you have new severe pain, trouble breathing, confusion, or fainting.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reassurance Footer */}
      <Card className="border border-[hsl(82,55%,48%)]/20 bg-[hsl(82,55%,95%)] rounded-xl">
        <CardContent className="p-4 text-center">
          <p className="text-lg text-[hsl(82,55%,25%)] font-semibold">
            The hospital team is here to help you.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
