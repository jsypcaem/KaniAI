import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';

interface ESILevel {
  level: number;
  title: string;
  description: string;
  timeframe: string;
  color: string;
  bgGradient: string;
  borderColor: string;
  ringColor: string;
  dotColor: string;
}

const esiLevels: ESILevel[] = [
  {
    level: 1,
    title: 'Emergent',
    description: 'Immediate threat to life. Requires immediate physician evaluation.',
    timeframe: 'Immediate',
    color: 'text-red-600',
    bgGradient: 'from-red-50 to-red-100/50',
    borderColor: 'border-red-200',
    ringColor: 'ring-red-200',
    dotColor: 'bg-red-500',
  },
  {
    level: 2,
    title: 'Urgent',
    description: 'High-risk situation. Requires urgent physician evaluation.',
    timeframe: 'Within minutes',
    color: 'text-orange-600',
    bgGradient: 'from-orange-50 to-orange-100/50',
    borderColor: 'border-orange-200',
    ringColor: 'ring-orange-200',
    dotColor: 'bg-orange-500',
  },
  {
    level: 3,
    title: 'Semi-Urgent',
    description: 'Acute illness with stable vital signs. Routine investigations.',
    timeframe: 'Within 30 min',
    color: 'text-yellow-600',
    bgGradient: 'from-yellow-50 to-yellow-100/50',
    borderColor: 'border-yellow-200',
    ringColor: 'ring-yellow-200',
    dotColor: 'bg-yellow-500',
  },
  {
    level: 4,
    title: 'Non-Urgent',
    description: 'Stable condition. Basic investigations if needed.',
    timeframe: '1-2 hours',
    color: 'text-green-600',
    bgGradient: 'from-green-50 to-green-100/50',
    borderColor: 'border-green-200',
    ringColor: 'ring-green-200',
    dotColor: 'bg-green-500',
  },
  {
    level: 5,
    title: 'Non-Emergent',
    description: 'Minor condition with no urgency. Evaluated when available.',
    timeframe: '2+ hours',
    color: 'text-blue-600',
    bgGradient: 'from-blue-50 to-blue-100/50',
    borderColor: 'border-blue-200',
    ringColor: 'ring-blue-200',
    dotColor: 'bg-blue-500',
  },
];

export function ESILevelsSection() {
  return (
    <section className="relative bg-gradient-to-br from-[hsl(200,30%,96%)] via-white to-[hsl(174,40%,95%)] py-14 sm:py-20 overflow-hidden">
      {/* Static geometric - hexagonal hints */}
      <svg className="absolute top-4 right-4 opacity-[0.06]" width="80" height="70" viewBox="0 0 80 70" fill="none">
        <path d="M40 5 L70 22.5 L70 47.5 L40 65 L10 47.5 L10 22.5 Z" stroke="hsl(174,85%,36%)" strokeWidth="0.8" />
        <path d="M40 15 L58 26 L58 44 L40 55 L22 44 L22 26 Z" stroke="hsl(204,75%,38%)" strokeWidth="0.5" />
      </svg>
      {/* EKG pulse line - static */}
      <svg className="absolute bottom-20 left-0 w-full h-6 opacity-[0.05]" viewBox="0 0 600 20" fill="none" preserveAspectRatio="none">
        <path d="M0 10 H150 L158 4 L166 16 L174 2 L182 18 L190 9 H300 L308 5 L316 15 L324 3 L332 17 L340 10 H600" stroke="hsl(204,75%,38%)" strokeWidth="1" />
      </svg>

      {/* Connecting line decoration behind cards */}
      <div className="hidden sm:block absolute top-[48%] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-red-200 via-yellow-200 to-blue-200 opacity-30" />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="font-body text-sm font-semibold text-[hsl(174,85%,36%)] uppercase tracking-wider mb-2">Triage Levels</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
            ESI Triage Levels
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-md mx-auto">
            Our AI assesses patients across 5 evidence-based severity levels
          </p>
        </div>

        {/* ESI Levels */}
        <div className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-5 sm:gap-3 mb-8">
          {esiLevels.map((esi) => (
            <Card
              key={esi.level}
              className={`group border ${esi.borderColor} bg-gradient-to-b ${esi.bgGradient} rounded-xl shadow-sm hover:shadow-md transition-all duration-300`}
            >
              <CardContent className="p-4 sm:text-center">
                <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:gap-2">
                  {/* Pulsing dot indicator */}
                  <div className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border-2 ${esi.borderColor} flex items-center justify-center flex-shrink-0 group-hover:ring-4 ${esi.ringColor}/30 transition-all`}>
                    <div className={`w-3.5 h-3.5 rounded-full ${esi.dotColor}`} />
                  </div>
                  <div className="flex-1 sm:text-center">
                    <div className="flex items-baseline gap-2 sm:flex-col sm:items-center sm:gap-0">
                      <span className={`font-heading text-lg font-bold ${esi.color}`}>Level {esi.level}</span>
                      <span className="font-body text-sm font-semibold text-foreground">{esi.title}</span>
                    </div>
                    <p className="font-body text-xs text-muted-foreground mt-0.5 leading-snug hidden sm:block">{esi.description}</p>
                  </div>
                  <span className="font-body text-xs font-medium text-muted-foreground bg-white px-2.5 py-1 rounded-full shadow-sm sm:mt-1.5">
                    {esi.timeframe}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ESI Info Card — stronger gradient border */}
        <Card className="border-2 border-[hsl(204,75%,38%)]/20 bg-gradient-to-r from-[hsl(204,75%,38%)]/8 to-[hsl(174,85%,36%)]/8 rounded-xl shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[hsl(204,75%,38%)] flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-foreground mb-1.5">Emergency Severity Index (ESI)</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-1.5">
                  The ESI algorithm is a 5-level triage system used by emergency departments worldwide. It combines patient acuity and resource intensity to assign appropriate priority levels.
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  Our AI predicts ESI levels with 98% accuracy, helping hospitals make faster, more consistent triage decisions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Wave to next section */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[40px]">
          <path d="M0 20 Q360 60 720 25 T1440 35 L1440 60 L0 60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
