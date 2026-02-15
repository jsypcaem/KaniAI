'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { StaffLogin } from '@/components/auth/staff-login';
import { PatientLogin } from '@/components/auth/patient-login';
import { Building2, UserCircle } from 'lucide-react';

type LoginType = 'staff' | 'patient';

export default function LoginPage() {
  const [loginType, setLoginType] = useState<LoginType>('staff');

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-[hsl(204,75%,96%)] via-white to-[hsl(174,85%,95%)] flex items-center overflow-hidden">
      {/* Geometric SVG patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 opacity-[0.04] pointer-events-none">
        <div className="pattern-cross-grid w-full h-full" />
      </div>
      <div className="absolute bottom-0 left-0 w-72 h-72 opacity-[0.05] pointer-events-none">
        <div className="pattern-circuit w-full h-full" />
      </div>

      {/* Radial gradient orb behind form */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle,hsl(204,75%,90%)_0%,transparent_70%)] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-md w-full mx-auto px-4">
        {/* Logo/Brand */}
        <div className="text-center mb-8 animate-fade-in-down">
          <h1 className="text-3xl font-heading font-bold text-gray-900">
            <span className="text-[hsl(204,75%,38%)]">Kani</span>
            <span className="text-[hsl(174,85%,36%)]">AI</span>
          </h1>
          <p className="text-gray-600 mt-2 font-body">Smart Patient Triage</p>
        </div>

        {/* Login Type Selector */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <button
            onClick={() => setLoginType('staff')}
            className={`py-3 rounded-xl font-semibold transition-all btn-press flex items-center justify-center gap-2 ${
              loginType === 'staff'
                ? 'bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white shadow-lg shadow-[hsl(204,75%,38%)]/20'
                : 'bg-gray-100 text-gray-700 hover:bg-[hsl(204,75%,94%)]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Apollo Staff
          </button>
          <button
            onClick={() => setLoginType('patient')}
            className={`py-3 rounded-xl font-semibold transition-all btn-press flex items-center justify-center gap-2 ${
              loginType === 'patient'
                ? 'bg-gradient-to-r from-[hsl(174,85%,32%)] to-[hsl(82,55%,48%)] text-white shadow-lg shadow-[hsl(174,85%,36%)]/20'
                : 'bg-gray-100 text-gray-700 hover:bg-[hsl(204,75%,94%)]'
            }`}
          >
            <UserCircle className="w-4 h-4" />
            Patient
          </button>
        </div>

        {/* Login Forms */}
        <div key={loginType} className="animate-fade-in-up">
          {loginType === 'staff' ? <StaffLogin /> : <PatientLogin />}
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/">
            <Button variant="outline" className="text-gray-600 border-border rounded-xl hover:border-[hsl(204,75%,38%)]/30 btn-press">
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Info Banner */}
        <div className="mt-8 p-4 bg-[hsl(174,85%,95%)]/60 border border-[hsl(174,85%,36%)]/20 rounded-xl backdrop-blur-sm">
          <p className="text-xs text-[hsl(204,75%,25%)] font-semibold mb-2">
            This is a demo application. Use the credentials shown in the login forms.
          </p>
          <p className="text-xs text-[hsl(204,75%,30%)]">
            Patient OTP will be displayed on screen for demo purposes only.
          </p>
        </div>
      </div>
    </main>
  );
}
