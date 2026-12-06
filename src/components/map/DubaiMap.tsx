import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { dubaiAreaGeo } from '@/content/dubaiGeo';
import { buildFrame, placeLabels, type LabelSide } from './geometry';
import styles from './map.module.css';

// framer-motion features load after hydration, only for the hover card
const loadFeatures = () => import('framer-motion').then((mod) => mod.domAnimation);

export interface MapArea {
  slug: string;
  name: string;
  /** Short form for the pill label (JLT, JBR, JVC); the full name stays in the card and link name */
  shortName?: string;
  /** District group, shown in the hover card */
  group?: string;
  /** Dental clinics listed; null or undefined hides the figure */
  count?: number | null;
  /** Clinics open on Friday (listed hours), when known */
  openFriday?: number | null;
}

export interface DubaiMapProps {
  /** Every area to draw. Areas without coordinates are skipped. */
  areas: MapArea[];
  /** Area to highlight (location pages): black pill, orange dot, pulse */
  highlight?: string;
  /**
   * When given, only these areas (and the highlighted one) are links; the
   * rest are drawn as faint context dots. Without it every area is a link.
   */
  linked?: string[];
  /** full: whole city with counts; compact: zoomed on the highlight and linked areas */
  size?: 'full' | 'compact';
  /** Link markers to /dubai/<area>/<treatment>/ for the areas in `treatmentAreas` */
  treatmentSlug?: string;
  treatmentName?: string;
  /** Areas that have a page for the treatment; other areas link to their area page */
  treatmentAreas?: string[];
  /** Accessible name of the map region */
  label?: string;
  className?: string;
}

const areaHref = (slug: string) => `/dubai/${slug}/`;
const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;

/** Dot fill by share of the busiest area: four steps of the portal's greys. */
function tierClass(t: number) {
  if (t > 0.66) return 'bg-ink';
  if (t > 0.38) return 'bg-navy-700';
  if (t > 0.16) return 'bg-navy-500';
  return 'bg-navy-300';
}

const sideClass: Record<LabelSide, string> = {
  right: 'left-full top-1/2 ml-1 -translate-y-1/2',
  left: 'right-full top-1/2 mr-1 -translate-y-1/2',
  top: 'bottom-full left-1/2 mb-0.5 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-0.5 -translate-x-1/2',
};

interface Marker extends MapArea {
  x: number;
  y: number;
  dot: number;
  t: number;
  href: string;
  isLink: boolean;
  isHighlight: boolean;
  isLinked: boolean;
  hasTreatmentPage: boolean;
}

/**
 * Interactive SVG map of Dubai. The geography is decorative SVG; every area
 * is a real <a href> positioned over it, so the server HTML carries all the
 * links and the map works without JavaScript. Hover/focus cards, arrow-key
 * movement between areas and motion are progressive.
 */
export function DubaiMap({
  areas, highlight, linked, size = 'full', treatmentSlug, treatmentName, treatmentAreas, label, className,
}: DubaiMapProps) {
  const uid = useId().replace(/:/g, '');
  const reduce = useReducedMotion();
  const compact = size === 'compact';
  const linkedSet = useMemo(() => (linked ? new Set(linked) : null), [linked]);
  const treatmentSet = useMemo(() => new Set(treatmentAreas || []), [treatmentAreas]);

  const frame = useMemo(() => {
    const all = areas.map((a) => dubaiAreaGeo[a.slug]).filter(Boolean) as [number, number][];
    if (!compact) return buildFrame({ avoid: all });
    const focus = [highlight, ...(linked || [])]
      .map((s) => (s ? dubaiAreaGeo[s] : undefined))
      .filter(Boolean) as [number, number][];
    return buildFrame({ focus: focus.length ? focus : undefined, ratio: 0.78, avoid: all });
  }, [compact, highlight, linked, areas]);

  const markers = useMemo<Marker[]>(() => {
    const max = Math.max(1, ...areas.map((a) => a.count || 0));
    return areas
      .filter((a) => dubaiAreaGeo[a.slug])
      .map((a) => {
        const [x, y] = frame.project(dubaiAreaGeo[a.slug]);
        const isHighlight = a.slug === highlight;
        const isLinked = !linkedSet || linkedSet.has(a.slug);
        const isLink = isHighlight || isLinked;
        const t = a.count ? Math.sqrt(a.count / max) : 0;
        const dot = compact
          ? isHighlight ? 18 : isLink ? 12 : 7
          : isHighlight ? 22 : a.count ? Math.round(9 + 17 * t) : 9;
        const hasTreatmentPage = !!treatmentSlug && treatmentSet.has(a.slug);
        return {
          ...a, x, y, dot, t, isHighlight, isLinked, isLink, hasTreatmentPage,
          href: hasTreatmentPage ? `/dubai/${a.slug}/${treatmentSlug}/` : areaHref(a.slug),
        };
      })
      .filter((mk) => mk.x >= 0 && mk.x <= frame.width && mk.y >= 0 && mk.y <= frame.height)
      // Tab order: west to east along the coast reads naturally on a map
      .sort((a, b) => a.x - b.x);
  }, [areas, frame, highlight, linkedSet, compact, treatmentSlug, treatmentSet]);

  // Which markers carry a visible pill label, and on which side
  const { labels, rank } = useMemo(() => {
    const byPriority = [...markers].sort((a, b) =>
      Number(b.isHighlight) - Number(a.isHighlight)
      || Number(b.isLink && !!linkedSet) - Number(a.isLink && !!linkedSet)
      || (b.count || 0) - (a.count || 0));
    const wanted = byPriority.filter((mk) => (compact || linkedSet ? mk.isLink : true)).slice(0, compact ? 9 : 12);
    const wantedSet = new Set(wanted.map((w) => w.slug));
    const items = byPriority.map((mk) => ({
      slug: mk.slug, x: mk.x, y: mk.y, dot: mk.isLink ? Math.max(mk.dot, 14) : mk.dot,
      text: wantedSet.has(mk.slug) ? `${mk.shortName || mk.name}${!compact && mk.count ? ` ${mk.count}` : ''}` : '',
    }));
    const placed = placeLabels(items, frame, compact ? 560 : 760);
    const order: Record<string, number> = {};
    byPriority.filter((mk) => placed[mk.slug]).forEach((mk, i) => { order[mk.slug] = i; });
    return { labels: placed, rank: order };
  }, [markers, frame, compact, linkedSet]);

  // Hover / focus card
  const [active, setActive] = useState<string | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>();
  const show = useCallback((slug: string) => { clearTimeout(hideTimer.current); setActive(slug); }, []);
  const hideSoon = useCallback(() => { clearTimeout(hideTimer.current); hideTimer.current = setTimeout(() => setActive(null), 160); }, []);
  useEffect(() => () => clearTimeout(hideTimer.current), []);
  const activeMarker = markers.find((mk) => mk.slug === active && mk.isLink);

  // Arrow keys move focus to the nearest area in that direction
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') { setActive(null); return; }
    const dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    const from = markers.find((mk) => refs.current[mk.slug] === document.activeElement);
    if (!dir || !from) return;
    let best: Marker | null = null;
    let bestScore = Infinity;
    for (const mk of markers) {
      if (!mk.isLink || mk === from) continue;
      const dx = mk.x - from.x;
      const dy = mk.y - from.y;
      const along = dx * dir[0] + dy * dir[1];
      if (along <= 0) continue;
      const across = Math.abs(dx * dir[1] - dy * dir[0]);
      const score = along + across * 2.2;
      if (score < bestScore) { bestScore = score; best = mk; }
    }
    if (best) { e.preventDefault(); refs.current[best.slug]?.focus(); }
  };

  const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
  const ariaFor = (mk: Marker) => {
    const bits = [mk.hasTreatmentPage && treatmentName ? `${treatmentName} in ${mk.name}` : `Dentists in ${mk.name}`];
    if (mk.count) bits.push(plural(mk.count, 'dental clinic'));
    if (mk.isHighlight) bits.push('this area');
    return bits.join(', ');
  };

  return (
    <div className={cn('relative', className)}>
      <div
        role="group"
        aria-label={label || 'Map of Dubai areas'}
        onKeyDown={onKeyDown}
        className="relative w-full overflow-hidden rounded-[22px] bg-[#DCE3EC]"
        style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
      >
        <svg viewBox={`0 0 ${frame.width} ${frame.height}`} className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`sea-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C9D3E0" />
              <stop offset="100%" stopColor="#E3E8EF" />
            </linearGradient>
            <linearGradient id={`land-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#F2F4F8" stopOpacity="0.96" />
            </linearGradient>
            <pattern id={`grid-${uid}`} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="#D0D4DB" />
            </pattern>
            <radialGradient id={`halo-${uid}`}>
              <stop offset="0%" stopColor="#7183D3" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#7183D3" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`ember-${uid}`}>
              <stop offset="0%" stopColor="#F0875F" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F0875F" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`clip-${uid}`}><path d={frame.land} /></clipPath>
          </defs>

          <rect width={frame.width} height={frame.height} fill={`url(#sea-${uid})`} />
          {/* Fine wave lines on the Gulf */}
          <g stroke="#FFFFFF" strokeOpacity="0.45" fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M-20 ${70 + i * 38} q 60 -10 120 0 t 120 0 t 120 0 t 120 0`} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <path d={frame.land} fill={`url(#land-${uid})`} />
          <rect width={frame.width} height={frame.height} fill={`url(#grid-${uid})`} clipPath={`url(#clip-${uid})`} opacity="0.55" />

          {/* Density halos: soft periwinkle by clinic count, ember on the highlighted area */}
          {markers.filter((mk) => mk.t > 0 || mk.isHighlight).map((mk) => (
            <circle
              key={mk.slug}
              cx={mk.x}
              cy={mk.y}
              r={mk.isHighlight ? (compact ? 120 : 70) : (compact ? 40 : 16) + (compact ? 60 : 62) * mk.t}
              fill={mk.isHighlight ? `url(#ember-${uid})` : `url(#halo-${uid})`}
            />
          ))}

          <path d={frame.coast} fill="none" stroke="#AEB3BD" strokeWidth="1.25" vectorEffect="non-scaling-stroke" pathLength={1} className={styles.draw} />
          <path d={frame.creek} fill="none" stroke="#C9D3E0" strokeWidth={compact ? 9 : 6} strokeLinecap="round" />
          <path d={frame.creek} fill="none" stroke="#AEB3BD" strokeWidth="0.75" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
          {/* Palm Jumeirah */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={frame.palmFronds} stroke="#AEB3BD" strokeWidth={compact ? 7 : 4.5} />
            <path d={frame.palmTrunk} stroke="#AEB3BD" strokeWidth={compact ? 13 : 8} />
            <path d={frame.palmFronds} stroke="#FFFFFF" strokeWidth={compact ? 4.5 : 2.5} />
            <path d={frame.palmTrunk} stroke="#FFFFFF" strokeWidth={compact ? 10 : 5.5} />
            <path d={frame.palmCrescent} stroke="#AEB3BD" strokeWidth={compact ? 9 : 6} />
            <path d={frame.palmCrescent} stroke="#FFFFFF" strokeWidth={compact ? 6.5 : 4} />
          </g>
          {/* Sheikh Zayed Road: a hairline with a lighter casing */}
          <path d={frame.szr} fill="none" stroke="#E6E8EC" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={frame.szr} fill="none" stroke="#AEB3BD" strokeWidth="1.25" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} className={styles.draw} style={{ animationDelay: '0.3s' }} />

          <g fill="#5F6573" fontFamily="inherit" style={{ letterSpacing: '0.02em' }}>
            {!frame.zoomed && <text x={frame.width * 0.08} y={frame.height * 0.16} fontSize="22" fontWeight="300" fill="#3D424D">Arabian Gulf</text>}
            {frame.szrLabel && !compact && (
              <text
                x={frame.szrLabel.x}
                y={frame.szrLabel.y - 10}
                fontSize={compact ? 18 : 13}
                textAnchor="middle"
                transform={`rotate(${frame.szrLabel.angle} ${frame.szrLabel.x} ${frame.szrLabel.y - 10})`}
              >
                Sheikh Zayed Rd
              </text>
            )}
          </g>
        </svg>

        {/* Areas: real links over the drawing */}
        {markers.map((mk, i) => {
          const side = labels[mk.slug];
          const style = { left: pct(mk.x, frame.width), top: pct(mk.y, frame.height) };
          const dotEl = (
            <span
              className={cn(
                'relative block rounded-full shadow-[0_1px_3px_rgba(17,19,24,0.25)] ring-2 ring-white transition-transform duration-200',
                styles.markerIn,
                mk.isHighlight ? 'bg-ember' : !mk.isLink ? 'bg-navy-300/70 ring-1' : compact ? 'bg-ink' : mk.count ? tierClass(mk.t) : 'border border-navy-300 bg-white',
                mk.isLink && 'group-hover:scale-125 group-focus-visible:scale-125',
              )}
              style={{ width: mk.dot, height: mk.dot, animationDelay: `${0.25 + i * 0.025}s` }}
            >
              {mk.isHighlight && <span className={cn('absolute inset-0 rounded-full bg-ember', styles.pulse)} aria-hidden="true" />}
            </span>
          );
          if (!mk.isLink) {
            return (
              <span key={mk.slug} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={style} aria-hidden="true">
                {dotEl}
              </span>
            );
          }
          return (
            <a
              key={mk.slug}
              ref={(el) => { refs.current[mk.slug] = el; }}
              href={mk.href}
              aria-label={ariaFor(mk)}
              aria-current={mk.isHighlight ? 'page' : undefined}
              onPointerEnter={() => show(mk.slug)}
              onPointerLeave={hideSoon}
              onFocus={() => show(mk.slug)}
              onBlur={hideSoon}
              className={cn(
                'group absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none',
                'focus-visible:ring-[3px] focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                compact ? 'size-10' : 'size-9',
                (active === mk.slug || mk.isHighlight) ? 'z-20' : 'z-10 hover:z-20 focus-visible:z-20',
              )}
              style={style}
            >
              {dotEl}
              {side && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-[5px] text-[12px] font-medium leading-none shadow-[0_1px_2px_rgba(16,24,40,0.06),0_6px_14px_-8px_rgba(16,24,40,0.25)] transition-colors',
                    styles.labelIn,
                    sideClass[side],
                    mk.isHighlight
                      ? 'bg-ink text-white'
                      : 'border border-white/90 bg-white/90 text-ink backdrop-blur group-hover:bg-ink group-hover:text-white group-focus-visible:bg-ink group-focus-visible:text-white',
                    !mk.isHighlight && (rank[mk.slug] ?? 99) >= (compact ? 4 : 5) && (compact ? 'hidden sm:flex' : 'hidden md:flex'),
                  )}
                  style={{ animationDelay: `${0.5 + (rank[mk.slug] || 0) * 0.04}s` }}
                >
                  {mk.shortName || mk.name}
                  {!compact && mk.count ? (
                    <span className={cn('tabular-nums', mk.isHighlight ? 'text-white/80' : 'text-navy-500 group-hover:text-white/80 group-focus-visible:text-white/80')}>{mk.count}</span>
                  ) : null}
                </span>
              )}
            </a>
          );
        })}

        {/* Hover / focus card (progressive: the marker itself is the link) */}
        <LazyMotion features={loadFeatures}>
          <AnimatePresence>
            {activeMarker && (
              <div
                key={activeMarker.slug}
                onPointerEnter={() => show(activeMarker.slug)}
                onPointerLeave={hideSoon}
                className={cn(
                  'absolute z-30 w-[min(15rem,70%)] -translate-x-1/2',
                  activeMarker.y / frame.height > 0.42 ? '-translate-y-[calc(100%+22px)]' : 'translate-y-[22px]',
                )}
                style={{
                  left: `clamp(7.75rem, ${pct(activeMarker.x, frame.width)}, calc(100% - 7.75rem))`,
                  top: pct(activeMarker.y, frame.height),
                }}
              >
              <m.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: activeMarker.y / frame.height > 0.42 ? 6 : -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: reduce ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="rounded-[20px] border border-white bg-white p-4 text-left shadow-float ring-1 ring-black/5">
                  {activeMarker.group && <p className="flex items-center gap-1.5 text-[12px] font-medium text-navy-700"><span className="dot" aria-hidden="true" />{activeMarker.group}</p>}
                  <p className="mt-1 text-base font-semibold tracking-[-0.01em] text-ink">{activeMarker.name}</p>
                  {(activeMarker.count || activeMarker.openFriday != null) ? (
                    <dl className="mt-2 grid grid-cols-2 gap-2">
                      {activeMarker.count ? (
                        <div className="rounded-xl bg-mist px-2.5 py-2">
                          <dt className="text-[11px] font-medium text-navy-700">Clinics listed</dt>
                          <dd className="text-xl font-light tabular-nums tracking-[-0.03em] text-ink">{activeMarker.count}</dd>
                        </div>
                      ) : null}
                      {activeMarker.openFriday != null && (
                        <div className="rounded-xl bg-mist px-2.5 py-2">
                          <dt className="text-[11px] font-medium text-navy-700">Open Friday</dt>
                          <dd className="text-xl font-light tabular-nums tracking-[-0.03em] text-ink">{activeMarker.openFriday}</dd>
                        </div>
                      )}
                    </dl>
                  ) : null}
                  <a
                    href={activeMarker.href}
                    tabIndex={-1}
                    className="mt-3 flex min-h-10 items-center justify-between gap-2 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-white hover:bg-navy-800"
                  >
                    {activeMarker.hasTreatmentPage && treatmentName ? `View ${treatmentName.toLowerCase()} clinics` : 'View dentists'}
                    <span className="grid size-7 place-items-center rounded-full bg-white/15" aria-hidden="true"><ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </a>
                </div>
              </m.div>
              </div>
            )}
          </AnimatePresence>
        </LazyMotion>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1 text-[12px] text-navy-700">
        {compact ? (
          <>
            {highlight && <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-ember ring-2 ring-white" aria-hidden="true" />This area</span>}
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-ink ring-2 ring-white" aria-hidden="true" />{treatmentSlug ? 'Nearby areas' : 'Neighbouring areas'}</span>
          </>
        ) : (
          <span className="flex items-center gap-1.5">
            <span className="flex items-end gap-0.5" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-navy-300" /><span className="size-2 rounded-full bg-navy-500" /><span className="size-2.5 rounded-full bg-navy-700" /><span className="size-3 rounded-full bg-ink" />
            </span>
            Dot size: dental clinics listed
          </span>
        )}
        <span className="text-navy-500">Simplified map; positions are approximate.</span>
      </div>
    </div>
  );
}

export default DubaiMap;
