import { useMemo, useState } from 'react';
import { AppointmentRequest } from '@/components/booking/AppointmentRequest';
import { ClinicTile, useNow } from '@/components/search/ClinicTile';
import { hoursBadges } from '@/components/search/clinicHours';
import type { ClinicResult } from '@/components/search/ClinicResults';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

/** Listed-hours facts for a clinic, keyed by slug (from the area's late/weekend list). */
export interface ClinicHours {
  latestClose: string;
  friday: boolean;
  saturday: boolean;
}

type Mode = 'reviewed' | 'rated' | 'friday' | 'late' | 'az';

/**
 * Clinics as a spotlight card plus a grid of the site-wide ClinicTile, with
 * client-side sort and filter chips over server-rendered markup (every tile and
 * link is in the HTML). Requests open the same AppointmentRequest dialog as
 * ClinicResults.
 */
export function ClinicShowcase({
  clinics, areaName, hours = {}, priceLabel, defaultReason = '', spotlightLabel,
}: {
  clinics: ClinicResult[];
  areaName: string;
  /** Late/weekend facts from the area data; used when a clinic has no hours on its result */
  hours?: Record<string, ClinicHours>;
  priceLabel?: string;
  defaultReason?: string;
  /** Eyebrow on the spotlight card; defaults to "Most-reviewed clinic in <area>" */
  spotlightLabel?: string;
}) {
  const [mode, setMode] = useState<Mode>('reviewed');
  const [requestFor, setRequestFor] = useState<ClinicResult | null>(null);
  const now = useNow();

  // Friday / late flags from listed hours (time-independent, so server and browser agree)
  const flags = useMemo(() => {
    const out: Record<string, { friday: boolean; late: boolean }> = {};
    for (const c of clinics) {
      const b = hoursBadges(c.openingHours);
      const h = hours[c.slug];
      out[c.id] = { friday: b.friday || !!h?.friday, late: b.late || !!h };
    }
    return out;
  }, [clinics, hours]);
  const fridayCount = clinics.filter((c) => flags[c.id].friday).length;
  const lateCount = clinics.filter((c) => flags[c.id].late).length;
  const rated = clinics.filter((c) => c.rating && c.reviewCount).length;

  const shown = useMemo(() => {
    const list = [...clinics];
    if (mode === 'rated') return list.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviewCount || 0) - (a.reviewCount || 0));
    if (mode === 'friday') return list.filter((c) => flags[c.id].friday);
    if (mode === 'late') return list.filter((c) => flags[c.id].late);
    if (mode === 'az') return list.sort((a, b) => a.name.localeCompare(b.name, 'en'));
    return list;
  }, [clinics, mode, flags]);

  const spotlight = mode === 'reviewed' && clinics.length >= 3 ? clinics[0] : null;
  const grid = spotlight ? shown.slice(1) : shown;

  const chips: { id: Mode; text: string; show: boolean }[] = [
    { id: 'reviewed', text: 'Most reviewed', show: true },
    { id: 'rated', text: 'Highest rated', show: rated >= 2 },
    { id: 'friday', text: `Open Friday (${fridayCount})`, show: fridayCount > 0 && fridayCount < clinics.length },
    { id: 'late', text: `Open late (${lateCount})`, show: lateCount > 0 && lateCount < clinics.length },
    { id: 'az', text: 'A–Z', show: clinics.length > 2 },
  ];
  const note = mode === 'friday' ? ' that list Friday hours' : mode === 'late' ? ' with listed hours to 9 pm or later' : '';

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sort and filter clinics">
          {chips.filter((c) => c.show).map((c) => (
            <button key={c.id} type="button" className="chip !bg-white aria-pressed:!bg-ink" aria-pressed={mode === c.id} onClick={() => setMode(c.id)}>
              {c.text}
            </button>
          ))}
        </div>
        <p className="text-[13px] text-navy-700" aria-live="polite">Showing {shown.length} of {clinics.length}{note}</p>
      </div>

      {spotlight && (
        <div className="mb-3">
          <ClinicTile
            clinic={spotlight}
            spotlight={spotlightLabel || `Most-reviewed clinic in ${areaName}`}
            onRequest={setRequestFor}
            priceLabel={priceLabel}
            now={now}
          />
        </div>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {grid.map((c) => (
          <li key={c.id}>
            <ClinicTile clinic={c} onRequest={setRequestFor} priceLabel={priceLabel} now={now} />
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
    </div>
  );
}
