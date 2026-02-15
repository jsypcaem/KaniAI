'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/auth-provider';
import { BiasFairnessDashboard } from '@/components/admin/bias-fairness-dashboard';

export default function FairnessAnalysisPage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'staff' || user.position !== 'admin') {
      router.push('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'staff' || user.position !== 'admin') {
    return null;
  }

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,97%)]">
      <div className="max-w-7xl mx-auto px-4 py-8 pb-24">
        <BiasFairnessDashboard recordsCount={500} />
      </div>
    </main>
  );
}
