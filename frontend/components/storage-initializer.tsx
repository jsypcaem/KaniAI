'use client';

import { useEffect } from 'react';
import { seedIfNeeded } from '@/lib/storage/seed-data';

export function StorageInitializer() {
  useEffect(() => {
    seedIfNeeded();
  }, []);

  return null;
}
