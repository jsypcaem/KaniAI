import { Card, CardContent } from '@/components/ui/card';
import { Brain, Zap, BarChart3, MessageCircle, MapPin, AlertCircle } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
  gradientFrom: string;
  gradientTo: string;
}

const features: Feature[] = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'AI-Powered Assessment',
    description: 'ML algorithms analyze symptoms and vital signs for accurate ESI level assignments',
    highlight: '98% accuracy rate',
    gradientFrom: 'from-[hsl(204,75%,38%)]',
    gradientTo: 'to-[hsl(204,75%,50%)]',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Real-Time Triage',
    description: 'Instantly assess patients and route them to appropriate care levels without delays',
    highlight: 'Under 2 minutes',
    gradientFrom: 'from-[hsl(174,85%,32%)]',
    gradientTo: 'to-[hsl(174,85%,44%)]',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'SHAP Explainability',
    description: 'Understand why the AI made each decision with clear factor importance charts',
    highlight: 'Full transparency',
    gradientFrom: 'from-[hsl(82,55%,38%)]',
    gradientTo: 'to-[hsl(82,55%,50%)]',
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: 'Patient-Friendly Language',
    description: 'Simplified explanations help patients understand their condition and priority',
    highlight: '5 readability levels',
    gradientFrom: 'from-[hsl(262,52%,50%)]',
    gradientTo: 'to-[hsl(262,52%,62%)]',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Clear Next Steps',
    description: 'Guided instructions show patients what to do and expect at each ESI level',
    highlight: '4-step action plans',
    gradientFrom: 'from-[hsl(25,92%,42%)]',
    gradientTo: 'to-[hsl(25,92%,54%)]',
  },
  {
    icon: <AlertCircle className="w-6 h-6" />,
    title: 'Emergency Actions',
    description: 'One-tap access to alert staff, call family, and print results for critical cases',
    highlight: 'One-tap actions',
    gradientFrom: 'from-[hsl(0,72%,48%)]',
    gradientTo: 'to-[hsl(0,72%,58%)]',
  },
];

export function FeaturesSection() {
  return (
    <section className="relative bg-gradient-to-b from-[hsl(204,75%,96%)] to-[hsl(174,85%,95%)] py-14 sm:py-20 overflow-hidden">
      {/* Static geometric background - medical cross grid */}
      <div className="absolute inset-0 pattern-cross-grid" />
      {/* Connected nodes - top right */}
      <svg className="absolute top-6 right-4 opacity-[0.07]" width="100" height="80" viewBox="0 0 100 80" fill="none">
        <circle cx="15" cy="15" r="2.5" fill="hsl(204,75%,38%)" />
        <circle cx="50" cy="8" r="2" fill="hsl(174,85%,36%)" />
        <circle cx="85" cy="20" r="2.5" fill="hsl(82,55%,48%)" />
        <circle cx="30" cy="55" r="2" fill="hsl(204,75%,38%)" />
        <circle cx="70" cy="65" r="2.5" fill="hsl(174,85%,36%)" />
        <line x1="15" y1="15" x2="50" y2="8" stroke="hsl(204,75%,38%)" strokeWidth="0.5" />
        <line x1="50" y1="8" x2="85" y2="20" stroke="hsl(174,85%,36%)" strokeWidth="0.5" />
        <line x1="15" y1="15" x2="30" y2="55" stroke="hsl(204,75%,38%)" strokeWidth="0.5" />
        <line x1="85" y1="20" x2="70" y2="65" stroke="hsl(82,55%,48%)" strokeWidth="0.5" />
        <line x1="30" y1="55" x2="70" y2="65" stroke="hsl(174,85%,36%)" strokeWidth="0.5" />
      </svg>
      {/* Static medical cross - bottom left */}
      <svg className="absolute bottom-16 left-4 opacity-[0.06]" width="50" height="50" viewBox="0 0 40 40" fill="none">
        <rect x="16" y="4" width="8" height="32" rx="2" fill="hsl(204,75%,38%)" />
        <rect x="4" y="16" width="32" height="8" rx="2" fill="hsl(204,75%,38%)" />
      </svg>
      {/* Horizontal circuit line */}
      <svg className="absolute top-[45%] left-0 w-full h-4 opacity-[0.06]" viewBox="0 0 800 16" fill="none" preserveAspectRatio="none">
        <path d="M0 8 H250 L260 3 L270 13 L280 8 H500 L510 3 L520 13 L530 8 H800" stroke="hsl(174,85%,36%)" strokeWidth="1" />
        <circle cx="250" cy="8" r="2" fill="hsl(174,85%,36%)" />
        <circle cx="500" cy="8" r="2" fill="hsl(174,85%,36%)" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          {/* Gradient accent line */}
          <div className="w-12 h-1 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] rounded-full mx-auto mb-4" />
          <p className="font-body text-sm font-semibold text-[hsl(174,85%,36%)] uppercase tracking-wider mb-2">Features</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Powerful Features
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-md mx-auto">
            Everything you need for efficient, empathetic patient triage
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, idx) => (
            <Card key={idx} className="group bg-gradient-to-br from-white to-[hsl(204,75%,98%)] border border-border shadow-md hover:shadow-lg hover:border-[hsl(204,75%,38%)]/20 transition-all duration-300 rounded-xl overflow-hidden">
              {/* Top gradient accent bar */}
              <div className={`h-1 bg-gradient-to-r ${feature.gradientFrom} ${feature.gradientTo}`} />
              <CardContent className="p-5">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.gradientFrom} ${feature.gradientTo} flex items-center justify-center text-white mb-3.5 shadow-sm group-hover:scale-105 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="font-heading text-base font-semibold text-foreground mb-1.5">{feature.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-3 leading-relaxed">{feature.description}</p>
                <span className="inline-block px-2.5 py-1 bg-[hsl(174,85%,36%)]/8 text-[hsl(174,85%,30%)] text-xs font-semibold rounded-full">
                  {feature.highlight}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
