import Link from 'next/link';
import Image from 'next/image';
import { Stethoscope, Activity, ShieldCheck, Brain, ArrowRight, Heart } from 'lucide-react';

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden">
      {/* Top curved transition from page bg */}
      <div className="relative bg-[hsl(200,20%,98%)]">
        <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-[50px] sm:h-[70px]">
          <path d="M0 100 C240 20 480 80 720 40 C960 0 1200 60 1440 20 L1440 100 L0 100 Z" fill="hsl(215,70%,10%)" />
        </svg>
      </div>

      {/* Main footer body */}
      <div className="relative bg-[hsl(215,70%,10%)] text-gray-300 pb-8 pt-2">
        {/* Geometric medical background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Grid dot pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }} />

          {/* Medical cross shapes */}
          <div className="absolute top-8 right-[10%] opacity-[0.04]">
            <svg width="60" height="60" viewBox="0 0 40 40" fill="none">
              <rect x="16" y="4" width="8" height="32" rx="2" fill="white" />
              <rect x="4" y="16" width="32" height="8" rx="2" fill="white" />
            </svg>
          </div>
          <div className="absolute bottom-20 left-[5%] opacity-[0.03] rotate-12">
            <svg width="45" height="45" viewBox="0 0 40 40" fill="none">
              <rect x="16" y="4" width="8" height="32" rx="2" fill="white" />
              <rect x="4" y="16" width="32" height="8" rx="2" fill="white" />
            </svg>
          </div>
          <div className="absolute top-[45%] right-[3%] opacity-[0.025] -rotate-6">
            <svg width="35" height="35" viewBox="0 0 40 40" fill="none">
              <rect x="16" y="4" width="8" height="32" rx="2" fill="white" />
              <rect x="4" y="16" width="32" height="8" rx="2" fill="white" />
            </svg>
          </div>

          {/* DNA helix */}
          <div className="absolute top-12 left-[15%] opacity-[0.04]">
            <svg width="20" height="40" viewBox="0 0 20 40" fill="none" stroke="white" strokeWidth="1">
              <path d="M3 3 C10 10 10 15 17 18" />
              <path d="M17 3 C10 10 10 15 3 18" />
              <path d="M3 18 C10 25 10 30 17 37" />
              <path d="M17 18 C10 25 10 30 3 37" />
            </svg>
          </div>

          {/* Heartbeat line */}
          <svg className="absolute bottom-[30%] left-0 w-full h-8 opacity-[0.025]" viewBox="0 0 800 30" fill="none" preserveAspectRatio="none">
            <path d="M0 15 L200 15 L220 15 L230 5 L240 25 L250 2 L260 28 L270 12 L280 15 L500 15 L520 15 L530 8 L540 22 L550 3 L560 27 L570 14 L580 15 L800 15" stroke="hsl(174,85%,50%)" strokeWidth="1" strokeLinecap="round" />
          </svg>

          {/* Gradient orbs */}
          <div className="absolute top-0 right-[-60px] w-48 h-48 rounded-full bg-[hsl(204,75%,38%)]/10 blur-[80px]" />
          <div className="absolute bottom-0 left-[-40px] w-40 h-40 rounded-full bg-[hsl(174,85%,36%)]/8 blur-[60px]" />
          <div className="absolute top-[50%] left-[60%] w-32 h-32 rounded-full bg-[hsl(82,55%,48%)]/6 blur-[50px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Feature cards row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 -mt-8">
            <div className="group bg-white/[0.05] backdrop-blur-sm rounded-2xl p-4 border border-white/[0.06] hover:bg-white/[0.10] hover:border-white/[0.12] transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(204,75%,48%)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Brain className="w-4.5 h-4.5 text-white" />
              </div>
              <h5 className="font-heading text-xs font-semibold text-white mb-1">AI Powered</h5>
              <p className="font-body text-[10px] text-gray-500 leading-snug">Advanced ML models for accurate triage</p>
            </div>
            <div className="group bg-white/[0.05] backdrop-blur-sm rounded-2xl p-4 border border-white/[0.06] hover:bg-white/[0.10] hover:border-white/[0.12] transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[hsl(174,85%,36%)] to-[hsl(174,85%,46%)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-4.5 h-4.5 text-white" />
              </div>
              <h5 className="font-heading text-xs font-semibold text-white mb-1">HIPAA Ready</h5>
              <p className="font-body text-[10px] text-gray-500 leading-snug">Compliant architecture built-in</p>
            </div>
            <div className="group bg-white/[0.05] backdrop-blur-sm rounded-2xl p-4 border border-white/[0.06] hover:bg-white/[0.10] hover:border-white/[0.12] transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[hsl(82,55%,42%)] to-[hsl(82,55%,52%)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Activity className="w-4.5 h-4.5 text-white" />
              </div>
              <h5 className="font-heading text-xs font-semibold text-white mb-1">Real-time</h5>
              <p className="font-body text-[10px] text-gray-500 leading-snug">Live queue & severity tracking</p>
            </div>
            <div className="group bg-white/[0.05] backdrop-blur-sm rounded-2xl p-4 border border-white/[0.06] hover:bg-white/[0.10] hover:border-white/[0.12] transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[hsl(340,70%,50%)] to-[hsl(340,70%,60%)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Heart className="w-4.5 h-4.5 text-white" />
              </div>
              <h5 className="font-heading text-xs font-semibold text-white mb-1">Patient First</h5>
              <p className="font-body text-[10px] text-gray-500 leading-snug">Friendly explanations for patients</p>
            </div>
          </div>

          {/* Middle section: Brand + Links + Contact in a curved card */}
          <div className="relative bg-white/[0.03] rounded-3xl border border-white/[0.06] p-6 sm:p-8 mb-8">
            {/* Inner decorative curve */}
            <div className="absolute top-0 left-0 right-0 overflow-hidden rounded-t-3xl">
              <svg viewBox="0 0 400 20" fill="none" preserveAspectRatio="none" className="w-full h-[10px]">
                <path d="M0 0 L400 0 L400 10 Q300 20 200 10 T0 15 Z" fill="hsl(204,75%,38%)" opacity="0.08" />
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[hsl(174,85%,36%)]/20 rounded-lg blur-md scale-150" />
                    <Image
                      src="/logo.png"
                      alt="KaniAI"
                      width={36}
                      height={36}
                      className="relative rounded-lg"
                    />
                  </div>
                  <span className="font-heading text-xl font-bold">
                    <span className="text-white">Kani</span>
                    <span className="text-[hsl(82,55%,55%)]">AI</span>
                  </span>
                </div>
                <p className="font-body text-sm text-gray-400 leading-relaxed mb-4">
                  Smart patient triage with AI-powered severity assessment and patient-friendly communication.
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(82,55%,48%)] animate-pulse" />
                  <span className="font-body text-xs text-gray-500">System operational</span>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-heading text-xs font-semibold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                  <div className="w-5 h-[2px] rounded-full bg-gradient-to-r from-[hsl(174,85%,36%)] to-transparent" />
                  Quick Links
                </h4>
                <ul className="space-y-2.5">
                  <li>
                    <Link href="/login" className="group font-body text-sm text-gray-400 hover:text-[hsl(174,90%,65%)] transition flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      <span className="group-hover:translate-x-1 transition-transform">Login</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/queue" className="group font-body text-sm text-gray-400 hover:text-[hsl(174,90%,65%)] transition flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      <span className="group-hover:translate-x-1 transition-transform">View Queue</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/admin" className="group font-body text-sm text-gray-400 hover:text-[hsl(174,90%,65%)] transition flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      <span className="group-hover:translate-x-1 transition-transform">Analytics</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact/Info */}
              <div>
                <h4 className="font-heading text-xs font-semibold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                  <div className="w-5 h-[2px] rounded-full bg-gradient-to-r from-[hsl(82,55%,48%)] to-transparent" />
                  About
                </h4>
                <ul className="space-y-3 font-body text-sm text-gray-400">
                  <li className="flex items-start gap-2.5">
                    <Stethoscope className="w-4 h-4 text-[hsl(204,75%,55%)] mt-0.5 flex-shrink-0" />
                    <span>Built for healthcare professionals</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[hsl(174,85%,50%)] mt-0.5 flex-shrink-0" />
                    <span>HIPAA compliant architecture</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Brain className="w-4 h-4 text-[hsl(82,55%,55%)] mt-0.5 flex-shrink-0" />
                    <span>Federated learning enabled</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="relative">
            {/* Subtle gradient line */}
            <div className="h-px bg-gradient-to-r from-transparent via-[hsl(204,75%,38%)]/30 to-transparent mb-5" />

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
              <p className="font-body text-sm text-gray-600">Team JNR | AI Hackathon - Pragyan'26</p>
              {/* <div className="flex items-center gap-1.5">
                <Heart className="w-3 h-3 text-[hsl(340,70%,50%)]" />
                <p className="font-body text-xs text-gray-500">Empowering healthcare teams to save lives.</p>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
