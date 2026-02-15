'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getAllPatients,
  getAllTriageResults,
  getAllQueueItems,
  getAllStaff,
  getAllStaffAssignments,
  getAllHospitals,
  getFLStatus,
} from '@/lib/storage/local-storage';
import type {
  Patient,
  QueueItem,
  StaffMember,
  StaffAssignment,
  Hospital,
  FederatedLearningStatus,
  StoredTriageResult,
} from '@/lib/types';

function useStore<T>(key: string, loader: () => T[]) {
  const [data, setData] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(() => {
    setData(loader());
  }, [loader]);

  useEffect(() => {
    setData(loader());
    setIsLoading(false);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === key) {
        setData(loader());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, loader]);

  return { data, isLoading, refresh };
}

export function usePatients() {
  return useStore<Patient>('kaniai_patients', getAllPatients);
}

export function useTriageResults() {
  return useStore<StoredTriageResult>('kaniai_triage_results', getAllTriageResults);
}

export function useQueue() {
  return useStore<QueueItem>('kaniai_queue_items', getAllQueueItems);
}

export function useStaff() {
  return useStore<StaffMember>('kaniai_staff', getAllStaff);
}

export function useStaffAssignments() {
  return useStore<StaffAssignment>('kaniai_staff_assignments', getAllStaffAssignments);
}

export function useHospitals() {
  return useStore<Hospital>('kaniai_hospitals', getAllHospitals);
}

export function useFLStatus() {
  const [data, setData] = useState<FederatedLearningStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(() => {
    setData(getFLStatus());
  }, []);

  useEffect(() => {
    setData(getFLStatus());
    setIsLoading(false);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'kaniai_fl_status') {
        setData(getFLStatus());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return { data, isLoading, refresh };
}
