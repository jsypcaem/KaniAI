import { Stethoscope, User, PieChart, Check } from 'lucide-react';

interface Benefit {
  stakeholder: string;
  icon: React.ReactNode;
  benefits: string[];
  gradient: string;
  iconBg: string;
  checkColor: string;
  borderColor: string;
}

const benefits: Benefit[] = [
  {
    stakeholder: 'For Doctors & Nurses',
    icon: <Stethoscope className="w-5 h-5" />,
    gradient: 'from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)]',
    iconBg: 'bg-[hsl(204,75%,38%)]',
    borderColor: 'border-t-[hsl(204,75%,38%)]',
    checkColor: 'text-[hsl(204,75%,38%)]',
    benefits: [
      'Make faster, data-driven decisions',
      'Reduce human error in severity assessment',
      'See AI reasoning with SHAP waterfall charts',
      'Focus on critical patients first',
      'Access full clinical details and vital signs',
    ],
  },
  {
    stakeholder: 'For Patients',
    icon: <User className="w-5 h-5" />,
    gradient: 'from-[hsl(82,55%,38%)] to-[hsl(82,55%,50%)]',
    iconBg: 'bg-[hsl(82,55%,42%)]',
    borderColor: 'border-t-[hsl(82,55%,42%)]',
    checkColor: 'text-[hsl(82,55%,42%)]',
    benefits: [
      'Understand why they\'re assigned their priority',
      'Know what to expect and what to do next',
      'Clear, non-medical explanations of their condition',
      'Emergency buttons for urgent communication',
      'Reduce anxiety with transparency',
    ],
  },
  {
    stakeholder: 'For Administrators',
    icon: <PieChart className="w-5 h-5" />,
    gradient: 'from-[hsl(174,85%,32%)] to-[hsl(174,85%,44%)]',
    iconBg: 'bg-[hsl(174,85%,34%)]',
    borderColor: 'border-t-[hsl(174,85%,34%)]',
    checkColor: 'text-[hsl(174,85%,32%)]',
    benefits: [
      'Real-time queue analytics and metrics',
      'Track ESI distribution and response times',
      'Monitor staff performance and efficiency',
      'Data-driven insights for operations',
      'Federated learning across hospitals',
    ],
  },
];

export function BenefitsSection() {
  return (
    <section className="relative bg-gradient-to-br from-[hsl(215,70%,12%)] to-[hsl(204,75%,20%)] py-14 sm:py-20 overflow-hidden">
      {/* Top wave transition from light features section */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[40px]">
          <path d="M0 0 L0 30 Q360 60 720 25 T1440 35 L1440 0 Z" fill="hsl(174,85%,95%)" />
        </svg>
      </div>

      {/* Hex/circuit pattern overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M50 30 L80 15 L110 30 L110 60 L80 75 L50 60 Z" stroke="hsl(174,85%,50%)" strokeWidth="0.5" />
        <path d="M150 80 L180 65 L210 80 L210 110 L180 125 L150 110 Z" stroke="hsl(204,75%,50%)" strokeWidth="0.5" />
        <path d="M280 20 L310 5 L340 20 L340 50 L310 65 L280 50 Z" stroke="hsl(82,55%,50%)" strokeWidth="0.5" />
        <path d="M320 150 L350 135 L380 150 L380 180 L350 195 L320 180 Z" stroke="hsl(174,85%,50%)" strokeWidth="0.5" />
        <path d="M20 180 L50 165 L80 180 L80 210 L50 225 L20 210 Z" stroke="hsl(204,75%,50%)" strokeWidth="0.5" />
        <path d="M200 200 L230 185 L260 200 L260 230 L230 245 L200 230 Z" stroke="hsl(82,55%,50%)" strokeWidth="0.5" />
      </svg>

      {/* Circuit line accents */}
      <svg className="absolute top-[40%] left-0 w-full h-4 opacity-[0.05]" viewBox="0 0 800 16" fill="none" preserveAspectRatio="none">
        <path d="M0 8 H200 L210 3 L220 13 L230 8 H400 L410 3 L420 13 L430 8 H800" stroke="hsl(174,85%,50%)" strokeWidth="0.8" />
        <circle cx="200" cy="8" r="2" fill="hsl(174,85%,50%)" />
        <circle cx="400" cy="8" r="2" fill="hsl(174,85%,50%)" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pt-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="font-body text-sm font-semibold text-[hsl(174,85%,50%)] uppercase tracking-wider mb-2">Benefits</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-3">
            Benefits for Everyone
          </h2>
          <p className="font-body text-base text-blue-100/70 max-w-md mx-auto">
            Designed to serve every stakeholder in the healthcare system
          </p>
        </div>

        {/* Benefits cards — glassmorphic dark */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="group rounded-xl bg-white/[0.06] backdrop-blur border border-white/[0.08] hover:bg-white/[0.10] transition-all duration-300 overflow-hidden"
            >
              {/* Top gradient accent */}
              <div className={`h-1 bg-gradient-to-r ${benefit.gradient}`} />
              <div className="p-5">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform`}>
                    {benefit.icon}
                  </div>
                  <h3 className="font-heading text-base font-bold text-white">{benefit.stakeholder}</h3>
                </div>
                <ul className="space-y-2.5">
                  {benefit.benefits.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <div className={`w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Check className="w-3 h-3 text-[hsl(174,85%,50%)]" />
                      </div>
                      <span className="font-body text-sm text-blue-100/70 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave transition to light ESI section */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[40px]">
          <path d="M0 40 Q480 0 960 35 T1440 25 L1440 60 L0 60 Z" fill="hsl(200,30%,96%)" />
        </svg>
      </div>
    </section>
  );
}
