'use client';

import { CheckCircle, CircleOff, RefreshCw } from 'lucide-react';

interface HospitalStatusProps {
  name: string;
  status: 'contributing' | 'offline' | 'pending';
  patientsContributed: number;
  lastUpdate: Date;
}

export function HospitalStatus({
  name,
  status,
  patientsContributed,
  lastUpdate,
}: HospitalStatusProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'contributing':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-[hsl(82,55%,93%)] text-[hsl(82,55%,30%)] text-xs font-bold rounded-full">
            <CheckCircle className="w-3 h-3" /> Contributing
          </span>
        );
      case 'offline':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full">
            <CircleOff className="w-3 h-3" /> Offline
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full">
            <RefreshCw className="w-3 h-3" /> Pending
          </span>
        );
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'contributing':
        return 'border-[hsl(82,55%,80%)] bg-[hsl(82,55%,96%)]';
      case 'offline':
        return 'border-gray-200 bg-gray-50';
      case 'pending':
        return 'border-yellow-200 bg-yellow-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  const formatLastUpdate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return 'Offline';
  };

  return (
    <div className={`p-3 rounded-xl border flex items-center justify-between ${getStatusColor(status)}`}>
      <div className="flex-1">
        <p className="font-semibold text-sm text-gray-900">{name}</p>
        <p className="text-xs text-gray-500 mt-1">
          {patientsContributed} patients • Updated {formatLastUpdate(lastUpdate)}
        </p>
      </div>
      <div className="flex-shrink-0">
        {getStatusBadge(status)}
      </div>
    </div>
  );
}
