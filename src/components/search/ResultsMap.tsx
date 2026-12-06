import { useEffect, useMemo, useRef, useState } from 'react';
import { LocateFixed, Maximize2, Minus, Plus } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { COASTLINE, CREEK, PALM_CRESCENT, PALM_TRUNK, SHEIKH_ZAYED_ROAD, pathFor, projector } from '@/lib/dubaiProjection';
import { dubaiAreaGeo } from '@/content/dubaiGeo';
import { dubaiAreas } from '@/content/dubai';
import { cn } from '@/lib/utils';
import { inDubaiFrame } from './ClinicTile';

// Search results as pins on our drawn Dubai map (no tile provider). The map
// fits itself to the results; hovering or focusing a pin highlights its tile
// and vice versa. Pins are keyboard reachable buttons; Enter shows the clinic
// in the list.

export interface MapClinic {
  id: string;
  name: string;
  latitude?: number | null;
  longitude?: number | null;
  rank: number;
  rating?: number | null;
  reviewCount?: number | null;
}

const W = 560;
const H = 500;
const project = projector(W, H);
// Sea drawn well past the frame so zooming or a tall panel never shows an edge
const SEA_D = pathFor([[24.9, 54.9], ...COASTLINE, [25.4, 55.45], [25.75, 55.45], [25.75, 54.7], [24.9, 54.7]], project, true);
const COAST_D = pathFor(COASTLINE, project);
const PALM_D = pathFor(PALM_TRUNK, project) + ' ' + pathFor(PALM_CRESCENT, project);
const CREEK_D = pathFor(CREEK, project);
const SZR_D = pathFor(SHEIKH_ZAYED_ROAD, project);
const MAJOR = new Set(['dubai-marina', 'jlt', 'al-barsha', 'downtown-dubai', 'jumeirah', 'deira', 'bur-dubai', 'mirdif', 'dubai-silicon-oasis', 'jvc', 'palm-jumeirah', 'business-bay']);
const AREA_LABELS = dubaiAreas
  .filter((a) => dubaiAreaGeo[a.slug])
  .map((a) => {
    const [x, y] = project(dubaiAreaGeo[a.slug]);
    return { slug: a.slug, name: a.shortName || a.name.replace(/\s*\(.*\)$/, ''), x, y, major: MAJOR.has(a.slug) };
  });

type VB = { x: number; y: number; w: number; h: number };
const FULL: VB = { x: 0, y: 0, w: W, h: H };
const MIN_W = 40;
const MARGIN = 90; // how far past the drawn frame the view may go

type Size = { w: number; h: number };

/** Fit the view to the points, padded in screen pixels, at the panel's own aspect ratio. */
function fitTo(points: [number, number][], px: Size): VB {
  if (points.length === 0) return clamp({ ...FULL }, px);
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const y0 = Math.min(...ys), y1 = Math.max(...ys);
  const padX = 34, padTop = 64, padBottom = 20; // room for pins and the hover label
  const u = Math.max((x1 - x0) / Math.max(px.w - 2 * padX, 1), (y1 - y0) / Math.max(px.h - padTop - padBottom, 1), (MIN_W * 1.8) / px.w);
  const w = u * px.w, h = u * px.h;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 - ((padTop - padBottom) / 2) * u;
  return clamp({ x: cx - w / 2, y: cy - h / 2, w, h }, px);
}

function clamp(v: VB, px: Size): VB {
  const aspect = px.w / px.h;
  const maxW = Math.min(W + 2 * MARGIN, (H + 2 * MARGIN) * aspect);
  const w = Math.min(Math.max(v.w, MIN_W), maxW);
  const h = w / aspect;
  const x = Math.min(Math.max(v.x + (v.w - w) / 2, -MARGIN), W + MARGIN - w);
  const y = Math.min(Math.max(v.y + (v.h - h) / 2, -MARGIN), H + MARGIN - h);
  return { x, y, w, h };
}

function zoomAround(v: VB, factor: number, px: Size, cx?: number, cy?: number): VB {
  const w = v.w / factor;
  const h = v.h / factor;
  const ox = cx ?? v.x + v.w / 2;
  const oy = cy ?? v.y + v.h / 2;
  return clamp({ x: ox - w / 2, y: oy - h / 2, w, h }, px);
}

/** Tween the viewBox for a smooth zoom; instant when reduced motion is on. */
function useTweenedViewBox(target: VB, reduce: boolean) {
  const [vb, setVb] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduce) { setVb(target); from.current = target; return; }
    const start = performance.now();
    const a = { ...from.current };
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 420);
      const e = 1 - Math.pow(1 - k, 3);
      const next = { x: a.x + (target.x - a.x) * e, y: a.y + (target.y - a.y) * e, w: a.w + (target.w - a.w) * e, h: a.h + (target.h - a.h) * e };
      from.current = next;
      setVb(next);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target.x, target.y, target.w, target.h, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  return vb;
}

export default function ResultsMap({
  clinics,
  activeId,
  onActivate,
  onSelect,
  user,
  className,
}: {
  clinics: MapClinic[];
  activeId: string | null;
  onActivate: (id: string | null) => void;
  /** Pin chosen (click / Enter): show that clinic in the list */
  onSelect: (id: string) => void;
  user?: { lat: number; lng: number };
  className?: string;
}) {
  const reduce = !!useReducedMotion();
  const pins = useMemo(
    () => clinics.filter((c) => inDubaiFrame(c.latitude, c.longitude)).map((c) => {
      const [x, y] = project([c.latitude!, c.longitude!]);
      return { ...c, x, y };
    }),
    [clinics],
  );
  const userPt = user && inDubaiFrame(user.lat, user.lng) ? project([user.lat, user.lng]) : null;
  const missing = clinics.length - pins.length;

  // Panel size in pixels, so the view matches its shape and pins keep a fixed screen size
  const boxRef = useRef<HTMLDivElement>(null);
  const [px, setPx] = useState<Size>({ w: W, h: H });
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) setPx((p) => (Math.abs(p.w - r.width) < 1 && Math.abs(p.h - r.height) < 1 ? p : { w: r.width, h: r.height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fit = useMemo(() => fitTo([...pins.map((p) => [p.x, p.y] as [number, number]), ...(userPt ? [userPt] : [])], px), [pins, userPt?.[0], userPt?.[1], px]); // eslint-disable-line react-hooks/exhaustive-deps
  const [target, setTarget] = useState<VB>(fit);
  useEffect(() => setTarget(fit), [fit]);
  const vb = useTweenedViewBox(target, reduce);

  const s = vb.w / px.w; // one unit per screen pixel for pins and labels at any zoom
  const zoomLevel = W / vb.w;
  const active = pins.find((p) => p.id === activeId);
  const ordered = active ? [...pins.filter((p) => p.id !== activeId), active] : pins;
  const zoomIn = () => setTarget((t) => zoomAround(t, 1.6, px, active?.x, active?.y));
  const zoomOut = () => setTarget((t) => zoomAround(t, 1 / 1.6, px));

  return (
    <div className={cn('glass-card relative flex flex-col overflow-hidden !rounded-[28px] p-2', className)}>
      <div className="flex items-center justify-between gap-2 px-3 pb-2 pt-1.5">
        <p className="module-label"><span className="dot" aria-hidden="true" />Map · {pins.length} {pins.length === 1 ? 'clinic' : 'clinics'}</p>
        <div className="flex items-center gap-1">
          <button type="button" onClick={zoomOut} className="icon-btn !h-9 !w-9 bg-white/80" aria-label="Zoom out"><Minus className="h-4 w-4" /></button>
          <button type="button" onClick={zoomIn} className="icon-btn !h-9 !w-9 bg-white/80" aria-label="Zoom in"><Plus className="h-4 w-4" /></button>
          <button type="button" onClick={() => setTarget(fit)} className="icon-btn !h-9 !w-9 bg-white/80" aria-label="Fit the map to the results"><Maximize2 className="h-4 w-4" /></button>
        </div>
      </div>

      <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden rounded-[22px] bg-[#F6F8FB]">
        <svg
          viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
          className="block h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          role="group"
          aria-label="Map of Dubai showing the clinics in these results"
        >
          <defs>
            <pattern id="rm-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="rgba(17,19,24,0.035)" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect x={-W} y={-H} width={W * 3} height={H * 3} fill="url(#rm-grid)" />
          <path d={SEA_D} fill="#D3DCE7" />
          <path d={COAST_D} fill="none" stroke="rgba(17,19,24,0.10)" strokeWidth={1 * s} />
          <path d={PALM_D} fill="none" stroke="#F6F8FB" strokeWidth={Math.min(6, 9 * s)} strokeLinecap="round" strokeLinejoin="round" />
          <path d={SZR_D} fill="none" stroke="#E3E8EF" strokeWidth={7 * s} strokeLinecap="round" />
          <path d={SZR_D} fill="none" stroke="#fff" strokeWidth={2.5 * s} strokeLinecap="round" />
          <path d={CREEK_D} fill="none" stroke="#B9C6E9" strokeWidth={Math.min(3.5, 7 * s)} strokeLinecap="round" />

          {AREA_LABELS.filter((a) => a.major || zoomLevel >= 1.8).map((a) => (
            <text key={a.slug} x={a.x} y={a.y} fontSize={10.5 * s} textAnchor="middle" fill="#5F6573" fontWeight={500}
              stroke="#F6F8FB" strokeWidth={3 * s} paintOrder="stroke" style={{ pointerEvents: 'none' }} aria-hidden="true">
              {a.name}
            </text>
          ))}

          {userPt && (
            <g transform={`translate(${userPt[0]} ${userPt[1]}) scale(${s})`} aria-label="Your location" role="img">
              <circle r="18" fill="rgba(113,131,211,0.22)">
                {!reduce && <animate attributeName="r" values="10;22;10" dur="2.4s" repeatCount="indefinite" />}
              </circle>
              <circle r="7" fill="#4D5DAA" stroke="#fff" strokeWidth="2.5" />
            </g>
          )}

          {ordered.map((p) => {
            const on = p.id === activeId;
            const label = `${p.rank}. ${p.name}${p.rating && p.reviewCount ? `, rated ${Number(p.rating).toFixed(1)} from ${p.reviewCount} Google reviews` : ''}`;
            const name = p.name.length > 30 ? `${p.name.slice(0, 29)}…` : p.name;
            const meta = p.rating && p.reviewCount ? `★ ${Number(p.rating).toFixed(1)} · ${p.reviewCount.toLocaleString('en-US')} reviews` : '';
            const bw = Math.max(name.length * 6.4, meta.length * 5.6) + 22;
            const flip = (p.x - vb.x) / s < bw / 2 + 8 ? 1 : (vb.x + vb.w - p.x) / s < bw / 2 + 8 ? -1 : 0;
            const bx = flip === 1 ? -14 : flip === -1 ? -bw + 14 : -bw / 2;
            return (
              <g
                key={p.id}
                transform={`translate(${p.x} ${p.y}) scale(${s})`}
                role="button"
                tabIndex={0}
                aria-label={`${label}. Show in the list`}
                aria-pressed={on}
                className="cursor-pointer outline-none [&:focus-visible>.pin-ring]:opacity-100"
                onMouseEnter={() => onActivate(p.id)}
                onMouseLeave={() => onActivate(null)}
                onFocus={() => onActivate(p.id)}
                onBlur={() => onActivate(null)}
                onClick={() => onSelect(p.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(p.id); }
                }}
              >
                <circle r="22" fill="transparent" />
                <circle className="pin-ring opacity-0" r="17" fill="none" stroke="#4D5DAA" strokeWidth="3" />
                <path
                  d="M0 0 C -3 -6 -11 -10 -11 -18 A 11 11 0 1 1 11 -18 C 11 -10 3 -6 0 0 Z"
                  transform={on ? 'scale(1.25)' : undefined}
                  fill={on ? '#111318' : '#fff'}
                  stroke={on ? '#111318' : 'rgba(17,19,24,0.18)'}
                  strokeWidth="1"
                  style={{ transition: reduce ? undefined : 'transform 150ms ease, fill 150ms ease', filter: 'drop-shadow(0 3px 4px rgba(16,24,40,0.18))' }}
                />
                <text y={on ? -19 : -14.5} fontSize={p.rank > 99 ? 7.5 : 9.5} fontWeight={600} textAnchor="middle" fill={on ? '#fff' : '#111318'} style={{ pointerEvents: 'none' }}>
                  {p.rank}
                </text>
                {on && (
                  <g transform={`translate(${bx} ${-74})`} style={{ pointerEvents: 'none' }}>
                    <rect width={bw} height={meta ? 42 : 28} rx="12" fill="#fff" stroke="rgba(17,19,24,0.08)" style={{ filter: 'drop-shadow(0 8px 14px rgba(16,24,40,0.16))' }} />
                    <text x="11" y="18" fontSize="11" fontWeight={600} fill="#111318">{name}</text>
                    {meta && <text x="11" y="33" fontSize="10" fill="#B6461C" fontWeight={500}>{meta}</text>}
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {pins.length === 0 && (
          <p className="absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-2xl bg-white/90 p-4 text-center text-sm text-navy-800">
            None of these clinics has a map location yet.
          </p>
        )}
      </div>

      <p className="flex items-center gap-2 px-3 pb-1 pt-2 text-xs text-navy-700">
        {userPt ? <><LocateFixed className="h-3.5 w-3.5" aria-hidden="true" /> Blue dot: your location (kept in your browser).</> : 'Map positions come from each clinic’s listed address.'}
        {missing > 0 && <span> {missing} without a map location {missing === 1 ? 'is' : 'are'} in the list only.</span>}
      </p>
    </div>
  );
}
