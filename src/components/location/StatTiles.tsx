import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface StatTile {
  label: string;
  value: string;
  /** Small line under the value, e.g. "of 42 that list hours" */
  note?: string;
  /** Draws a share bar (n of total) in the orange data accent */
  share?: { n: number; of: number };
  icon?: ReactNode;
  /** Featured tile in the periwinkle-to-blush gradient */
  feature?: boolean;
}

/**
 * Dashboard-style KPI tiles. Only pass live figures from props; a tile with
 * no figure should be left out rather than shown with a placeholder.
 */
export function StatTiles({ items, footnote, className }: { items: StatTile[]; footnote?: ReactNode; className?: string }) {
  if (items.length === 0) return null;
  return (
    <div className={className}>
      <dl className={cn('grid gap-3 grid-cols-2', items.length >= 4 ? 'lg:grid-cols-4' : items.length === 3 ? 'lg:grid-cols-3' : '')}>
        {items.map((s) => (
          <div
            key={s.label}
            className={cn(
              'relative flex min-h-[148px] flex-col justify-between overflow-hidden p-4 sm:p-5',
              s.feature ? 'feature-card' : 'block-card-static',
            )}
          >
            <dt className="flex items-center justify-between gap-2 text-[13px] font-medium text-navy-800">
              <span className="flex items-center gap-2">{!s.icon && <span className="dot" aria-hidden="true" />}{s.label}</span>
              {s.icon && <span className={cn('grid size-8 shrink-0 place-items-center rounded-full', s.feature ? 'bg-white/60' : 'bg-mist')} aria-hidden="true">{s.icon}</span>}
            </dt>
            <dd className="mt-4">
              <span className="kpi block text-[clamp(2.25rem,4vw,3.25rem)] tabular-nums text-ink">{s.value}</span>
              {s.note && <span className="mt-1.5 block text-[13px] leading-snug text-navy-700">{s.note}</span>}
              {s.share && s.share.of > 0 && (
                <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-navy-100" aria-hidden="true">
                  <span className="block h-full rounded-full bg-ember" style={{ width: `${Math.min(100, Math.round((s.share.n / s.share.of) * 100))}%` }} />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      {footnote && <p className="mt-3 text-[12px] leading-relaxed text-navy-700">{footnote}</p>}
    </div>
  );
}
