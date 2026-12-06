import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CalendarCheck2, Clock3, MapPin, Moon, Navigation, Phone, ShieldCheck, Star } from 'lucide-react';
import { formatAed } from '@/content';
import { cn } from '@/lib/utils';
import { liveImage } from '@/lib/liveImage';
import { uaePhone } from '@/lib/clinicQuality';
import { DUBAI_BOUNDS, LAND, PALM_CRESCENT, PALM_TRUNK, CREEK, pathFor, projector } from '@/lib/dubaiProjection';
import { hoursBadges } from './clinicHours';
import type { ClinicResult } from './clinicTypes';

// One clinic, shown as a dashboard tile: media panel (photo, or a drawn
// "location fingerprint" placeholder), Google rating pill, area and hours
// badges, and the Request / Call / View actions. Used by /find-clinics/ and
// by ClinicResults on the area pages so clinic cards match site-wide.

/** Current time after mount only, so time-based badges never cause a hydration mismatch. */
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

const THUMB_W = 200;
const THUMB_H = 180;
const thumbProject = projector(THUMB_W, THUMB_H);
const THUMB_LAND = pathFor(LAND, thumbProject, true);
const THUMB_PALM = pathFor(PALM_TRUNK, thumbProject) + ' ' + pathFor(PALM_CRESCENT, thumbProject);
const THUMB_CREEK = pathFor(CREEK, thumbProject);

const TONES = [
  'from-[#E4EAF2] to-[#F4F6F9]',
  'from-[#E7EBF8] to-[#F4F6F9]',
  'from-[#F4E9EE] to-[#F6F7F9]',
  'from-[#F1F0EE] to-[#F6F7F9]',
];
const hash = (s: string) => Array.from(s).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export const initialsOf = (name: string) =>
  name.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w && !/^(the|and|of|dr|dental|clinic|centre|center|llc|fz)$/i.test(w)).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('') || name.charAt(0).toUpperCase();

export const inDubaiFrame = (lat?: number | null, lng?: number | null) =>
  lat != null && lng != null && lat <= DUBAI_BOUNDS.north && lat >= DUBAI_BOUNDS.south && lng >= DUBAI_BOUNDS.west && lng <= DUBAI_BOUNDS.east;

/** Placeholder when there is no photo: initials plus a small map of where the clinic is. */
export function ClinicThumb({ clinic, className }: { clinic: Pick<ClinicResult, 'name' | 'place' | 'latitude' | 'longitude'>; className?: string }) {
  const tone = TONES[hash(clinic.place || clinic.name) % TONES.length];
  const located = inDubaiFrame(clinic.latitude, clinic.longitude);
  const [x, y] = located ? thumbProject([clinic.latitude!, clinic.longitude!]) : [0, 0];
  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-gradient-to-br', tone, className)} aria-hidden="true">
      {located && <svg viewBox={`0 0 ${THUMB_W} ${THUMB_H}`} className="absolute right-[4%] top-1/2 aspect-[10/9] h-[86%] w-auto max-w-[62%] -translate-y-1/2 overflow-hidden rounded-2xl ring-1 ring-white/70" preserveAspectRatio="xMaxYMid meet">
        <rect x="0" y="0" width={THUMB_W} height={THUMB_H} fill="rgba(113,131,211,0.12)" />
        <path d={THUMB_LAND} fill="rgba(255,255,255,0.85)" stroke="rgba(17,19,24,0.08)" strokeWidth="0.8" />
        <path d={THUMB_PALM} fill="none" stroke="rgba(17,19,24,0.12)" strokeWidth="1.6" strokeLinecap="round" />
        <path d={THUMB_CREEK} fill="none" stroke="rgba(113,131,211,0.45)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx={x} cy={y} r="9" fill="rgba(240,135,95,0.22)" />
        <circle cx={x} cy={y} r="4" fill="#F0875F" stroke="#fff" strokeWidth="1.5" />
      </svg>}
      {!located && (
        // No coordinates: a soft monogram watermark instead of an empty map
        <span className="absolute -right-4 -top-6 select-none text-[140px] font-extralight leading-none tracking-[-0.08em] text-white/70">{initialsOf(clinic.name)}</span>
      )}
      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[48px] font-extralight leading-none tracking-[-0.06em] text-navy-700/80">{initialsOf(clinic.name)}</span>
    </div>
  );
}

function Media({ clinic, className }: { clinic: ClinicResult; className?: string }) {
  const img = liveImage(clinic.imageUrl);
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn('relative overflow-hidden bg-paper', className)}>
      {img && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <ClinicThumb clinic={clinic} className="absolute inset-0" />
      )}
    </div>
  );
}

export function RatingPill({ rating, reviewCount, className }: { rating: number | null; reviewCount: number | null; className?: string }) {
  if (!rating || !reviewCount) return null;
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-ink shadow-card ring-1 ring-black/5 backdrop-blur', className)}>
      <Star className="h-3.5 w-3.5 fill-ember text-ember" aria-hidden="true" />
      <strong className="font-semibold">{Number(rating).toFixed(1)}</strong>
      <span className="text-navy-700">· {reviewCount.toLocaleString('en-US')} Google reviews</span>
    </span>
  );
}

function HoursRow({ hours, now }: { hours: ReturnType<typeof hoursBadges>; now: Date | null }) {
  if (hours.openNow === null) return null;
  const pill = 'inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-navy-800';
  return (
    <>
      {now && (hours.allDay ? (
        <span className={pill}><span className="h-1.5 w-1.5 rounded-full bg-[#0F7A4F]" aria-hidden="true" />Open 24 hours</span>
      ) : hours.openNow ? (
        <span className={pill}><span className="h-1.5 w-1.5 rounded-full bg-[#0F7A4F]" aria-hidden="true" />Open now{hours.closesAt ? ` · until ${hours.closesAt}` : ''}</span>
      ) : (
        <span className={pill}><Clock3 className="h-3 w-3" aria-hidden="true" />Closed now</span>
      ))}
      {!hours.allDay && hours.late && <span className={pill}><Moon className="h-3 w-3" aria-hidden="true" />Open after 9 PM</span>}
      {!hours.allDay && hours.friday && <span className={pill}>Open Fridays</span>}
    </>
  );
}

const km = (d: number) => `${d < 1 ? '<1' : d.toFixed(1)} km away`;

export interface ClinicTileProps {
  clinic: ClinicResult;
  /** Position in the results (1-based); shown as a small index that matches the map pin */
  rank?: number;
  /** Spotlight layout: the periwinkle-to-blush feature card, two columns wide */
  spotlight?: string;
  active?: boolean;
  onActivate?: (id: string | null) => void;
  /** Omit to hide the Request button (e.g. outside live emirates) */
  onRequest?: (clinic: ClinicResult) => void;
  priceLabel?: string;
  now: Date | null;
}

export function ClinicTile({ clinic: c, rank, spotlight, active, onActivate, onRequest, priceLabel, now }: ClinicTileProps) {
  const tel = uaePhone(c.phone);
  const hours = hoursBadges(c.openingHours, now || undefined);
  const href = `/clinic/${c.slug}/`;
  const hover = onActivate
    ? { onMouseEnter: () => onActivate(c.id), onMouseLeave: () => onActivate(null), onFocusCapture: () => onActivate(c.id) }
    : {};

  const facts = (
    <>
      <p className="flex flex-wrap items-center gap-1.5">
        {c.place && <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-xs font-medium text-navy-800 ring-1 ring-black/5"><MapPin className="h-3 w-3" aria-hidden="true" />{c.place}</span>}
        {c.distanceKm != null && <span className="inline-flex items-center gap-1 rounded-full bg-[#FDEEE7] px-2.5 py-1 text-xs font-semibold text-ember"><Navigation className="h-3 w-3" aria-hidden="true" />{km(c.distanceKm)}</span>}
        <HoursRow hours={hours} now={now} />
      </p>
      {c.priceFrom ? (
        <p className="mt-3 text-sm text-ink"><strong className="font-semibold">{priceLabel || 'From'} {formatAed(c.priceFrom)}</strong> <span className="text-xs text-navy-700">(clinic-listed)</span></p>
      ) : null}
      {c.insurances.length > 0 && (
        <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          <span className="sr-only">Insurance listed:</span>
          {c.insurances.slice(0, 2).map((n) => <span key={n} className="rounded-full bg-tone-sky px-2 py-0.5 font-medium text-ink">{n}</span>)}
          {c.insurances.length > 2 && <span className="text-navy-700">+{c.insurances.length - 2} more</span>}
        </p>
      )}
    </>
  );

  const actions = (
    <div className="flex items-center gap-2">
      {onRequest && (
        <button type="button" onClick={() => onRequest(c)} className="btn-ink flex-1 !px-4 !py-2 text-sm">
          <CalendarCheck2 className="h-4 w-4" aria-hidden="true" /> Request
          <span className="sr-only"> an appointment at {c.name}</span>
        </button>
      )}
      {tel && (
        <a href={`tel:${tel}`} className="icon-btn shrink-0" aria-label={`Call ${c.name}`}>
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      <Link prefetch={false} href={href} className={cn(onRequest ? 'icon-btn shrink-0' : 'btn-ghost flex-1 !py-2 text-sm')} aria-label={onRequest ? `View ${c.name} profile` : undefined}>
        {onRequest ? <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> : <>View profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></>}
      </Link>
    </div>
  );

  if (spotlight) {
    return (
      <article {...hover} data-clinic={c.id} className={cn('feature-card grid h-full gap-5 p-3 shadow-float transition-shadow md:grid-cols-[1.05fr_0.95fr]', active && 'ring-2 ring-ink ring-offset-2 ring-offset-transparent')}>
        <div className="flex flex-col p-3 md:p-4">
          <p className="flex flex-wrap items-center gap-2">
            <span className="chip-label">{spotlight}</span>
            {rank && <span className="text-xs font-medium text-navy-800">No. {rank}</span>}
          </p>
          <h3 className="mt-4 text-[2rem] font-light leading-[1.05] tracking-[-0.04em] text-ink">
            <Link prefetch={false} href={href} className="hover:underline focus-visible:underline">{c.name}</Link>
          </h3>
          {c.rating && c.reviewCount ? (
            <p className="mt-4 flex items-end gap-3">
              <span className="kpi text-[3.5rem] text-ink">{Number(c.rating).toFixed(1)}</span>
              <span className="pb-1.5 text-sm leading-tight text-navy-800">
                <span className="flex gap-0.5" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cn('h-3.5 w-3.5', i < Math.round(Number(c.rating)) ? 'fill-ink text-ink' : 'text-ink/30')} />)}</span>
                {c.reviewCount.toLocaleString('en-US')} Google reviews
              </span>
            </p>
          ) : null}
          <div className="mt-4">{facts}</div>
          <div className="mt-auto pt-6">{actions}</div>
        </div>
        <div className="relative order-first min-h-[160px] overflow-hidden rounded-[22px] border border-white/70 bg-white/40 md:order-none md:min-h-[180px]">
          <Media clinic={c} className="absolute inset-0" />
        </div>
      </article>
    );
  }

  return (
    <article
      {...hover}
      data-clinic={c.id}
      className={cn('block-card group flex h-full flex-col overflow-hidden', active && '!border-ink shadow-float ring-1 ring-ink')}
    >
      <div className="relative">
        <Media clinic={c} className="aspect-[16/9] w-full" />
        {rank != null && (
          <span className={cn('absolute left-3 top-3 grid h-8 min-w-8 place-items-center rounded-full px-2 text-xs font-semibold tabular-nums shadow-card transition-colors', active ? 'bg-ink text-white' : 'bg-white/90 text-ink')} aria-hidden="true">
            {rank}
          </span>
        )}
        <RatingPill rating={c.rating} reviewCount={c.reviewCount} className="absolute bottom-3 left-3" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">
          <Link prefetch={false} href={href} className="hover:underline focus-visible:underline">{c.name}</Link>
        </h3>
        <div className="mt-3">{facts}</div>
        <div className="mt-auto pt-4">{actions}</div>
      </div>
    </article>
  );
}

/** Tile-shaped loading placeholder. */
export function ClinicTileSkeleton() {
  return (
    <div className="block-card-static overflow-hidden" aria-hidden="true">
      <div className="aspect-[16/9] animate-pulse bg-gradient-to-br from-[#E4EAF2] to-[#F4F6F9]" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded-full bg-mist" />
        <div className="flex gap-2"><div className="h-6 w-24 animate-pulse rounded-full bg-mist" /><div className="h-6 w-20 animate-pulse rounded-full bg-mist" /></div>
        <div className="flex gap-2 pt-2"><div className="h-10 flex-1 animate-pulse rounded-full bg-mist" /><div className="size-10 animate-pulse rounded-full bg-mist" /></div>
      </div>
    </div>
  );
}
