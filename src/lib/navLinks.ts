/**
 * Names and slugs the site chrome (Navbar, Footer, PageLayout) needs, without
 * importing the full guide text from `@/content` into every page. The data in
 * ./navData is generated from src/content by scripts/generate-nav.js before
 * each build, so it cannot drift from the guides.
 */
import { LIVE_EMIRATES, navServices, navEmirates, navDubaiAreas } from './navData';

export * from './navData';

export const isLiveEmirate = (slug: string | null | undefined) => !!slug && LIVE_EMIRATES.includes(slug);

export const navServiceBySlug = (slug: string) => navServices.find((s) => s.slug === slug);
export const navAreaBySlug = (slug: string) => navDubaiAreas.find((a) => a.slug === slug);
export const navEmirateBySlug = (slug: string) => navEmirates.find((e) => e.slug === slug);

export const navUrls = {
  service: (s: string) => `/services/${s}/`,
  emirate: (e: string) => `/${e}/`,
  serviceEmirate: (e: string, s: string) => `/${e}/services/${s}/`,
  services: '/services/',
  dubaiArea: (a: string) => `/dubai/${a}/`,
  dubaiReason: (r: string) => `/dubai/reasons/${r}/`,
  dubaiReasons: '/dubai/reasons/',
};

const EMIRATE_SLUGS = ['dubai', 'abu-dhabi', 'sharjah', 'ajman', 'ras-al-khaimah', 'fujairah', 'umm-al-quwain', 'dxb', 'auh', 'shj', 'ajm', 'rak', 'fuj', 'uaq'];
const ABBR: Record<string, string> = { dxb: 'dubai', auh: 'abu-dhabi', shj: 'sharjah', ajm: 'ajman', rak: 'ras-al-khaimah', fuj: 'fujairah', uaq: 'umm-al-quwain' };

/** The emirate a URL path belongs to, if any (same rule as `emirateOfPath` in src/content). */
export function navEmirateOfPath(path: string): string | null {
  const segs = path.split('?')[0].split('#')[0].split('/').filter(Boolean);
  const hit = segs[0] === 'insurance' ? segs[2] : segs[0];
  if (!hit || !EMIRATE_SLUGS.includes(hit)) return null;
  return ABBR[hit] || hit;
}
