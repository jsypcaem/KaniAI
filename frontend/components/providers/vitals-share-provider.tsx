'use client';

import React, { createContext, useContext, useState } from 'react';

interface SharedVitals {
  systolic: number;
  diastolic: number;
  temperature: number;
  heartRate: number;
  respiratoryRate: number;
  oxygenSaturation: number;
}

interface VitalsShareContextType {
  sharedVitals: SharedVitals | null;
  setSharedVitals: (vitals: SharedVitals) => void;
  clearSharedVitals: () => void;
}

const VitalsShareContext = createContext<VitalsShareContextType | undefined>(undefined);

export function VitalsShareProvider({ children }: { children: React.ReactNode }) {
  const [sharedVitals, setSharedVitals] = useState<SharedVitals | null>(null);

  const clearSharedVitals = () => {
    setSharedVitals(null);
  };

  return (
    <VitalsShareContext.Provider
      value={{
        sharedVitals,
        setSharedVitals,
        clearSharedVitals,
      }}
    >
      {children}
    </VitalsShareContext.Provider>
  );
}

export function useVitalsShare() {
  const context = useContext(VitalsShareContext);
  if (!context) {
    throw new Error('useVitalsShare must be used within VitalsShareProvider');
  }
  return context;
}
