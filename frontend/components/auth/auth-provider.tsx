'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { AuthContextType, AuthUser } from '@/lib/auth-context';
import { OTP_STORE } from '@/lib/auth-context';
import { getStaffByEmail, getAllPatients } from '@/lib/storage/local-storage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('authUser');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored auth user:', error);
        localStorage.removeItem('authUser');
      }
    }
    setIsLoading(false);
  }, []);

  const loginStaff = async (email: string, password: string) => {
    // Network request delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const staff = getStaffByEmail(email);

    if (!staff || staff.password !== password) {
      throw new Error('Invalid email or password');
    }

    const staffUser = {
      role: 'staff' as const,
      id: staff.id,
      email: staff.email,
      name: staff.name,
      hospitalId: staff.hospitalId,
      position: staff.position,
    };

    setUser(staffUser);
    localStorage.setItem('authUser', JSON.stringify(staffUser));
  };

  const requestOTP = async (identifier: string, phone: string) => {
    // Network request delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const patients = getAllPatients();
    const patient = patients.find((p) => p.abhaId === identifier || p.phone === identifier);

    if (!patient) {
      throw new Error('Patient not found with this ABHA ID or phone number');
    }

    // If phone is provided, verify it matches the patient's phone
    if (phone && phone !== patient.phone) {
      throw new Error('Phone number does not match the patient record');
    }

    // Use the patient's phone for OTP
    const finalPhone = patient.phone;

    // Generate OTP
    const otp = Math.random().toString().slice(2, 8);
    OTP_STORE[`${identifier}:${finalPhone}`] = otp;

    // In production, OTP would be sent via SMS gateway
    return otp;
  };

  const loginPatient = async (identifier: string, phone: string, otp: string) => {
    // Network request delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const patients = getAllPatients();
    const patient = patients.find((p) => p.abhaId === identifier || p.phone === identifier);

    if (!patient) {
      throw new Error('Patient not found');
    }

    // Use the patient's phone for OTP verification
    const finalPhone = patient.phone;
    const storedOTP = OTP_STORE[`${identifier}:${finalPhone}`];

    if (!storedOTP || storedOTP !== otp) {
      throw new Error('Invalid OTP');
    }

    const patientUser = {
      role: 'patient' as const,
      abhaId: patient.abhaId,
      phone: patient.phone || '',
      name: patient.name,
    };

    setUser(patientUser);
    localStorage.setItem('authUser', JSON.stringify(patientUser));

    // Clean up OTP
    delete OTP_STORE[`${identifier}:${finalPhone}`];
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginStaff,
        loginPatient,
        requestOTP,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
