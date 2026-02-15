'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { ArrowRight, Activity, Clock, Layers } from 'lucide-react';

function StaticMedicalBackground() {
  return (
    <>
      {/* Hexagonal grid pattern overlay */}
      <div className="absolute inset-0 pattern-hex" />

      {/* Circuit board traces */}
      <div className="absolute inset-0 pattern-circuit" />

      {/* Static medical cross grid - top left cluster */}
      <svg className="absolute top-[5%] left-[3%] opacity-[0.06]" width="120" height="120" viewBox="0 0 120 120" fill="none">
        <rect x="24" y="8" width="12" height="44" rx="3" fill="white" />
        <rect x="8" y="24" width="44" height="12" rx="3" fill="white" />
        <rect x="84" y="68" width="8" height="32" rx="2" fill="white" />
        <rect x="72" y="80" width="32" height="8" rx="2" fill="white" />
      </svg>

      {/* Static medical cross - top right */}
      <svg className="absolute top-[8%] right-[6%] opacity-[0.05]" width="48" height="48" viewBox="0 0 40 40" fill="none">
        <rect x="16" y="4" width="8" height="32" rx="2" fill="white" />
        <rect x="4" y="16" width="32" height="8" rx="2" fill="white" />
      </svg>

      {/* Stethoscope - static, left side */}
      <svg className="absolute top-[12%] left-[8%] opacity-[0.10]" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
        <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
        <circle cx="20" cy="10" r="2" />
      </svg>

      {/* Heart pulse - static, right side */}
      <svg className="absolute top-[18%] right-[10%] opacity-[0.08]" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="hsl(174,90%,70%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
      </svg>

      {/* Pill - static, bottom left */}
      <svg className="absolute bottom-[28%] left-[5%] opacity-[0.07]" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>

      {/* Syringe - static, bottom right */}
      <svg className="absolute bottom-[35%] right-[6%] opacity-[0.06]" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 2 4 4" /><path d="m17 7 3-3" />
        <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
        <path d="m9 11 4 4" /><path d="m5 19-3 3" /><path d="m14 4 6 6" />
      </svg>

      {/* Thermometer - static, mid-left */}
      <svg className="absolute top-[44%] left-[14%] opacity-[0.08]" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="hsl(82,60%,65%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
      </svg>

      {/* Clipboard - static, mid-right */}
      <svg className="absolute top-[55%] right-[12%] opacity-[0.05]" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M9 14h6" /><path d="M9 18h6" /><path d="M12 10v8" />
      </svg>

      {/* DNA helix - static, bottom center-left */}
      <svg className="absolute bottom-[14%] left-[22%] opacity-[0.04]" width="28" height="48" viewBox="0 0 30 50" fill="none" stroke="white" strokeWidth="1">
        <path d="M5 5 C15 15 15 20 25 25" /><path d="M25 5 C15 15 15 20 5 25" />
        <path d="M5 25 C15 35 15 40 25 45" /><path d="M25 25 C15 35 15 40 5 45" />
        <circle cx="5" cy="5" r="1.5" fill="white" /><circle cx="25" cy="5" r="1.5" fill="white" />
        <circle cx="25" cy="25" r="1.5" fill="white" /><circle cx="5" cy="25" r="1.5" fill="white" />
        <circle cx="25" cy="45" r="1.5" fill="white" /><circle cx="5" cy="45" r="1.5" fill="white" />
      </svg>

      {/* Medical cross grid - bottom right */}
      <svg className="absolute bottom-[10%] right-[25%] opacity-[0.03]" width="60" height="60" viewBox="0 0 40 40" fill="none">
        <rect x="16" y="4" width="8" height="32" rx="2" fill="white" />
        <rect x="4" y="16" width="32" height="8" rx="2" fill="white" />
      </svg>

      {/* Static EKG pulse line - horizontal across middle */}
      <svg className="absolute top-[48%] left-0 w-full h-12 opacity-[0.04]" viewBox="0 0 800 40" fill="none" preserveAspectRatio="none">
        <path d="M0 20 L150 20 L170 20 L185 8 L200 32 L215 4 L230 36 L245 18 L260 20 L400 20 L420 20 L435 10 L450 30 L465 6 L480 34 L495 19 L510 20 L800 20" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Gradient orbs for depth - static */}
      <div className="absolute top-16 right-[-100px] w-72 h-72 rounded-full bg-[hsl(174,85%,36%)]/20 blur-[100px]" />
      <div className="absolute bottom-24 left-[-80px] w-56 h-56 rounded-full bg-[hsl(82,55%,48%)]/12 blur-[80px]" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[hsl(204,75%,50%)]/8 blur-[120px]" />

      {/* Connected nodes network - static geometric pattern */}
      <svg className="absolute top-[65%] right-[2%] opacity-[0.04]" width="120" height="100" viewBox="0 0 120 100" fill="none">
        <circle cx="20" cy="20" r="3" fill="white" />
        <circle cx="60" cy="10" r="2" fill="white" />
        <circle cx="100" cy="30" r="3" fill="white" />
        <circle cx="40" cy="60" r="2" fill="white" />
        <circle cx="80" cy="70" r="3" fill="white" />
        <circle cx="110" cy="80" r="2" fill="white" />
        <line x1="20" y1="20" x2="60" y2="10" stroke="white" strokeWidth="0.5" />
        <line x1="60" y1="10" x2="100" y2="30" stroke="white" strokeWidth="0.5" />
        <line x1="20" y1="20" x2="40" y2="60" stroke="white" strokeWidth="0.5" />
        <line x1="100" y1="30" x2="80" y2="70" stroke="white" strokeWidth="0.5" />
        <line x1="40" y1="60" x2="80" y2="70" stroke="white" strokeWidth="0.5" />
        <line x1="80" y1="70" x2="110" y2="80" stroke="white" strokeWidth="0.5" />
      </svg>
    </>
  );
}

export function HeroSection() {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden min-h-[100dvh] flex items-center bg-gradient-to-br from-[hsl(215,70%,12%)] via-[hsl(204,75%,22%)] to-[hsl(180,60%,18%)]">
      <StaticMedicalBackground />

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="w-full h-[60px] sm:h-[80px]">
          <path d="M0 60 C360 120 720 0 1080 60 S1440 80 1440 80 L1440 120 L0 120 Z" fill="hsl(200, 20%, 98%)" />
        </svg>
      </div>

      <div className="relative w-full max-w-4xl mx-auto px-5 py-20 sm:px-6 lg:px-8 text-center">
        {/* Logo with glow */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-[hsl(174,85%,36%)]/30 rounded-2xl blur-xl scale-150" />
            <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 shadow-2xl">
              <Image
                src="/logo.png"
                alt="KaniAI"
                width={72}
                height={72}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1 className="font-heading text-[2.5rem] sm:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-[1.08] tracking-tight">
          Smart Patient Triage,
          <br />
          <span className="bg-gradient-to-r from-[hsl(174,90%,65%)] to-[hsl(82,60%,65%)] bg-clip-text text-transparent">
            Faster Care
          </span>
        </h1>

        <p className="font-body text-base sm:text-lg text-blue-100/70 max-w-lg mx-auto leading-relaxed mb-10">
          AI-powered Emergency Severity Index assessment with patient-friendly explanations. Empowering healthcare teams to save lives.
        </p>

        {/* CTAs */}
        <div className="flex flex-col gap-3 max-w-xs mx-auto sm:flex-row sm:max-w-md sm:justify-center mb-14">
          {user ? (
            <>
              {user.role === 'staff' && (
                <>
                  {user.position === 'doctor' && (
                    <>
                      <Link href="/doctor/dashboard" className="flex-1">
                        <Button className="w-full h-13 text-base font-semibold bg-white text-[hsl(204,75%,25%)] hover:bg-white/90 rounded-xl shadow-lg shadow-black/20">
                          My Patients
                        </Button>
                      </Link>
                      <Link href="/queue" className="flex-1">
                        <Button className="w-full h-13 text-base font-semibold bg-[hsl(174,85%,36%)] text-white hover:bg-[hsl(174,85%,32%)] rounded-xl shadow-lg shadow-[hsl(174,85%,20%)]/30">
                          Queue <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </>
                  )}
                  {user.position === 'nurse' && (
                    <>
                      <Link href="/nurse/dashboard" className="flex-1">
                        <Button className="w-full h-13 text-base font-semibold bg-white text-[hsl(204,75%,25%)] hover:bg-white/90 rounded-xl shadow-lg shadow-black/20">
                          Patient Data
                        </Button>
                      </Link>
                      <Link href="/triage" className="flex-1">
                        <Button className="w-full h-13 text-base font-semibold bg-[hsl(174,85%,36%)] text-white hover:bg-[hsl(174,85%,32%)] rounded-xl shadow-lg shadow-[hsl(174,85%,20%)]/30">
                          New Triage <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </>
                  )}
                  {user.position === 'admin' && (
                    <>
                      <Link href="/admin/dashboard" className="flex-1">
                        <Button className="w-full h-13 text-base font-semibold bg-white text-[hsl(204,75%,25%)] hover:bg-white/90 rounded-xl shadow-lg shadow-black/20">
                          Analytics
                        </Button>
                      </Link>
                      <Link href="/queue" className="flex-1">
                        <Button className="w-full h-13 text-base font-semibold bg-[hsl(174,85%,36%)] text-white hover:bg-[hsl(174,85%,32%)] rounded-xl shadow-lg shadow-[hsl(174,85%,20%)]/30">
                          Queue <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </>
                  )}
                </>
              )}
              {user.role === 'patient' && (
                <Link href="/patient/dashboard" className="flex-1">
                  <Button className="w-full h-13 text-base font-semibold bg-white text-[hsl(204,75%,25%)] hover:bg-white/90 rounded-xl shadow-lg shadow-black/20">
                    View My Results
                  </Button>
                </Link>
              )}
            </>
          ) : (
            <>
              <Link href="/login" className="flex-1">
                <Button className="w-full h-13 text-base font-semibold bg-white text-[hsl(204,75%,25%)] hover:bg-white/90 rounded-xl shadow-lg shadow-black/20">
                  Login Now
                </Button>
              </Link>
              <Link href="/login?tab=patient" className="flex-1">
                <Button className="w-full h-13 text-base font-semibold bg-[hsl(174,85%,36%)] text-white hover:bg-[hsl(174,85%,32%)] rounded-xl shadow-lg shadow-[hsl(174,85%,20%)]/30">
                  I&apos;m a Patient <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 max-w-sm sm:max-w-md mx-auto">
          <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 border border-white/[0.08] hover:bg-white/[0.12] transition-colors">
            <Activity className="w-5 h-5 text-[hsl(174,90%,65%)] mx-auto mb-1.5" />
            <div className="font-heading text-2xl sm:text-3xl font-bold text-white">98%</div>
            <div className="font-body text-[11px] text-blue-200/60 uppercase tracking-wide">Accuracy</div>
          </div>
          <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 border border-white/[0.08] hover:bg-white/[0.12] transition-colors">
            <Clock className="w-5 h-5 text-[hsl(174,90%,65%)] mx-auto mb-1.5" />
            <div className="font-heading text-2xl sm:text-3xl font-bold text-white">&lt;2m</div>
            <div className="font-body text-[11px] text-blue-200/60 uppercase tracking-wide">Assessment</div>
          </div>
          <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 border border-white/[0.08] hover:bg-white/[0.12] transition-colors">
            <Layers className="w-5 h-5 text-[hsl(174,90%,65%)] mx-auto mb-1.5" />
            <div className="font-heading text-2xl sm:text-3xl font-bold text-white">5</div>
            <div className="font-body text-[11px] text-blue-200/60 uppercase tracking-wide">ESI Levels</div>
          </div>
        </div>
      </div>
    </section>
  );
}
