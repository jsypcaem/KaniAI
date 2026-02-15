import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, Building2, Users } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative bg-gradient-to-b from-white to-[hsl(204,75%,96%)] py-14 sm:py-20 overflow-hidden">
      {/* Static geometric - diagonal grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 400 200" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M0 0 L200 200 M100 0 L300 200 M200 0 L400 200 M300 0 L400 100" stroke="hsl(174,85%,36%)" strokeWidth="0.5" />
        <path d="M400 0 L200 200 M300 0 L100 200 M200 0 L0 200 M100 0 L0 100" stroke="hsl(204,75%,38%)" strokeWidth="0.5" />
      </svg>
      {/* Hexagonal accent - top right */}
      <svg className="absolute top-6 right-6 opacity-[0.06]" width="60" height="52" viewBox="0 0 60 52" fill="none">
        <path d="M30 2 L56 15 L56 39 L30 52 L4 39 L4 15 Z" stroke="hsl(174,85%,36%)" strokeWidth="0.8" />
      </svg>

      {/* Radial gradient orb behind CTA card */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full bg-[hsl(204,75%,38%)]/[0.04] blur-[80px]" />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Main CTA Card */}
        <Card className="border-0 overflow-hidden rounded-2xl shadow-2xl">
          <div className="relative bg-gradient-to-br from-[hsl(215,70%,12%)] via-[hsl(204,75%,22%)] to-[hsl(180,60%,18%)]">
            {/* Static geometric inside CTA */}
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[hsl(174,85%,36%)]/10 blur-[60px]" />
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-[hsl(82,55%,48%)]/8 blur-[50px]" />
            <div className="absolute inset-0 pattern-hex" />

            {/* Medical cross + circuit nodes */}
            <svg className="absolute top-[15%] right-[8%] opacity-[0.04]" width="80" height="80" viewBox="0 0 80 80" fill="none">
              <rect x="32" y="8" width="16" height="64" rx="3" fill="white" />
              <rect x="8" y="32" width="64" height="16" rx="3" fill="white" />
            </svg>
            <svg className="absolute bottom-[15%] left-[8%] opacity-[0.04]" width="60" height="50" viewBox="0 0 60 50" fill="none">
              <circle cx="8" cy="25" r="2" fill="white" /><circle cx="30" cy="8" r="2" fill="white" /><circle cx="52" cy="25" r="2" fill="white" /><circle cx="30" cy="42" r="2" fill="white" />
              <line x1="8" y1="25" x2="30" y2="8" stroke="white" strokeWidth="0.5" />
              <line x1="30" y1="8" x2="52" y2="25" stroke="white" strokeWidth="0.5" />
              <line x1="52" y1="25" x2="30" y2="42" stroke="white" strokeWidth="0.5" />
              <line x1="30" y1="42" x2="8" y2="25" stroke="white" strokeWidth="0.5" />
            </svg>

            <CardContent className="relative p-7 sm:p-12 text-center">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                Ready to Transform Patient Care?
              </h2>
              <p className="font-body text-sm sm:text-base text-blue-100/60 mb-8 max-w-lg mx-auto leading-relaxed">
                Join hospitals worldwide using KaniAI to make faster, smarter triage decisions while improving patient communication.
              </p>

              <div className="flex flex-col gap-3 max-w-xs mx-auto sm:flex-row sm:max-w-md sm:justify-center">
                <Link href="/triage" className="flex-1">
                  <Button className="w-full h-13 text-base font-semibold bg-white text-[hsl(204,75%,25%)] hover:bg-white/90 rounded-xl shadow-lg shadow-black/20">
                    Start Triaging Now
                  </Button>
                </Link>
                <Link href="/queue" className="flex-1">
                  <Button className="w-full h-13 text-base font-semibold bg-[hsl(174,85%,36%)] text-white hover:bg-[hsl(174,85%,32%)] rounded-xl shadow-lg shadow-[hsl(174,85%,20%)]/30">
                    View Live Queue <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </div>
        </Card>

        {/* Trust indicators with colored left borders */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="group flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-white to-[hsl(82,55%,98%)] border border-border border-l-4 border-l-[hsl(82,55%,48%)] shadow-sm hover:shadow-md hover:border-[hsl(82,55%,48%)]/20 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(82,55%,38%)] to-[hsl(82,55%,50%)] flex items-center justify-center flex-shrink-0 text-white shadow-sm group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground mb-0.5">Proven Results</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">
                98% accuracy in ESI level prediction validated across multiple hospitals.
              </p>
            </div>
          </div>

          <div className="group flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-white to-[hsl(204,75%,98%)] border border-border border-l-4 border-l-[hsl(204,75%,38%)] shadow-sm hover:shadow-md hover:border-[hsl(204,75%,38%)]/20 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] flex items-center justify-center flex-shrink-0 text-white shadow-sm group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground mb-0.5">Hospital Ready</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">
                Compliant with healthcare regulations. Designed for clinical workflows.
              </p>
            </div>
          </div>

          <div className="group flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-white to-[hsl(174,85%,97%)] border border-border border-l-4 border-l-[hsl(174,85%,36%)] shadow-sm hover:shadow-md hover:border-[hsl(174,85%,36%)]/20 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(174,85%,32%)] to-[hsl(174,85%,44%)] flex items-center justify-center flex-shrink-0 text-white shadow-sm group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground mb-0.5">Trusted By Teams</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">
                Empowers doctors, nurses, administrators, and patients with transparent AI.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
