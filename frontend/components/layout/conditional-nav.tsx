'use client';

import { usePathname } from 'next/navigation';
import { Header } from './header';
import { BottomNav } from './bottom-nav';

const PUBLIC_ROUTES = ['/', '/login'];

export function ConditionalNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  return (
    <>
      {!isPublicRoute && <Header />}
      {children}
      {!isPublicRoute && <BottomNav />}
    </>
  );
}
