'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from './auth-provider';
import { getStaffByEmail } from '@/lib/storage/local-storage';
import { Mail, Lock } from 'lucide-react';

export function StaffLogin() {
  const router = useRouter();
  const { loginStaff } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await loginStaff(email, password);

      // Find staff member to determine redirect
      const staff = getStaffByEmail(email);
      if (staff?.position === 'admin') {
        router.push('/admin/dashboard');
      } else if (staff?.position === 'doctor') {
        router.push('/doctor/dashboard');
      } else {
        router.push('/queue');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border border-border rounded-xl shadow-sm bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-heading">
          Apollo Staff Login
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl animate-scale-in">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative input-glow rounded-xl">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dr.sharma@apollo.com"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative input-glow rounded-xl">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)] text-white font-semibold rounded-xl shadow-md shadow-[hsl(204,75%,38%)]/20 transition-all btn-press"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>

        </form>
      </CardContent>
    </Card>
  );
}
