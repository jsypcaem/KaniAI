'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
      {/* Brand gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />

      <div className="max-w-6xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/logo.png"
              alt="KaniAI"
              width={36}
              height={36}
              className="rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
            />
            <span className="font-heading text-2xl font-bold">
              <span className="text-[hsl(204,75%,38%)]">Kani</span>
              <span className="text-[hsl(82,55%,48%)]">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[hsl(204,75%,96%)] to-[hsl(174,85%,96%)]">
                  <span className="text-sm font-semibold text-gray-800">
                    {user.name}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                    user.role === 'staff'
                      ? 'bg-[hsl(204,75%,38%)]/10 text-[hsl(204,75%,38%)]'
                      : 'bg-[hsl(82,55%,48%)]/10 text-[hsl(82,55%,38%)]'
                  }`}>
                    {user.role === 'staff' ? user.position : 'Patient'}
                  </span>
                </div>

                <div className="flex items-center gap-2 border-l border-[hsl(204,75%,38%)]/15 pl-3">
                  {user.role === 'staff' && (
                    <>
                      {user.position === 'doctor' && (
                        <Link href="/doctor/dashboard">
                          <Button variant="outline" size="sm" className="rounded-lg border-[hsl(204,75%,38%)]/20 text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)] hover:border-[hsl(204,75%,38%)]/40 transition-all">
                            My Patients
                          </Button>
                        </Link>
                      )}
                      {user.position === 'nurse' && (
                        <>
                          <Link href="/nurse/dashboard">
                            <Button variant="outline" size="sm" className="rounded-lg border-[hsl(204,75%,38%)]/20 text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)] hover:border-[hsl(204,75%,38%)]/40 transition-all">
                              Input Data
                            </Button>
                          </Link>
                          <Link href="/queue">
                            <Button variant="outline" size="sm" className="rounded-lg border-[hsl(174,85%,36%)]/20 text-gray-700 hover:bg-[hsl(174,85%,95%)] hover:text-[hsl(174,85%,30%)] hover:border-[hsl(174,85%,36%)]/40 transition-all">
                              Queue
                            </Button>
                          </Link>
                        </>
                      )}
                      {user.position === 'admin' && (
                        <Link href="/admin/dashboard">
                          <Button variant="outline" size="sm" className="rounded-lg border-[hsl(204,75%,38%)]/20 text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)] hover:border-[hsl(204,75%,38%)]/40 transition-all">
                            Analytics
                          </Button>
                        </Link>
                      )}
                    </>
                  )}
                  {user.role === 'patient' && (
                    <Link href="/patient/dashboard">
                      <Button variant="outline" size="sm" className="rounded-lg border-[hsl(204,75%,38%)]/20 text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)] hover:border-[hsl(204,75%,38%)]/40 transition-all">
                        My Results
                      </Button>
                    </Link>
                  )}
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="rounded-lg border-red-200 text-red-500 hover:text-red-600 hover:bg-red-50/80 hover:border-red-300 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <Link href="/login">
                <Button className="bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] text-white rounded-xl shadow-sm hover:shadow-md transition-all">
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="sm:hidden flex items-center gap-2">
            {user ? (
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 rounded-xl hover:bg-[hsl(204,75%,96%)] text-gray-600 hover:text-[hsl(204,75%,38%)] transition-all"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            ) : (
              <Link href="/login">
                <Button size="sm" className="bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] text-white rounded-xl shadow-sm">
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && user && (
          <div className="sm:hidden mt-3 pt-3 border-t border-[hsl(204,75%,38%)]/10 space-y-1.5 pb-2">
            <div className="flex items-center gap-2.5 mb-3 px-2 py-2 rounded-xl bg-gradient-to-r from-[hsl(204,75%,96%)] to-[hsl(174,85%,96%)]">
              <span className="text-sm font-semibold text-gray-800">{user.name}</span>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg ${
                user.role === 'staff'
                  ? 'bg-[hsl(204,75%,38%)]/10 text-[hsl(204,75%,38%)]'
                  : 'bg-[hsl(82,55%,48%)]/10 text-[hsl(82,55%,38%)]'
              }`}>
                {user.role === 'staff' ? user.position : 'Patient'}
              </span>
            </div>
            {user.role === 'staff' && (
              <>
                {user.position === 'doctor' && (
                  <Link href="/doctor/dashboard" onClick={() => setMenuOpen(false)} className="block">
                    <Button variant="ghost" className="w-full justify-start h-11 rounded-xl text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)]">My Patients</Button>
                  </Link>
                )}
                {user.position === 'nurse' && (
                  <>
                    <Link href="/nurse/dashboard" onClick={() => setMenuOpen(false)} className="block">
                      <Button variant="ghost" className="w-full justify-start h-11 rounded-xl text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)]">Input Data</Button>
                    </Link>
                    <Link href="/queue" onClick={() => setMenuOpen(false)} className="block">
                      <Button variant="ghost" className="w-full justify-start h-11 rounded-xl text-gray-700 hover:bg-[hsl(174,85%,95%)] hover:text-[hsl(174,85%,30%)]">Queue</Button>
                    </Link>
                  </>
                )}
                {user.position === 'admin' && (
                  <Link href="/admin/dashboard" onClick={() => setMenuOpen(false)} className="block">
                    <Button variant="ghost" className="w-full justify-start h-11 rounded-xl text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)]">Analytics</Button>
                  </Link>
                )}
              </>
            )}
            {user.role === 'patient' && (
              <Link href="/patient/dashboard" onClick={() => setMenuOpen(false)} className="block">
                <Button variant="ghost" className="w-full justify-start h-11 rounded-xl text-gray-700 hover:bg-[hsl(204,75%,96%)] hover:text-[hsl(204,75%,38%)]">My Results</Button>
              </Link>
            )}
            <div className="pt-1.5 border-t border-[hsl(204,75%,38%)]/10">
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="w-full justify-start h-11 rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50/80"
              >
                <LogOut className="w-4 h-4 mr-2" /> Logout
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
