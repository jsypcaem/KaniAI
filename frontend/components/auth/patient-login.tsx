'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from './auth-provider';
import { getPatientByAbhaId } from '@/lib/storage/local-storage';
import { IdCard, Phone, KeyRound } from 'lucide-react';

type LoginStep = 'identifier' | 'otp';

export function PatientLogin() {
  const router = useRouter();
  const { loginPatient, requestOTP } = useAuth();
  const [step, setStep] = useState<LoginStep>('identifier');
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [phone, setPhone] = useState('');

  // Auto-fill OTP after simulated SMS delivery delay
  useEffect(() => {
    if (generatedOTP && step === 'otp') {
      const timer = setTimeout(() => {
        setOtp(generatedOTP);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [generatedOTP, step]);

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!identifier.trim()) {
      setError('Please enter ABHA ID or phone number');
      return;
    }

    // Validate format: either ABHA ID (ABHA-XXX) or 10-digit phone
    const isPhoneNumber = /^\d{10}$/.test(identifier);
    const isABHAId = /^ABHA-\d+$/.test(identifier);

    if (!isPhoneNumber && !isABHAId) {
      setError('Please enter valid ABHA ID (e.g., ABHA-001) or 10-digit phone number');
      return;
    }

    let finalPhone = phone;
    if (isPhoneNumber) {
      finalPhone = identifier;
    }
    // If ABHA ID, phone can be empty - backend will use the patient's stored phone

    setIsLoading(true);

    try {
      const otp = await requestOTP(identifier, finalPhone);

      // Determine the phone number to display
      let displayPhone = finalPhone;
      if (!displayPhone) {
        // If no phone provided, look up the patient's phone by ABHA ID
        const patient = getPatientByAbhaId(identifier);
        if (patient) {
          displayPhone = patient.phone;
        }
      }

      setPhone(displayPhone);
      setGeneratedOTP(otp);
      setStep('otp');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to request OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await loginPatient(identifier, phone, otp);
      router.push('/patient/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OTP verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border border-border rounded-xl shadow-sm bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-heading">
          Patient Login
        </CardTitle>
      </CardHeader>
      <CardContent>
        {step === 'identifier' ? (
          <form onSubmit={handleRequestOTP} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl animate-scale-in">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ABHA ID or Registered Phone Number
              </label>
              <div className="relative input-glow-teal rounded-xl">
                <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => {
                    const val = e.target.value;
                    setIdentifier(val);
                    // If it's a phone number, also set it as phone
                    if (/^\d{10}$/.test(val)) {
                      setPhone(val);
                    }
                  }}
                  placeholder="ABHA-001 or 9876543210"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(174,85%,36%)]/30 focus:border-[hsl(174,85%,36%)] outline-none transition-all"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Enter ABHA ID (e.g., ABHA-001) or 10-digit phone number
              </p>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-gradient-to-r from-[hsl(174,85%,32%)] to-[hsl(82,55%,48%)] hover:from-[hsl(174,85%,28%)] hover:to-[hsl(82,55%,43%)] text-white font-semibold rounded-xl shadow-md shadow-[hsl(174,85%,36%)]/20 transition-all btn-press"
            >
              {isLoading ? 'Sending OTP...' : 'Send OTP'}
            </Button>

          </form>
        ) : (
          <div className="animate-fade-in-up">
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl animate-scale-in">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <div className="text-sm text-[hsl(174,85%,25%)]">
                OTP sent to <strong>****{phone.slice(-4)}</strong>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enter OTP
                </label>
                <div className="relative input-glow-teal rounded-xl">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="000000"
                    maxLength={6}
                    className="w-full pl-10 pr-4 py-2.5 text-center text-2xl letter-spacing-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(174,85%,36%)]/30 focus:border-[hsl(174,85%,36%)] outline-none font-mono transition-all"
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Enter the 6-digit OTP sent to your phone
                </p>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-[hsl(174,85%,32%)] to-[hsl(82,55%,48%)] hover:from-[hsl(174,85%,28%)] hover:to-[hsl(82,55%,43%)] text-white font-semibold rounded-xl shadow-md shadow-[hsl(174,85%,36%)]/20 transition-all btn-press"
              >
                {isLoading ? 'Verifying...' : 'Verify & Login'}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setStep('identifier');
                  setOtp('');
                  setError('');
                }}
                className="w-full rounded-xl btn-press"
              >
                Back
              </Button>

            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
