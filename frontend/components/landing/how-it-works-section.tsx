import { Card, CardContent } from '@/components/ui/card';
import { ClipboardList, Stethoscope, Heart, Brain, Lightbulb, Send, Bot, BarChart3, Shield, Zap } from 'lucide-react';

interface Step {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    number: 1,
    icon: <ClipboardList className="w-5 h-5" />,
    title: 'Patient Registration',
    description: 'Enter patient demographics (name, age, gender, ABHA ID) and contact information',
  },
  {
    number: 2,
    icon: <Stethoscope className="w-5 h-5" />,
    title: 'Symptom Collection',
    description: 'Staff records reported symptoms, duration, and severity across 6 categories',
  },
  {
    number: 3,
    icon: <Heart className="w-5 h-5" />,
    title: 'Vital Signs Capture',
    description: 'Record blood pressure, temperature, heart rate, O\u2082 saturation, and respiratory rate',
  },
  {
    number: 4,
    icon: <Brain className="w-5 h-5" />,
    title: 'AI Assessment',
    description: 'Machine learning model analyzes data and predicts ESI level with confidence score',
  },
  {
    number: 5,
    icon: <Lightbulb className="w-5 h-5" />,
    title: 'SHAP Explanation',
    description: 'System generates transparent factors explaining the AI decision with visualizations',
  },
  {
    number: 6,
    icon: <Send className="w-5 h-5" />,
    title: 'Patient Communication',
    description: 'Patient receives simplified explanations and action steps in plain language',
  },
];

const techHighlights = [
  {
    icon: <Bot className="w-5 h-5" />,
    title: 'Machine Learning',
    description: 'Trained on thousands of patient cases with proven accuracy across multiple hospitals.',
    gradient: 'from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)]',
    bg: 'bg-[hsl(204,75%,38%)]/10',
    border: 'border-[hsl(204,75%,38%)]/15',
    leftBorder: 'border-l-[hsl(204,75%,38%)]/30',
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: 'Explainable AI',
    description: 'SHAP analysis shows which factors drove each decision for staff trust and override.',
    gradient: 'from-[hsl(82,55%,38%)] to-[hsl(82,55%,50%)]',
    bg: 'bg-[hsl(82,55%,48%)]/10',
    border: 'border-[hsl(82,55%,48%)]/15',
    leftBorder: 'border-l-[hsl(82,55%,48%)]/30',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Privacy First',
    description: 'Federated learning means patient data stays within hospital systems while models improve.',
    gradient: 'from-[hsl(174,85%,32%)] to-[hsl(174,85%,44%)]',
    bg: 'bg-[hsl(174,85%,36%)]/10',
    border: 'border-[hsl(174,85%,36%)]/15',
    leftBorder: 'border-l-[hsl(174,85%,36%)]/30',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Real-Time Results',
    description: 'Complete triage in under 2 minutes, with results immediately available to all.',
    gradient: 'from-[hsl(25,92%,42%)] to-[hsl(25,92%,54%)]',
    bg: 'bg-[hsl(25,92%,48%)]/10',
    border: 'border-[hsl(25,92%,48%)]/15',
    leftBorder: 'border-l-[hsl(25,92%,48%)]/30',
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative bg-white py-14 sm:py-20 overflow-hidden">
      {/* Full-height left accent strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />

      {/* Radial gradient orb behind steps */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[hsl(204,75%,38%)]/[0.03] blur-[80px]" />

      {/* Static geometric - circuit board pattern */}
      <svg className="absolute top-8 left-4 opacity-[0.05]" width="100" height="100" viewBox="0 0 100 100" fill="none">
        <path d="M10 10 H40 V40 H70 V70 H100" stroke="hsl(204,75%,38%)" strokeWidth="0.8" />
        <circle cx="10" cy="10" r="2.5" fill="hsl(204,75%,38%)" />
        <circle cx="40" cy="40" r="2.5" fill="hsl(174,85%,36%)" />
        <circle cx="70" cy="70" r="2.5" fill="hsl(82,55%,48%)" />
        <circle cx="100" cy="70" r="2" fill="hsl(204,75%,38%)" />
        <path d="M40 10 V30 H60" stroke="hsl(174,85%,36%)" strokeWidth="0.5" strokeDasharray="3 3" />
      </svg>
      {/* Medical cross cluster - right side */}
      <svg className="absolute top-[35%] right-3 opacity-[0.05]" width="60" height="80" viewBox="0 0 60 80" fill="none">
        <rect x="14" y="4" width="6" height="22" rx="1.5" fill="hsl(174,85%,36%)" />
        <rect x="6" y="10" width="22" height="6" rx="1.5" fill="hsl(174,85%,36%)" />
        <rect x="40" y="50" width="5" height="18" rx="1" fill="hsl(204,75%,38%)" />
        <rect x="34" y="55" width="18" height="5" rx="1" fill="hsl(204,75%,38%)" />
      </svg>
      {/* Node network - bottom */}
      <svg className="absolute bottom-10 left-[15%] opacity-[0.05]" width="140" height="40" viewBox="0 0 140 40" fill="none">
        <circle cx="10" cy="20" r="2" fill="hsl(82,55%,48%)" />
        <circle cx="50" cy="10" r="2" fill="hsl(204,75%,38%)" />
        <circle cx="90" cy="25" r="2" fill="hsl(174,85%,36%)" />
        <circle cx="130" cy="15" r="2" fill="hsl(82,55%,48%)" />
        <line x1="10" y1="20" x2="50" y2="10" stroke="hsl(204,75%,38%)" strokeWidth="0.5" />
        <line x1="50" y1="10" x2="90" y2="25" stroke="hsl(174,85%,36%)" strokeWidth="0.5" />
        <line x1="90" y1="25" x2="130" y2="15" stroke="hsl(82,55%,48%)" strokeWidth="0.5" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="font-body text-sm font-semibold text-[hsl(174,85%,36%)] uppercase tracking-wider mb-2">Process</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-md mx-auto">
            A seamless workflow from patient intake to AI-powered triage
          </p>
        </div>

        {/* Steps — mobile: vertical timeline, desktop: grid */}
        <div className="relative mb-12">
          {/* Mobile vertical connector — gradient line */}
          <div className="absolute left-[1.15rem] top-6 bottom-6 w-0.5 sm:hidden">
            <div className="w-full h-full bg-gradient-to-b from-[hsl(204,75%,38%)]/40 via-[hsl(174,85%,36%)]/40 to-[hsl(82,55%,48%)]/40 rounded-full" />
          </div>

          <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {steps.map((step) => (
              <div key={step.number} className="relative flex gap-4 sm:block">
                {/* Step number circle */}
                <div className="relative z-10 flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white flex items-center justify-center text-sm font-bold shadow-md sm:mb-3">
                  {step.number}
                </div>

                <Card className="flex-1 border border-border border-l-2 border-l-[hsl(204,75%,38%)]/20 rounded-xl sm:h-full bg-gradient-to-br from-white to-[hsl(174,85%,97%)] hover:shadow-md hover:border-[hsl(204,75%,38%)]/15 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[hsl(204,75%,38%)]/10 to-[hsl(174,85%,36%)]/10 flex items-center justify-center text-[hsl(204,75%,38%)]">
                        {step.icon}
                      </div>
                      <h3 className="font-heading text-sm font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {techHighlights.map((tech, idx) => (
            <Card key={idx} className={`group border ${tech.border} border-l-2 ${tech.leftBorder} ${tech.bg} rounded-xl hover:shadow-md transition-all duration-300`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center flex-shrink-0 text-white shadow-sm group-hover:scale-105 transition-transform`}>
                    {tech.icon}
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-foreground mb-1">{tech.title}</h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{tech.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Wave to CTA */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[40px]">
          <path d="M0 35 Q360 10 720 40 T1440 30 L1440 60 L0 60 Z" fill="hsl(200, 20%, 98%)" />
        </svg>
      </div>
    </section>
  );
}
