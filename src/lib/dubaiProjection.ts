// Shared geography for the hand-drawn Dubai maps (home page, location pages,
// find a dentist). Shapes are simplified from real coordinates so areas and
// clinics sit where they are, without a tile provider.

export type LatLng = [number, number];

/** Map frame: west of Jebel Ali to Al Warqa / Mirdif, south of Dubai Investment Park to Al Mamzar. */
export const DUBAI_BOUNDS = { north: 25.33, south: 24.96, west: 55.02, east: 55.47 };

/**
 * Project a coordinate into an SVG viewBox of width × height (equirectangular,
 * corrected for latitude so distances look right at Dubai's latitude).
 */
export function projector(width: number, height: number, bounds = DUBAI_BOUNDS) {
  const k = Math.cos(((bounds.north + bounds.south) / 2) * (Math.PI / 180));
  const spanX = (bounds.east - bounds.west) * k;
  const spanY = bounds.north - bounds.south;
  const scale = Math.min(width / spanX, height / spanY);
  const offX = (width - spanX * scale) / 2;
  const offY = (height - spanY * scale) / 2;
  return ([lat, lng]: LatLng): [number, number] => [
    offX + (lng - bounds.west) * k * scale,
    offY + (bounds.north - lat) * scale,
  ];
}

/** SVG path "M x y L x y ..." for a list of coordinates. */
export function pathFor(points: LatLng[], project: (p: LatLng) => [number, number], close = false): string {
  return points.map((p, i) => {
    const [x, y] = project(p);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ') + (close ? ' Z' : '');
}

/** Gulf coastline from the Abu Dhabi side to the Sharjah border (land is to the south-east). */
export const COASTLINE: LatLng[] = [
  [24.965, 55.02], [24.985, 55.05], [25.01, 55.08], [25.04, 55.11], [25.07, 55.13], [25.085, 55.142],
  [25.098, 55.152], [25.115, 55.17], [25.135, 55.188], [25.15, 55.2], [25.165, 55.212], [25.185, 55.232],
  [25.205, 55.248], [25.225, 55.262], [25.24, 55.272], [25.255, 55.28], [25.268, 55.292], [25.275, 55.3],
  [25.282, 55.31], [25.292, 55.322], [25.3, 55.335], [25.31, 55.35], [25.322, 55.368], [25.33, 55.38],
];

/** Land polygon: the coastline closed round the inland edge of the frame. */
export const LAND: LatLng[] = [...COASTLINE, [25.33, 55.47], [24.96, 55.47], [24.96, 55.02]];

/** Palm Jumeirah: trunk and a simplified crescent. */
export const PALM_TRUNK: LatLng[] = [[25.1, 55.155], [25.112, 55.138], [25.125, 55.124]];
export const PALM_CRESCENT: LatLng[] = [[25.1, 55.105], [25.118, 55.1], [25.134, 55.112], [25.14, 55.13], [25.134, 55.148], [25.118, 55.16]];

/** Dubai Creek, from the sea to Ras Al Khor. */
export const CREEK: LatLng[] = [[25.268, 55.293], [25.262, 55.305], [25.252, 55.316], [25.24, 55.326], [25.228, 55.333], [25.215, 55.34], [25.2, 55.345]];

/** Sheikh Zayed Road, Jebel Ali to Trade Centre. */
export const SHEIKH_ZAYED_ROAD: LatLng[] = [[24.99, 55.08], [25.03, 55.115], [25.07, 55.15], [25.1, 55.18], [25.13, 55.205], [25.17, 55.235], [25.2, 55.265], [25.225, 55.285]];
