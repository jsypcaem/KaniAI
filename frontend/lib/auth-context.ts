export type UserRole = 'staff' | 'patient' | null;

export interface StaffUser {
  role: 'staff';
  id: string;
  email: string;
  name: string;
  hospitalId: string;
  position: 'doctor' | 'nurse' | 'admin';
}

export interface PatientUser {
  role: 'patient';
  abhaId: string;
  phone: string;
  name: string;
}

export type AuthUser = StaffUser | PatientUser | null;

export interface AuthContextType {
  user: AuthUser;
  isLoading: boolean;
  loginStaff: (email: string, password: string) => Promise<void>;
  loginPatient: (identifier: string, phone: string, otp: string) => Promise<void>;
  requestOTP: (identifier: string, phone: string) => Promise<void>;
  logout: () => void;
}

// OTP storage (server-side in production, in-memory for client)
export const OTP_STORE: Record<string, string> = {};
