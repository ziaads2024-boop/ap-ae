'use client';

import { useState } from 'react';
import { AppointmentRequest } from '@/components/booking/AppointmentRequest';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { ClinicTile, useNow } from './ClinicTile';
import type { ClinicResult } from './clinicTypes';

export type { ClinicResult } from './clinicTypes';

/**
 * Clinic tiles with a request-an-appointment dialog. Same tile as /find-clinics/,
 * so clinic cards look the same across the site.
 */
export function ClinicResults({
  clinics,
  defaultReason = '',
  priceLabel,
  columns = 3,
  showRank = false,
  activeId,
  onActivate,
  className,
}: {
  clinics: ClinicResult[];
  defaultReason?: string;
  priceLabel?: string;
  /** Maximum tiles per row on wide screens (default 3) */
  columns?: 2 | 3;
  /** Show the 1, 2, 3 index on each tile (matches pins on a results map) */
  showRank?: boolean;
  /** Highlight a tile, e.g. when its map pin is hovered */
  activeId?: string | null;
  onActivate?: (id: string | null) => void;
  className?: string;
}) {
  const [requestFor, setRequestFor] = useState<ClinicResult | null>(null);
  const now = useNow();

  return (
    <>
      <ul className={cn('grid gap-4 sm:grid-cols-2', columns === 3 && 'xl:grid-cols-3', className)}>
        {clinics.map((c, i) => (
          <li key={c.id}>
            <ClinicTile
              clinic={c}
              rank={showRank ? i + 1 : undefined}
              active={activeId === c.id}
              onActivate={onActivate}
              onRequest={setRequestFor}
              priceLabel={priceLabel}
              now={now}
            />
          </li>
        ))}
      </ul>

      <Dialog open={!!requestFor} onOpenChange={(open) => !open && setRequestFor(null)}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto rounded-3xl">
          <DialogTitle className="sr-only">Request an appointment</DialogTitle>
          {requestFor && (
            <AppointmentRequest clinicId={requestFor.id} clinicName={requestFor.name} clinicPhone={requestFor.phone} clinicClaimed={!!requestFor.claimed} defaultReason={defaultReason} />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
