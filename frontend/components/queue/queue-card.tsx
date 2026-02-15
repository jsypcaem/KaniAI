'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ESIBadge } from './esi-badge';
import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Patient, QueueItem } from '@/lib/types';

interface QueueCardProps {
  queueItem: QueueItem;
  patient: Patient;
  onCall?: (id: string) => void;
  onMarkSeen?: (id: string) => void;
}

const ESI_LEFT_BORDER: Record<number, string> = {
  1: 'border-l-4 border-l-red-500',
  2: 'border-l-4 border-l-orange-500',
  3: 'border-l-4 border-l-yellow-500',
  4: 'border-l-4 border-l-green-500',
  5: 'border-l-4 border-l-blue-500',
};

export function QueueCard({ queueItem, patient, onCall, onMarkSeen }: QueueCardProps) {
  const [swiped, setSwiped] = useState<'left' | 'right' | null>(null);

  const handleSwipeLeft = () => setSwiped('left');
  const handleSwipeRight = () => setSwiped('right');

  return (
    <div className={`card-lift relative mb-3 overflow-hidden rounded-xl border border-border bg-gradient-to-br from-white to-[hsl(204,75%,98%)] shadow-sm hover:shadow-md transition-shadow ${ESI_LEFT_BORDER[queueItem.esiLevel] || ''}`}>
      {/* Swipe Actions Background */}
      {swiped === 'right' && (
        <div className="absolute inset-0 flex items-center justify-end bg-red-100 pr-4">
          <span className="text-red-700 font-semibold">Call</span>
        </div>
      )}
      {swiped === 'left' && (
        <div className="absolute inset-0 flex items-center justify-start bg-green-100 pl-4">
          <span className="text-green-700 font-semibold">Mark Seen</span>
        </div>
      )}

      {/* Main Card Content */}
      <div
        className={`
          relative bg-white p-4 transition-transform duration-200 cursor-pointer
          ${swiped === 'left' ? 'translate-x-16' : ''}
          ${swiped === 'right' ? '-translate-x-16' : ''}
        `}
        onTouchStart={(e) => {
          const startX = e.touches[0].clientX;
          const touchEnd = (e: TouchEvent) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            if (diff > 50) handleSwipeLeft();
            if (diff < -50) handleSwipeRight();
          };
          document.addEventListener('touchend', touchEnd, { once: true });
        }}
      >
        <div className="flex items-center justify-between">
          {/* Patient Info */}
          <div className="flex-1">
            <Link href={`/patient/${queueItem.triageResultId}`}>
              <div className="text-lg font-semibold text-gray-900 hover:text-[hsl(204,75%,38%)] mb-1">
                {patient.name}
              </div>
            </Link>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>ABHA: {patient.abhaId}</span>
              <span>•</span>
              <span>Age: {patient.age}</span>
            </div>
            <div className="mt-2 text-xs text-gray-500">
              <Clock className="inline h-3 w-3 mr-1" />Wait time: {queueItem.estimatedWaitTime} min
            </div>
          </div>

          {/* ESI Badge */}
          <div className="ml-4">
            <ESIBadge
              level={queueItem.esiLevel}
              size="lg"
              animated={queueItem.esiLevel === 1}
            />
          </div>
        </div>

        {/* Position Badge */}
        {queueItem.status === 'waiting' && (
          <div className="mt-3 inline-block bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)] text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-sm">
            Position #{queueItem.position}
          </div>
        )}
      </div>

      {/* Swipe Action Buttons */}
      {swiped && (
        <div className="absolute inset-0 flex items-center justify-between px-4">
          {swiped === 'left' && (
            <Button
              size="sm"
              className="bg-green-600 hover:bg-[hsl(82,55%,38%)] rounded-xl"
              onClick={() => {
                onMarkSeen?.(queueItem.id);
                setSwiped(null);
              }}
            >
              Confirm
            </Button>
          )}
          {swiped === 'right' && (
            <Button
              size="sm"
              className="ml-auto bg-red-600 hover:bg-red-600 rounded-xl"
              onClick={() => {
                onCall?.(queueItem.id);
                setSwiped(null);
              }}
            >
              Confirm
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setSwiped(null)}
            className="ml-2 rounded-xl"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
