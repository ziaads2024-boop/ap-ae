import Link from 'next/link';
import type { ReactNode } from 'react';
import { CONTENT_REVIEWED, CONTENT_REVIEWED_LABEL } from '@/content';
import { cn } from '@/lib/utils';
import { Crumbs } from '@/components/guide/GuideBlocks';

/**
 * Landing-page hero for location pages: H1, quick answer, actions on the left,
 * a live visual (the Dubai map) on the right, and a row of live stat tiles
 * across the bottom. Copy, byline and breadcrumbs match GuideHero, so the
 * page's text and links are unchanged; only the layout differs.
 */
export function LocationHero({
  crumbs, label, title, answer, actions, visual, stats, visualLabel, wideVisual,
}: {
  crumbs: { name: string; path: string }[];
  label: string;
  title: ReactNode;
  answer: string;
  actions?: ReactNode;
  /** Right-hand visual, usually <DubaiMap /> */
  visual?: ReactNode;
  /** Small caption over the visual, e.g. "Live map · 34 areas" */
  visualLabel?: string;
  /** Stat tiles row, usually <StatTiles /> */
  stats?: ReactNode;
  /** Give the visual the larger column (the city-wide map) */
  wideVisual?: boolean;
}) {
  return (
    <section className="px-3 pt-6 lg:px-6 lg:pt-10">
      <div className="mx-auto max-w-[1320px] px-3 pb-8 lg:px-6 lg:pb-12">
        <div className={cn('grid items-start gap-8', visual && (wideVisual ? 'lg:grid-cols-[0.9fr_1.1fr] lg:gap-10' : 'lg:grid-cols-[1.05fr_0.95fr] lg:gap-12'))}>
          <div className="min-w-0 lg:pt-4">
            <Crumbs items={crumbs} />
            <span className="chip-label">{label}</span>
            <h1 className="mt-5 text-[clamp(2.4rem,5.6vw,4.75rem)] font-light leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">{title}</h1>
            {/* The quick answer: a self-contained summary that search and AI answers can quote */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-800 md:text-[1.2rem]">{answer}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-navy-800">
              <span className="dot" aria-hidden="true" />
              <span>
                Written by the AppointPanda editorial team · Last reviewed{' '}
                <time dateTime={CONTENT_REVIEWED}>{CONTENT_REVIEWED_LABEL}</time> ·{' '}
                <Link prefetch={false} href="/editorial-policy/" className="underline underline-offset-2">How we write our guides</Link>
              </span>
            </p>
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {visual && (
            <div className="glass-card relative min-w-0 p-2.5 sm:p-3">
              {visualLabel && (
                <p className="absolute left-5 top-5 z-30 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[12px] font-medium text-navy-800 shadow-card backdrop-blur sm:left-6 sm:top-6">
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-ember opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-2 rounded-full bg-ember" />
                  </span>
                  {visualLabel}
                </p>
              )}
              {visual}
            </div>
          )}
        </div>
        {stats && <div className="mt-8 lg:mt-10">{stats}</div>}
      </div>
    </section>
  );
}
