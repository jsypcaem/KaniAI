'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Bell, Phone, Printer } from 'lucide-react';
import { ESI_EMERGENCY_ACTIONS } from '@/lib/constants';

interface EmergencyActionBarProps {
  level: 1 | 2;
  patientPhone?: string;
}

export function EmergencyActionBar({ level, patientPhone }: EmergencyActionBarProps) {
  const [nurseCalled, setNurseCalled] = useState(false);
  const config = ESI_EMERGENCY_ACTIONS[level];

  const handleAlertNurse = () => {
    setNurseCalled(true);
    // In a real app, this would trigger a notification to staff
    console.log('Nurse alerted for ESI', level);
  };

  const handleCallFamily = () => {
    if (patientPhone) {
      window.location.href = `tel:${patientPhone}`;
    } else {
      alert('Phone number not available. Please ask the nurse to call your family member.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4 mb-6">
      {/* Status Banner */}
      <div className={`${config.bannerBg} ${config.borderColor} border-2 p-4 rounded-xl animate-urgency-pulse`}>
        <p className="text-white font-semibold text-lg">{config.bannerText}</p>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Alert Nurse Button */}
        <Button
          onClick={handleAlertNurse}
          disabled={nurseCalled}
          className={`h-16 text-lg font-bold transition-all btn-press shadow-md ${
            nurseCalled
              ? level === 1
                ? 'bg-red-700 hover:bg-red-700'
                : 'bg-orange-700 hover:bg-orange-700'
              : level === 1
              ? 'bg-red-600 hover:bg-red-700 shadow-red-600/25'
              : 'bg-orange-600 hover:bg-orange-700 shadow-orange-600/25'
          } text-white`}
        >
          <Bell className="mr-2 h-5 w-5" />
          {nurseCalled ? 'Nurse Alerted' : config.alertNurseText}
        </Button>

        {/* Call Family Button */}
        <Button
          onClick={handleCallFamily}
          className={`h-14 text-base font-bold btn-press ${
            level === 1
              ? 'bg-red-50 text-red-700 hover:bg-red-100 border-2 border-red-200'
              : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border-2 border-orange-200'
          }`}
        >
          <Phone className="mr-2 h-4 w-4" />
          {config.familyCallText}
        </Button>

        {/* Print Button */}
        <Button
          onClick={handlePrint}
          className={`h-14 text-base font-bold btn-press ${
            level === 1
              ? 'bg-red-50 text-red-700 hover:bg-red-100 border-2 border-red-200'
              : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border-2 border-orange-200'
          }`}
        >
          <Printer className="mr-2 h-4 w-4" />
          {config.printText}
        </Button>
      </div>
    </div>
  );
}
