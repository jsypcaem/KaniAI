'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Home, Plus, BarChart3, Settings, TrendingUp } from 'lucide-react';
import { useAuth } from '@/components/auth/auth-provider';

export function BottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  // Helper function to render simple navigation (2 items)
  const renderSimpleNav = (items: Array<{ path: string; icon: typeof Home; label: string; name: string }>) => {
    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40">
        {/* Gradient top border line */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(204,75%,38%)]/30 to-transparent" />

        <div className="relative bg-white/95 backdrop-blur-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.1)]">
          {/* Subtle gradient wash inside the bar */}
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(204,75%,96%)]/50 to-transparent pointer-events-none" />

          {/* Subtle geometric accent */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 400 80" fill="none" preserveAspectRatio="xMidYMid slice">
            <path d="M0 40 H120 L130 30 L140 50 L150 25 L160 55 L170 38 H230 L240 30 L250 50 L260 25 L270 55 L280 38 H400" stroke="hsl(204,75%,38%)" strokeWidth="1" />
          </svg>

          <div className="relative flex items-end justify-around max-w-md mx-auto px-6 pb-[env(safe-area-inset-bottom,8px)]">
            {items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className="flex flex-col items-center pt-3 pb-2 px-5 group"
                >
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                    active
                      ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                      : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                  }`}>
                    <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                      active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                    }`} />
                    {active && (
                      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
                    )}
                  </div>
                  <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                  }`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    );
  };

  // Patient navigation
  if (user?.role === 'patient') {
    const patientItems = [
      { path: '/patient/dashboard', icon: Home, label: 'Home', name: 'home' },
      { path: '/patient/settings', icon: Settings, label: 'Settings', name: 'settings' },
    ];

    return renderSimpleNav(patientItems);
  }

  // Admin navigation
  if (user?.role === 'staff' && user.position === 'admin') {
    const adminItems = [
      { path: '/admin/dashboard', icon: Home, label: 'Home', name: 'home' },
      { path: '/admin/fairness-analysis', icon: TrendingUp, label: 'Fairness', name: 'fairness' },
      { path: '/admin/settings', icon: Settings, label: 'Settings', name: 'settings' },
    ];

    return renderSimpleNav(adminItems);
  }

  // Doctor navigation
  if (user?.role === 'staff' && user.position === 'doctor') {
    const doctorItems = [
      { path: '/doctor/dashboard', icon: Home, label: 'Patients', name: 'patients' },
      { path: '/doctor/ai-diagnosis', icon: Plus, label: 'AI Diagnosis', name: 'ai' },
      { path: '/doctor/settings', icon: Settings, label: 'Settings', name: 'settings' },
    ];

    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40">
        {/* Gradient top border line */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(204,75%,38%)]/30 to-transparent" />

        <div className="relative bg-white/95 backdrop-blur-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.1)]">
          {/* Subtle gradient wash inside the bar */}
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(204,75%,96%)]/50 to-transparent pointer-events-none" />

          {/* Subtle geometric accent */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 400 80" fill="none" preserveAspectRatio="xMidYMid slice">
            <path d="M0 40 H120 L130 30 L140 50 L150 25 L160 55 L170 38 H230 L240 30 L250 50 L260 25 L270 55 L280 38 H400" stroke="hsl(204,75%,38%)" strokeWidth="1" />
          </svg>

          <div className="relative flex items-end justify-around max-w-md mx-auto px-6 pb-[env(safe-area-inset-bottom,8px)]">
            {/* Left item */}
            {(() => {
              const item = doctorItems[0];
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  href={item.path}
                  className="flex flex-col items-center pt-3 pb-2 px-5 group"
                >
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                    active
                      ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                      : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                  }`}>
                    <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                      active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                    }`} />
                    {active && (
                      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
                    )}
                  </div>
                  <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                  }`}>
                    {item.label}
                  </span>
                </Link>
              );
            })()}

            {/* Center FAB - AI Diagnosis */}
            <div className="relative flex flex-col items-center -mt-6 px-2">
              {/* Glow behind FAB */}
              <div className={`absolute top-0 w-16 h-16 rounded-full transition-all duration-500 ${
                isActive('/doctor/ai-diagnosis')
                  ? 'bg-[hsl(204,75%,38%)]/25 blur-xl scale-150'
                  : 'bg-[hsl(204,75%,38%)]/12 blur-lg scale-110'
              }`} />

              <Link href="/doctor/ai-diagnosis" className="relative group">
                <div className={`
                  relative flex items-center justify-center w-[62px] h-[62px] rounded-[22px] transition-all duration-300
                  bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]
                  ring-[3px] ring-white
                  ${isActive('/doctor/ai-diagnosis')
                    ? 'shadow-[0_4px_20px_rgba(30,120,180,0.45)] scale-105'
                    : 'shadow-[0_4px_16px_rgba(30,120,180,0.3)] group-hover:shadow-[0_6px_24px_rgba(30,120,180,0.45)] group-hover:scale-105'
                  }
                `}>
                  {/* Inner highlight shimmer */}
                  <div className="absolute inset-[2px] rounded-[20px] bg-gradient-to-br from-white/20 to-transparent" />

                  <Plus className="relative w-7 h-7 text-white" strokeWidth={2.5} />

                  {/* Active pulse ring */}
                  {isActive('/doctor/ai-diagnosis') && (
                    <div className="absolute inset-0 rounded-[22px] ring-2 ring-[hsl(174,85%,36%)]/40 animate-ping" style={{ animationDuration: '2s' }} />
                  )}
                </div>
              </Link>

              <span className={`font-heading text-[10px] font-bold tracking-wide mt-1.5 transition-colors duration-300 ${
                isActive('/doctor/ai-diagnosis') ? 'text-[hsl(204,75%,38%)]' : 'text-[hsl(204,75%,38%)]/70'
              }`}>
                AI
              </span>
            </div>

            {/* Right item */}
            {(() => {
              const item = doctorItems[2];
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  href={item.path}
                  className="flex flex-col items-center pt-3 pb-2 px-5 group"
                >
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                    active
                      ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                      : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                  }`}>
                    <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                      active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                    }`} />
                    {active && (
                      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
                    )}
                  </div>
                  <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                  }`}>
                    {item.label}
                  </span>
                </Link>
              );
            })()}
          </div>
        </div>
      </nav>
    );
  }

  // Nurse navigation
  if (user?.role === 'staff' && user.position === 'nurse') {
    const nurseItems = [
      { path: '/queue', icon: Home, label: 'Queue', name: 'queue' },
      { path: '/triage', icon: Plus, label: 'Triage', name: 'triage' },
      { path: '/nurse/settings', icon: Settings, label: 'Settings', name: 'settings' },
    ];

    const triageActive = isActive('/triage');

    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40">
        {/* Gradient top border line */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(204,75%,38%)]/30 to-transparent" />

        <div className="relative bg-white/95 backdrop-blur-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.1)]">
          {/* Subtle gradient wash inside the bar */}
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(204,75%,96%)]/50 to-transparent pointer-events-none" />

          {/* Subtle geometric accent */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 400 80" fill="none" preserveAspectRatio="xMidYMid slice">
            <path d="M0 40 H120 L130 30 L140 50 L150 25 L160 55 L170 38 H230 L240 30 L250 50 L260 25 L270 55 L280 38 H400" stroke="hsl(204,75%,38%)" strokeWidth="1" />
          </svg>

          <div className="relative flex items-end justify-around max-w-md mx-auto px-6 pb-[env(safe-area-inset-bottom,8px)]">
            {/* Left item */}
            {(() => {
              const item = nurseItems[0];
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  href={item.path}
                  className="flex flex-col items-center pt-3 pb-2 px-5 group"
                >
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                    active
                      ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                      : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                  }`}>
                    <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                      active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                    }`} />
                    {active && (
                      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
                    )}
                  </div>
                  <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                  }`}>
                    {item.label}
                  </span>
                </Link>
              );
            })()}

            {/* Center FAB - Triage */}
            <div className="relative flex flex-col items-center -mt-6 px-2">
              {/* Glow behind FAB — always visible, stronger when active */}
              <div className={`absolute top-0 w-16 h-16 rounded-full transition-all duration-500 ${
                triageActive
                  ? 'bg-[hsl(204,75%,38%)]/25 blur-xl scale-150'
                  : 'bg-[hsl(204,75%,38%)]/12 blur-lg scale-110'
              }`} />

              <Link href="/triage" className="relative group">
                <div className={`
                  relative flex items-center justify-center w-[62px] h-[62px] rounded-[22px] transition-all duration-300
                  bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]
                  ring-[3px] ring-white
                  ${triageActive
                    ? 'shadow-[0_4px_20px_rgba(30,120,180,0.45)] scale-105'
                    : 'shadow-[0_4px_16px_rgba(30,120,180,0.3)] group-hover:shadow-[0_6px_24px_rgba(30,120,180,0.45)] group-hover:scale-105'
                  }
                `}>
                  {/* Inner highlight shimmer */}
                  <div className="absolute inset-[2px] rounded-[20px] bg-gradient-to-br from-white/20 to-transparent" />

                  <Plus className="relative w-7 h-7 text-white" strokeWidth={2.5} />

                  {/* Active pulse ring */}
                  {triageActive && (
                    <div className="absolute inset-0 rounded-[22px] ring-2 ring-[hsl(174,85%,36%)]/40 animate-ping" style={{ animationDuration: '2s' }} />
                  )}
                </div>
              </Link>

              <span className={`font-heading text-[10px] font-bold tracking-wide mt-1.5 transition-colors duration-300 ${
                triageActive ? 'text-[hsl(204,75%,38%)]' : 'text-[hsl(204,75%,38%)]/70'
              }`}>
                Triage
              </span>
            </div>

            {/* Right item */}
            {(() => {
              const item = nurseItems[2];
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  href={item.path}
                  className="flex flex-col items-center pt-3 pb-2 px-5 group"
                >
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                    active
                      ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                      : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                  }`}>
                    <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                      active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                    }`} />
                    {active && (
                      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
                    )}
                  </div>
                  <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                  }`}>
                    {item.label}
                  </span>
                </Link>
              );
            })()}
          </div>
        </div>
      </nav>
    );
  }

  // Fallback (should not reach here)
  const sideItems = [
    { path: '/', icon: Home, label: 'Queue', name: 'queue' },
    { path: '/admin', icon: BarChart3, label: 'Admin', name: 'admin' },
  ];

  const triageActive = isActive('/triage');

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40">
      {/* Gradient top border line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(204,75%,38%)]/30 to-transparent" />

      <div className="relative bg-white/95 backdrop-blur-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.1)]">
        {/* Subtle gradient wash inside the bar */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(204,75%,96%)]/50 to-transparent pointer-events-none" />

        {/* Subtle geometric accent */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 400 80" fill="none" preserveAspectRatio="xMidYMid slice">
          <path d="M0 40 H120 L130 30 L140 50 L150 25 L160 55 L170 38 H230 L240 30 L250 50 L260 25 L270 55 L280 38 H400" stroke="hsl(204,75%,38%)" strokeWidth="1" />
        </svg>

        <div className="relative flex items-end justify-around max-w-md mx-auto px-6 pb-[env(safe-area-inset-bottom,8px)]">
          {/* Left nav item */}
          {(() => {
            const item = sideItems[0];
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                href={item.path}
                className="flex flex-col items-center pt-3 pb-2 px-5 group"
              >
                <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                  active
                    ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                    : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                }`}>
                  <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                  }`} />
                  {active && (
                    <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]" />
                  )}
                </div>
                <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                  active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          })()}

          {/* Center FAB - New Triage */}
          <div className="relative flex flex-col items-center -mt-6 px-2">
            {/* Glow behind FAB — always visible, stronger when active */}
            <div className={`absolute top-0 w-16 h-16 rounded-full transition-all duration-500 ${
              triageActive
                ? 'bg-[hsl(204,75%,38%)]/25 blur-xl scale-150'
                : 'bg-[hsl(204,75%,38%)]/12 blur-lg scale-110'
            }`} />

            <Link href="/triage" className="relative group">
              <div className={`
                relative flex items-center justify-center w-[62px] h-[62px] rounded-[22px] transition-all duration-300
                bg-gradient-to-br from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)]
                ring-[3px] ring-white
                ${triageActive
                  ? 'shadow-[0_4px_20px_rgba(30,120,180,0.45)] scale-105'
                  : 'shadow-[0_4px_16px_rgba(30,120,180,0.3)] group-hover:shadow-[0_6px_24px_rgba(30,120,180,0.45)] group-hover:scale-105'
                }
              `}>
                {/* Inner highlight shimmer */}
                <div className="absolute inset-[2px] rounded-[20px] bg-gradient-to-br from-white/20 to-transparent" />

                {/* Logo watermark behind + icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.1] rounded-[22px] overflow-hidden">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={40}
                    height={40}
                    className="rounded-lg"
                  />
                </div>

                <Plus className="relative w-7 h-7 text-white" strokeWidth={2.5} />

                {/* Active pulse ring */}
                {triageActive && (
                  <div className="absolute inset-0 rounded-[22px] ring-2 ring-[hsl(174,85%,36%)]/40 animate-ping" style={{ animationDuration: '2s' }} />
                )}
              </div>
            </Link>

            <span className={`font-heading text-[10px] font-bold tracking-wide mt-1.5 transition-colors duration-300 ${
              triageActive ? 'text-[hsl(204,75%,38%)]' : 'text-[hsl(204,75%,38%)]/70'
            }`}>
              Triage
            </span>
          </div>

          {/* Right nav item */}
          {(() => {
            const item = sideItems[1];
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                href={item.path}
                className="flex flex-col items-center pt-3 pb-2 px-5 group"
              >
                <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                  active
                    ? 'bg-[hsl(204,75%,38%)]/12 shadow-sm'
                    : 'group-hover:bg-[hsl(204,75%,38%)]/5'
                }`}>
                  <Icon className={`w-[22px] h-[22px] transition-colors duration-300 ${
                    active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-[hsl(204,75%,38%)]/60'
                  }`} />
                  {active && (
                    <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-gradient-to-r from-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
                  )}
                </div>
                <span className={`font-heading text-[10px] font-semibold tracking-wide mt-0.5 transition-colors duration-300 ${
                  active ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400 group-hover:text-gray-500'
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          })()}
        </div>
      </div>
    </nav>
  );
}
