'use client';

import { Check } from 'lucide-react';

interface ProgressStepperProps {
  steps: string[];
  currentStep: number;
}

export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center flex-1">
            {/* Step Circle */}
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                transition-all duration-500
                ${
                  index < currentStep
                    ? 'bg-[hsl(174,85%,36%)] text-white'
                    : index === currentStep
                      ? 'bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white ring-4 ring-[hsl(204,75%,38%)]/20'
                      : 'bg-gray-300 text-gray-600'
                }
              `}
            >
              {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
            </div>

            {/* Line */}
            {index < steps.length - 1 && (
              <div
                className={`
                  h-1 flex-1 mx-2 rounded-full transition-all duration-500
                  ${index < currentStep ? 'bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(204,75%,38%)]' : 'bg-gray-300'}
                `}
              ></div>
            )}
          </div>
        ))}
      </div>

      {/* Step Labels */}
      <div className="flex justify-between text-xs text-gray-600 mt-3">
        {steps.map((step, index) => (
          <div key={index} className="flex-1 text-center">
            <p className="font-medium text-gray-900">{step}</p>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] transition-all duration-500"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}
