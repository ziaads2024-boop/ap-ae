// Frame and label layout for the Dubai map. Pure functions, no React, so the
// server and the browser compute exactly the same positions (no hydration drift).

import {
  COASTLINE, CREEK, DUBAI_BOUNDS, LAND, PALM_CRESCENT, PALM_TRUNK, SHEIKH_ZAYED_ROAD,
  pathFor, projector, type LatLng,
} from '@/lib/dubaiProjection';

export const VIEW_W = 1000;
const K = Math.cos(((DUBAI_BOUNDS.north + DUBAI_BOUNDS.south) / 2) * (Math.PI / 180));

type Bounds = typeof DUBAI_BOUNDS;

export interface MapFrame {
  width: number;
  height: number;
  project: (p: LatLng) => [number, number];
  land: string;
  coast: string;
  creek: string;
  szr: string;
  palmTrunk: string;
  palmCrescent: string;
  palmFronds: string;
  /** Position and angle for the "Sheikh Zayed Rd" label */
  szrLabel: { x: number; y: number; angle: number } | null;
  zoomed: boolean;
}

/**
 * A window around the given points (with padding), shaped to `ratio`
 * (height / width) and kept inside the drawn Dubai frame.
 */
function focusBounds(points: LatLng[], ratio: number): Bounds {
  const lats = points.map((p) => p[0]);
  const lngs = points.map((p) => p[1]);
  let north = Math.max(...lats);
  let south = Math.min(...lats);
  let east = Math.max(...lngs);
  let west = Math.min(...lngs);
  // Pad, with a minimum so a single area still shows its surroundings
  const padLat = Math.max(0.022, (north - south) * 0.28);
  const padLng = Math.max(0.026, (east - west) * 0.22);
  north += padLat; south -= padLat; east += padLng; west -= padLng;
  // Fit to the frame's aspect ratio (lng span corrected for latitude)
  let spanX = (east - west) * K;
  let spanY = north - south;
  if (spanY / spanX < ratio) {
    const grow = (spanX * ratio - spanY) / 2;
    north += grow; south -= grow; spanY = north - south;
  } else {
    const grow = (spanY / ratio - spanX) / 2 / K;
    east += grow; west -= grow; spanX = (east - west) * K;
  }
  // Keep the window inside the drawn land/sea frame
  const shift = (lo: number, hi: number, min: number, max: number): [number, number] => {
    if (hi - lo >= max - min) return [min, max];
    if (lo < min) return [min, hi + (min - lo)];
    if (hi > max) return [lo - (hi - max), max];
    return [lo, hi];
  };
  [south, north] = shift(south, north, DUBAI_BOUNDS.south, DUBAI_BOUNDS.north);
  [west, east] = shift(west, east, DUBAI_BOUNDS.west, DUBAI_BOUNDS.east);
  return { north, south, east, west };
}

/** Smooth path through projected points (Catmull-Rom as cubic Béziers). */
function smooth(pts: [number, number][]): string {
  if (pts.length < 3) return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** Palm fronds: short strokes either side of the trunk, in projected units. */
function fronds(trunk: [number, number][]): string {
  const [a, b] = [trunk[0], trunk[trunk.length - 1]];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const out: string[] = [];
  for (let i = 0; i < 8; i++) {
    const t = 0.3 + i * 0.085;
    const px = a[0] + dx * t;
    const py = a[1] + dy * t;
    const l = len * (0.2 + 0.06 * Math.sin((i / 7) * Math.PI));
    for (const side of [1, -1]) {
      // Fronds lean slightly towards the tip
      const ex = px + (nx * side * l) + dx / len * l * 0.35;
      const ey = py + (ny * side * l) + dy / len * l * 0.35;
      out.push(`M${px.toFixed(1)} ${py.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)}`);
    }
  }
  return out.join(' ');
}

export function buildFrame(opts: { focus?: LatLng[]; ratio?: number; avoid?: LatLng[] }): MapFrame {
  const zoomed = !!opts.focus && opts.focus.length > 0;
  const fullRatio = (DUBAI_BOUNDS.north - DUBAI_BOUNDS.south) / ((DUBAI_BOUNDS.east - DUBAI_BOUNDS.west) * K);
  const ratio = opts.ratio ?? fullRatio;
  const bounds = zoomed ? focusBounds(opts.focus!, ratio) : DUBAI_BOUNDS;
  const width = VIEW_W;
  const height = Math.round(VIEW_W * ratio);
  const project = projector(width, height, bounds);

  // Label the road on the in-frame segment furthest from the area markers
  const avoid = (opts.avoid || []).map(project);
  const szrMid = (() => {
    let best: { x: number; y: number; angle: number; d: number } | null = null;
    for (let i = 0; i < SHEIKH_ZAYED_ROAD.length - 1; i++) {
      const a = project(SHEIKH_ZAYED_ROAD[i]);
      const b = project(SHEIKH_ZAYED_ROAD[i + 1]);
      const x = (a[0] + b[0]) / 2;
      const y = (a[1] + b[1]) / 2;
      if (x < 90 || x > width - 90 || y < 60 || y > height - 60) continue;
      const d = avoid.length ? -Math.min(...avoid.map((p) => Math.hypot(p[0] - x, p[1] - y))) : Math.hypot(x - width / 2, y - height / 2);
      if (!best || d < best.d) best = { x, y, d, angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
    }
    return best ? { x: best.x, y: best.y, angle: best.angle } : null;
  })();

  return {
    width,
    height,
    project,
    land: `${smooth(COASTLINE.map(project))} ${LAND.slice(COASTLINE.length).map((p) => { const [x, y] = project(p); return `L${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' ')} Z`,
    coast: smooth(COASTLINE.map(project)),
    creek: smooth(CREEK.map(project)),
    szr: smooth(SHEIKH_ZAYED_ROAD.map(project)),
    palmTrunk: pathFor(PALM_TRUNK, project),
    palmFronds: fronds(PALM_TRUNK.map(project)),
    palmCrescent: smooth(PALM_CRESCENT.map(project)),
    szrLabel: szrMid,
    zoomed,
  };
}

export type LabelSide = 'right' | 'left' | 'top' | 'bottom';

interface Box { x0: number; y0: number; x1: number; y1: number }
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

/**
 * Greedy label placement: in priority order, each label takes the first side
 * (right, left, top, bottom) that does not overlap a placed label, a dot or the
 * frame edge; labels that fit nowhere are left to the hover/focus card.
 * Works in a nominal pixel frame (`renderWidth`) because pills are sized in px.
 */
export function placeLabels(
  items: { slug: string; x: number; y: number; dot: number; text: string }[],
  frame: { width: number; height: number },
  renderWidth: number,
): Record<string, LabelSide> {
  const s = renderWidth / frame.width;
  const H = frame.height * s;
  const placed: Box[] = items.map((it) => {
    const r = it.dot / 2 + 2;
    return { x0: it.x * s - r, y0: it.y * s - r, x1: it.x * s + r, y1: it.y * s + r };
  });
  const out: Record<string, LabelSide> = {};
  for (const it of items) {
    if (!it.text) continue;
    const cx = it.x * s;
    const cy = it.y * s;
    const w = it.text.length * 6.6 + 22;
    const h = 26;
    const gap = it.dot / 2 + 6;
    const options: [LabelSide, Box][] = [
      ['right', { x0: cx + gap, y0: cy - h / 2, x1: cx + gap + w, y1: cy + h / 2 }],
      ['left', { x0: cx - gap - w, y0: cy - h / 2, x1: cx - gap, y1: cy + h / 2 }],
      ['top', { x0: cx - w / 2, y0: cy - gap - h, x1: cx + w / 2, y1: cy - gap }],
      ['bottom', { x0: cx - w / 2, y0: cy + gap, x1: cx + w / 2, y1: cy + gap + h }],
    ];
    const ownDot = placed[items.indexOf(it)];
    for (const [side, box] of options) {
      if (box.x0 < 4 || box.y0 < 4 || box.x1 > renderWidth - 4 || box.y1 > H - 4) continue;
      if (placed.some((p) => p !== ownDot && overlaps(p, box))) continue;
      out[it.slug] = side;
      placed.push(box);
      break;
    }
  }
  return out;
}
