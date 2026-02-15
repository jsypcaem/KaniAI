import { Card, CardContent } from '@/components/ui/card';
import { ESI_PATIENT_DESCRIPTIONS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';
import { Check } from 'lucide-react';

interface PatientSimpleCardProps {
  level: ESILevel;
  patientName: string;
  waitTimeMinutes?: number;
}

export function PatientSimpleCard({
  level,
  patientName,
  waitTimeMinutes,
}: PatientSimpleCardProps) {
  const description = ESI_PATIENT_DESCRIPTIONS[level];
  const firstName = patientName.split(' ')[0];

  // Bullet points per level
  const getBulletPoints = (): string[] => {
    switch (level) {
      case 1:
        return [
          'Doctors are preparing to help you right away',
          'Stay calm and stay in your current location',
          'A doctor will come to you immediately',
        ];
      case 2:
        return [
          'You are high priority and will be seen soon',
          'The doctors are preparing to help you',
          'Please wait for your name to be called',
        ];
      case 3:
        return [
          'You will be seen today',
          'Tests and evaluation will help the doctors understand your condition',
          'Please wait patiently for your turn',
        ];
      case 4:
        return [
          'Your condition can be evaluated today',
          'You may wait a bit longer, but you will be seen',
          'Try to stay comfortable while waiting',
        ];
      case 5:
        return [
          'Your condition is mild',
          'You will be seen when a doctor is available',
          'Rest and stay calm while you wait',
        ];
    }
  };

  const bulletPoints = getBulletPoints();

  return (
    <Card className={`${description.bgClass} border-2 ${description.borderClass} animate-scale-in`}>
      <CardContent className="p-6">
        {/* Greeting */}
        <p className="text-2xl font-bold text-gray-900 mb-4">
          Hello, {firstName}
        </p>

        {/* Icon and Headline */}
        <div className="flex items-start gap-4 mb-6">
          <description.icon className="w-12 h-12" />
          <div className="flex-1">
            <h2 className={`text-3xl font-bold ${description.colorClass} mb-2`}>
              {description.headline}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {description.body}
            </p>
          </div>
        </div>

        {/* Priority Badge */}
        <div className="mb-6 flex items-center gap-3">
          <span className={`inline-block px-4 py-2 rounded-full font-bold text-white ${
            level === 1 ? 'bg-red-600' :
            level === 2 ? 'bg-orange-600' :
            level === 3 ? 'bg-yellow-600' :
            level === 4 ? 'bg-green-600' :
            'bg-blue-600'
          }`}>
            Priority Level {level} of 5
          </span>
        </div>

        {/* Visual Priority Scale (5 dots) */}
        <div className="mb-6 flex gap-2">
          {([1, 2, 3, 4, 5] as ESILevel[]).map((dotLevel) => (
            <div
              key={dotLevel}
              className={`w-3 h-3 rounded-full transition-all animate-scale-in ${
                dotLevel <= level
                  ? 'bg-gray-900 scale-125'
                  : 'bg-gray-300'
              }`}
              style={{ animationDelay: `${dotLevel * 80}ms` }}
            />
          ))}
        </div>

        {/* Bullet Points */}
        <div className="mb-6 space-y-3">
          {bulletPoints.map((point, idx) => (
            <div key={idx} className="flex items-start gap-3 animate-fade-in-up animate-hidden" style={{ animationDelay: `${idx * 80}ms` }}>
              <Check className="w-5 h-5 mt-1 text-[hsl(82,55%,38%)] flex-shrink-0" />
              <p className="text-lg text-gray-700">{point}</p>
            </div>
          ))}
        </div>

        {/* Wait Time Indicator */}
        {waitTimeMinutes !== undefined && waitTimeMinutes > 0 && (
          <div className="p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-[hsl(204,75%,38%)]/10 shadow-sm">
            <p className="text-sm text-gray-600 font-semibold">
              Estimated Wait Time
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {waitTimeMinutes} minutes
            </p>
            <p className="text-xs text-gray-500 mt-1">
              This is an estimate. Your wait time may be shorter if others finish before you.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
