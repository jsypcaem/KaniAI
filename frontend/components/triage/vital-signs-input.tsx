'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { VITAL_RANGES } from '@/lib/constants';
import { Droplets, Thermometer, Heart, Wind, Activity, AlertTriangle, QrCode } from 'lucide-react';
import { QRScannerModal } from './qr-scanner-modal';

interface VitalSignsData {
  systolic: string;
  diastolic: string;
  temperature: string;
  heartRate: string;
  respiratoryRate: string;
  oxygenSaturation: string;
}

interface VitalSignsInputProps {
  data: VitalSignsData;
  onChange: (data: VitalSignsData) => void;
}

function isAbnormal(field: keyof VitalSignsData, value: string): boolean {
  if (!value) return false;
  const num = parseFloat(value);
  const range = VITAL_RANGES[field];
  return num < range.min || num > range.max;
}

const VITAL_ICONS: Record<string, React.ReactNode> = {
  systolic: <Droplets className="w-5 h-5 text-primary" />,
  diastolic: <Droplets className="w-5 h-5 text-primary" />,
  temperature: <Thermometer className="w-5 h-5 text-accent" />,
  heartRate: <Heart className="w-5 h-5 text-red-500" />,
  respiratoryRate: <Wind className="w-5 h-5 text-primary" />,
  oxygenSaturation: <Activity className="w-5 h-5 text-accent" />,
};

export function VitalSignsInput({ data, onChange }: VitalSignsInputProps) {
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleChange = (field: keyof VitalSignsData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleQRScan = (vitals: VitalSignsData) => {
    onChange(vitals);
    setShowQRScanner(false);
  };

  const vitalFields = [
    { key: 'systolic' as const, label: 'Systolic BP', suffix: 'mmHg' },
    { key: 'diastolic' as const, label: 'Diastolic BP', suffix: 'mmHg' },
    { key: 'temperature' as const, label: 'Temperature', suffix: '°C' },
    { key: 'heartRate' as const, label: 'Heart Rate', suffix: 'bpm' },
    { key: 'respiratoryRate' as const, label: 'Respiratory Rate', suffix: 'breaths/min' },
    { key: 'oxygenSaturation' as const, label: 'Oxygen Saturation', suffix: '%' },
  ];

  return (
    <div className="space-y-4">
      <Button
        type="button"
        onClick={() => setShowQRScanner(true)}
        className="w-full h-11 bg-gradient-to-r from-[hsl(82,55%,38%)] to-[hsl(82,55%,48%)] hover:from-[hsl(82,55%,33%)] hover:to-[hsl(82,55%,43%)] text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
      >
        <QrCode className="w-5 h-5" />
        Add Through Sync
      </Button>

      <QRScannerModal
        isOpen={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScan={handleQRScan}
      />

      {vitalFields.map((field, idx) => {
        const abnormal = isAbnormal(field.key, data[field.key]);
        return (
          <div
            key={field.key}
            className={`
              p-4 rounded-2xl border-2 transition-all
              ${abnormal
                ? 'border-red-300 bg-red-50 shadow-md shadow-red-500/10'
                : 'border-gray-200 bg-white hover:border-primary/30 hover:shadow-sm'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold flex items-center gap-2">
                {VITAL_ICONS[field.key]}
                {field.label}
              </Label>
              {abnormal && (
                <span className="text-xs font-semibold text-red-600 flex items-center gap-1 animate-scale-in">
                  <AlertTriangle className="w-3 h-3" />
                  ABNORMAL
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 input-glow rounded-xl">
                <Input
                  type="number"
                  placeholder="0"
                  value={data[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  step={field.key === 'temperature' ? '0.1' : '1'}
                />
              </div>
              <span className="text-sm font-medium text-gray-600 w-20 text-right">
                {field.suffix}
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Normal: {VITAL_RANGES[field.key].min} - {VITAL_RANGES[field.key].max}
            </div>
          </div>
        );
      })}

      {/* Red Flag Alert */}
      {Object.keys(data).some((k) => isAbnormal(k as keyof VitalSignsData, data[k as keyof VitalSignsData])) && (
        <Card className="border-2 border-red-300 bg-red-50 animate-scale-in">
          <CardContent className="p-4">
            <div className="flex gap-2">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-900">Abnormal Vitals Detected</p>
                <p className="text-sm text-red-700 mt-1">
                  Patient has one or more abnormal vital signs. Consider escalating priority.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
