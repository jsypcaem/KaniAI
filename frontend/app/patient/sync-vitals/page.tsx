'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useVitalsShare } from '@/components/providers/vitals-share-provider';
import { useAuth } from '@/components/auth/auth-provider';
import { useTriageResults, usePatients } from '@/lib/hooks/use-store';
import { ArrowLeft, Share2, Activity, Droplets, Thermometer, Heart, Wind } from 'lucide-react';

export default function SyncVitalsPage() {
  const router = useRouter();
  const { setSharedVitals } = useVitalsShare();
  const { user } = useAuth();
  const { data: triageResults } = useTriageResults();
  const { data: patients } = usePatients();
  const [isSharing, setIsSharing] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  // Get vitals from patient's latest triage result, fall back to defaults
  const vitals = useMemo(() => {
    if (user && user.role === 'patient') {
      const patient = patients.find((p) => p.abhaId === user.abhaId);
      if (patient) {
        const latestTriage = triageResults
          .filter((t) => t.patientId === patient.id)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
        if (latestTriage?.vitalSigns) {
          return {
            systolic: latestTriage.vitalSigns.systolic,
            diastolic: latestTriage.vitalSigns.diastolic,
            temperature: latestTriage.vitalSigns.temperature,
            heartRate: latestTriage.vitalSigns.heartRate,
            respiratoryRate: latestTriage.vitalSigns.respiratoryRate,
            oxygenSaturation: latestTriage.vitalSigns.oxygenSaturation,
          };
        }
      }
    }
    return {
      systolic: 120,
      diastolic: 80,
      temperature: 36.8,
      heartRate: 72,
      respiratoryRate: 16,
      oxygenSaturation: 98,
    };
  }, [user, patients, triageResults]);

  // Generate QR code when sharing
  useEffect(() => {
    if (isSharing && !qrCodeUrl) {
      generateQRCode();
    }
  }, [isSharing, qrCodeUrl]);

  const generateQRCode = () => {
    const vitalData = JSON.stringify(vitals);
    const encodedData = encodeURIComponent(vitalData);

    // Use QR code API to generate QR code
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedData}`;
    setQrCodeUrl(qrApiUrl);

    // Also set shared vitals in context
    setSharedVitals(vitals);
  };

  const handleShare = () => {
    setIsSharing(true);
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,97%)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/patient/dashboard">
              <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)]">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
            </Link>
            <h1 className="text-xl font-heading font-bold text-gray-900">Your Vitals</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* Vitals Display */}
        {!isSharing ? (
          <>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-[hsl(204,75%,38%)]" />
                <h2 className="text-lg font-heading font-semibold text-gray-900">Wearable Device Data</h2>
              </div>
              <p className="text-sm text-gray-600">Connected vitals from your wearable device</p>
            </div>

            {/* Vitals Cards Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {/* Systolic BP */}
              <Card className="border border-[hsl(204,75%,38%)]/20 bg-[hsl(204,75%,96%)] rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Droplets className="w-4 h-4 text-[hsl(204,75%,38%)]" />
                    <p className="text-xs font-semibold text-[hsl(204,75%,30%)]">Systolic</p>
                  </div>
                  <p className="text-2xl font-heading font-bold text-[hsl(204,75%,25%)]">{vitals.systolic}</p>
                  <p className="text-xs text-[hsl(204,75%,30%)]">mmHg</p>
                </CardContent>
              </Card>

              {/* Diastolic BP */}
              <Card className="border border-[hsl(174,85%,36%)]/20 bg-[hsl(174,85%,95%)] rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Droplets className="w-4 h-4 text-[hsl(174,85%,36%)]" />
                    <p className="text-xs font-semibold text-[hsl(174,85%,25%)]">Diastolic</p>
                  </div>
                  <p className="text-2xl font-heading font-bold text-[hsl(174,85%,20%)]">{vitals.diastolic}</p>
                  <p className="text-xs text-[hsl(174,85%,25%)]">mmHg</p>
                </CardContent>
              </Card>

              {/* Temperature */}
              <Card className="border border-orange-400/20 bg-orange-50 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    <p className="text-xs font-semibold text-orange-700">Temperature</p>
                  </div>
                  <p className="text-2xl font-heading font-bold text-orange-900">{vitals.temperature}</p>
                  <p className="text-xs text-orange-700">°C</p>
                </CardContent>
              </Card>

              {/* Heart Rate */}
              <Card className="border border-red-400/20 bg-red-50 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <p className="text-xs font-semibold text-red-700">Heart Rate</p>
                  </div>
                  <p className="text-2xl font-heading font-bold text-red-900">{vitals.heartRate}</p>
                  <p className="text-xs text-red-700">bpm</p>
                </CardContent>
              </Card>

              {/* Respiratory Rate */}
              <Card className="border border-green-400/20 bg-green-50 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Wind className="w-4 h-4 text-green-500" />
                    <p className="text-xs font-semibold text-green-700">Respiratory</p>
                  </div>
                  <p className="text-2xl font-heading font-bold text-green-900">{vitals.respiratoryRate}</p>
                  <p className="text-xs text-green-700">breaths/min</p>
                </CardContent>
              </Card>

              {/* O2 Saturation */}
              <Card className="border border-cyan-400/20 bg-cyan-50 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Activity className="w-4 h-4 text-cyan-500" />
                    <p className="text-xs font-semibold text-cyan-700">O₂ Sat.</p>
                  </div>
                  <p className="text-2xl font-heading font-bold text-cyan-900">{vitals.oxygenSaturation}</p>
                  <p className="text-xs text-cyan-700">%</p>
                </CardContent>
              </Card>
            </div>

            {/* Share Button */}
            <Button
              onClick={handleShare}
              className="w-full h-11 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(174,85%,30%)] text-white font-semibold rounded-xl shadow-md shadow-[hsl(204,75%,38%)]/20 transition-all btn-press flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share as QR Code
            </Button>
          </>
        ) : (
          // QR Code Sharing View
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-lg font-heading font-semibold text-gray-900 mb-2">Share Your Vitals</h2>
              <p className="text-sm text-gray-600">Let the nurse scan this code to add your vitals</p>
            </div>

            {/* QR Code Display */}
            <Card className="border border-border rounded-xl shadow-sm bg-white p-6 flex items-center justify-center">
              <div className="w-80 h-80 bg-white border-4 border-[hsl(204,75%,38%)] rounded-xl flex items-center justify-center overflow-hidden">
                {qrCodeUrl ? (
                  <img
                    src={qrCodeUrl}
                    alt="QR Code with Vital Signs"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <Activity className="w-16 h-16 text-[hsl(204,75%,38%)] mx-auto mb-4 opacity-30" />
                    <p className="text-sm font-semibold text-gray-600">Generating QR Code...</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Info Card */}
            <Card className="border border-[hsl(204,75%,38%)]/20 bg-[hsl(204,75%,96%)] rounded-xl">
              <CardContent className="p-4">
                <p className="text-xs text-[hsl(204,75%,30%)]">
                  <strong>How to share:</strong> Ask the nurse to scan this QR code with their triage app. Your vitals will be automatically added to the form.
                </p>
              </CardContent>
            </Card>

            {/* Back Button */}
            <Button
              onClick={() => setIsSharing(false)}
              variant="outline"
              className="w-full rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)]"
            >
              Back to Vitals
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
