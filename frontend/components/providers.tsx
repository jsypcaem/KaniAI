'use client';

import React, { createContext, useContext, useState } from 'react';
import { STRINGS_EN, STRINGS_HI } from '@/lib/constants';

type Language = 'en' | 'hi' | 'ta' | 'te';

interface TriageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  getString: (key: string) => string;
  offlineMode: boolean;
  setOfflineMode: (offline: boolean) => void;
}

const TriageContext = createContext<TriageContextType | undefined>(undefined);

export function TriageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [offlineMode, setOfflineMode] = useState(false);

  const getString = (key: string): string => {
    const strings = language === 'en' ? STRINGS_EN : STRINGS_HI;
    return strings[key as keyof typeof strings] || key;
  };

  return (
    <TriageContext.Provider
      value={{
        language,
        setLanguage,
        getString,
        offlineMode,
        setOfflineMode,
      }}
    >
      {children}
    </TriageContext.Provider>
  );
}

export function useTriageContext() {
  const context = useContext(TriageContext);
  if (!context) {
    throw new Error('useTriageContext must be used within TriageProvider');
  }
  return context;
}
