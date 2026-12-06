import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { LazyMotion, m, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle, ArrowRight, Building2, LayoutGrid, LocateFixed, Loader2, Map as MapIcon, MapPin, RotateCcw, Search, ShieldCheck, Stethoscope, X,
} from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { Crumbs } from '@/components/guide/GuideBlocks';
import { AppointmentRequest } from '@/components/booking/AppointmentRequest';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { ClinicTile, ClinicTileSkeleton, useNow } from '@/components/search/ClinicTile';
import type { ClinicResult } from '@/components/search/clinicTypes';
import { supabase } from '@/integrations/supabase/client';
import { dbSlugsFor, emirates, isLiveEmirate, services, urls } from '@/content';
import { dubaiAreas, dubaiAreaBySlug, neighboursOf, visitReasons, visitReasonBySlug } from '@/content/dubai';
import { cn } from '@/lib/utils';
import { liveImage } from '@/lib/liveImage';
import { isListable } from '@/lib/clinicQuality';

// The map is client-only and loads after the results
const ResultsMap = dynamic(() => import('@/components/search/ResultsMap'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-[28px] bg-white/50" aria-hidden="true" />,
});
const loadMotion = () => import('framer-motion').then((mod) => mod.domAnimation);

// Zocdoc-style clinic search, Dubai first. Results are live directory data
// (public, RLS-protected reads); filter URLs canonicalise to /find-clinics/.

interface ClinicRow {
  id: string;
  name: string;
  slug: string;
  phone: string | null;
  rating: number | null;
  review_count: number | null;
  cover_image_url: string | null;
  claim_status?: string | null;
  latitude: number | null;
  longitude: number | null;
  city: { name: string; slug: string } | null;
  area: { name: string } | null;
  clinic_insurances: { insurance: { name: string } | null }[] | null;
  opening_hours?: unknown;
  distanceKm?: number;
}

type GeoState = { status: 'idle' } | { status: 'locating' } | { status: 'ready'; lat: number; lng: number } | { status: 'error'; message: string };
type Sort = 'reviews' | 'rating';

const PAGE_SIZE = 24;

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** Treatment ids for the filter, and whether any clinic has linked them yet. */
async function treatmentFilter(slugs: string[]): Promise<{ ids: string[]; hasData: boolean } | null> {
  if (slugs.length === 0) return null;
  const { data: treatments } = await supabase.from('treatments').select('id').in('slug', Array.from(new Set(slugs.flatMap(dbSlugsFor))));
  const ids = (treatments || []).map((t) => t.id);
  if (ids.length === 0) return { ids, hasData: false };
  const { count } = await supabase.from('clinic_treatments').select('clinic_id', { count: 'exact', head: true }).in('treatment_id', ids);
  return { ids, hasData: (count || 0) > 0 };
}

async function insuranceFilter(slug: string): Promise<{ id: string; hasData: boolean } | null> {
  if (!slug) return null;
  const { data: ins } = await supabase.from('insurances').select('id').eq('slug', slug).maybeSingle();
  if (!ins) return null;
  const { count } = await supabase.from('clinic_insurances').select('clinic_id', { count: 'exact', head: true }).eq('insurance_id', ins.id);
  return { id: ins.id, hasData: (count || 0) > 0 };
}

const dedupe = (rows: ClinicRow[]) => Array.from(new Map(rows.filter((r) => isListable(r)).map((r) => [r.id, r])).values());

export interface SearchResult {
  rows: ClinicRow[];
  /** Filters we could not apply because clinics have not listed that data yet */
  unverified: ('treatment' | 'insurance')[];
}

async function fetchClinics(opts: { emirate: string; area: string; treatments: string[]; insurance: string; q: string; sort: Sort; geo?: { lat: number; lng: number }; limit: number }): Promise<SearchResult> {
  let cityIds: string[] | null = null;
  if (opts.area) {
    const area = dubaiAreaBySlug(opts.area);
    const slugs = area ? [area.slug, ...(area.aliases || [])] : [opts.area];
    const { data: cities } = await supabase.from('cities').select('id').in('slug', slugs);
    cityIds = (cities || []).map((c) => c.id);
    if (cityIds.length === 0) return { rows: [], unverified: [] };
  } else if (opts.emirate) {
    const { data: state } = await supabase.from('states').select('id').eq('slug', opts.emirate).maybeSingle();
    if (!state) return { rows: [], unverified: [] };
    const { data: cities } = await supabase.from('cities').select('id').eq('state_id', state.id);
    cityIds = (cities || []).map((c) => c.id);
    if (cityIds.length === 0) return { rows: [], unverified: [] };
  }

  const [tf, inf] = await Promise.all([treatmentFilter(opts.treatments), insuranceFilter(opts.insurance)]);
  const unverified: SearchResult['unverified'] = [];
  if (tf && !tf.hasData) unverified.push('treatment');
  if (inf && !inf.hasData) unverified.push('insurance');
  const useTreatment = tf && tf.hasData ? tf.ids : null;
  const useInsurance = inf && inf.hasData ? inf.id : null;

  const build = (radiusDeg?: number) => {
    // Filters are inner joins, so no long id lists go into the request URL
    const select = [
      'id, name, slug, phone, rating, review_count, cover_image_url, claim_status, latitude, longitude, opening_hours, city:cities(name, slug), area:areas(name), clinic_insurances(insurance:insurances(name))',
      useTreatment ? 'tf:clinic_treatments!inner(treatment_id)' : '',
      useInsurance ? 'inf:clinic_insurances!inner(insurance_id)' : '',
    ].filter(Boolean).join(', ');
    let query = supabase.from('clinics').select(select).eq('is_active', true);
    if (cityIds) query = query.in('city_id', cityIds);
    if (useTreatment) query = query.in('tf.treatment_id', useTreatment);
    if (useInsurance) query = query.eq('inf.insurance_id', useInsurance);
    if (opts.q) query = query.ilike('name', `%${opts.q.replace(/[%_,()]/g, ' ')}%`);
    if (opts.geo && radiusDeg) {
      query = query
        .gte('latitude', opts.geo.lat - radiusDeg).lte('latitude', opts.geo.lat + radiusDeg)
        .gte('longitude', opts.geo.lng - radiusDeg).lte('longitude', opts.geo.lng + radiusDeg);
    }
    return query.order(opts.sort === 'rating' ? 'rating' : 'review_count', { ascending: false, nullsFirst: false }).limit(opts.geo ? 300 : opts.limit);
  };

  if (opts.geo) {
    for (const radius of [0.1, 0.3, 0.75]) {
      const { data } = await build(radius);
      const rows = ((data || []) as unknown as ClinicRow[])
        .filter((c) => c.latitude != null && c.longitude != null)
        .map((c) => ({ ...c, distanceKm: haversineKm(opts.geo!.lat, opts.geo!.lng, c.latitude!, c.longitude!) }))
        .sort((a, b) => a.distanceKm! - b.distanceKm!);
      if (rows.length >= 6 || radius === 0.75) return { rows: dedupe(rows).slice(0, opts.limit), unverified };
    }
  }

  const { data, error } = await build();
  if (error) throw error;
  return { rows: dedupe((data || []) as unknown as ClinicRow[]), unverified };
}

const toResult = (c: ClinicRow): ClinicResult => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  phone: c.phone,
  rating: c.rating,
  reviewCount: c.review_count,
  imageUrl: liveImage(c.cover_image_url),
  place: c.area?.name || c.city?.name || 'UAE',
  insurances: (c.clinic_insurances || []).map((x) => x.insurance?.name).filter(Boolean) as string[],
  distanceKm: c.distanceKm,
  claimed: c.claim_status === 'claimed',
  latitude: c.latitude,
  longitude: c.longitude,
  openingHours: c.opening_hours,
});

/** Pill-shaped native select with a leading icon (native for keyboard and mobile pickers). */
function PillSelect({ label, icon, value, onChange, children, active }: {
  label: string; icon: React.ReactNode; value: string; onChange: (v: string) => void; children: React.ReactNode; active?: boolean;
}) {
  return (
    <label className={cn('pill-input relative min-w-0 cursor-pointer !pr-9', active && '!border-ink/40 bg-white')}>
      <span className="sr-only">{label}</span>
      <span className={cn('shrink-0', active ? 'text-ink' : 'text-navy-500')} aria-hidden="true">{icon}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="h-12 w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent text-sm font-medium text-ink outline-none">
        {children}
      </select>
      <svg className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-navy-500" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </label>
  );
}

export default function FindClinicsPage() {
  const router = useRouter();
  const param = (k: string) => (typeof router.query[k] === 'string' ? (router.query[k] as string) : '');
  // Dubai is the default market; "all" searches every emirate.
  const emirateParam = param('emirate');
  const emirate = emirateParam === 'all' ? '' : emirateParam || 'dubai';
  const area = emirate === 'dubai' ? param('area') : '';
  const reasonSlug = param('reason');
  const specialty = param('specialty');
  const insurance = param('insurance');
  const sort: Sort = param('sort') === 'rating' ? 'rating' : 'reviews';
  const wantsNear = router.query.near === 'me';

  const [q, setQ] = useState('');
  // Text search handed over from other pages (?q=)
  const initialQ = param('q');
  useEffect(() => {
    if (initialQ) setQ(initialQ);
  }, [initialQ]);
  const [debouncedQ, setDebouncedQ] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [geo, setGeo] = useState<GeoState>({ status: 'idle' });
  const [requestFor, setRequestFor] = useState<ClinicResult | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [view, setView] = useState<'list' | 'map'>('list');
  const reduceMotion = useReducedMotion();
  const now = useNow();

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  const locate = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeo({ status: 'error', message: 'Your browser does not support location. Choose an area instead.' });
      return;
    }
    setGeo({ status: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => setGeo({ status: 'ready', lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setGeo({ status: 'error', message: 'We could not get your location. Allow location access, or choose an area below.' }),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  useEffect(() => {
    if (router.isReady && wantsNear && geo.status === 'idle') locate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady, wantsNear]);

  const setParams = (next: Record<string, string>) => {
    const query: Record<string, string> = {};
    for (const [k, v] of Object.entries({ ...router.query, ...next })) if (typeof v === 'string' && v) query[k] = v;
    setLimit(PAGE_SIZE);
    router.replace({ pathname: '/find-clinics/', query }, undefined, { shallow: true, scroll: false });
  };

  // Appointment requests are only open in live emirates (Dubai).
  const requestsOpen = isLiveEmirate(emirate);
  const reason = visitReasonBySlug(reasonSlug);
  const treatmentFilter = specialty ? [specialty] : reason ? reason.services : [];
  const geoCoords = geo.status === 'ready' ? { lat: geo.lat, lng: geo.lng } : undefined;

  const { data: insuranceOptions = [] } = useQuery({
    queryKey: ['insurance-options'],
    queryFn: async () => {
      const { data } = await supabase.from('insurances').select('name, slug').eq('is_active', true).not('slug', 'is', null).order('display_order');
      return (data || []) as { name: string; slug: string }[];
    },
    staleTime: 60 * 60 * 1000,
  });

  const { data: result, isError, refetch, isFetching } = useQuery({
    queryKey: ['find-clinics', emirate, area, treatmentFilter.join(','), insurance, debouncedQ, sort, geoCoords?.lat, geoCoords?.lng, limit],
    queryFn: () => fetchClinics({ emirate, area, treatments: treatmentFilter, insurance, q: debouncedQ, sort, geo: geoCoords, limit }),
    enabled: router.isReady,
    staleTime: 5 * 60 * 1000,
  });
  // Pending until the router is ready and the first page arrives (same on server and client)
  const isLoading = !result && !isError;
  const rows = result?.rows;
  const clinics = useMemo(() => (rows || []).map(toResult), [rows]);
  const unverified = result?.unverified || [];

  const emirateName = emirates.find((e) => e.slug === emirate)?.name;
  const areaInfo = dubaiAreaBySlug(area);
  const areaName = areaInfo?.name;
  const service = services.find((s) => s.slug === specialty);
  const insuranceName = insuranceOptions.find((i) => i.slug === insurance)?.name;
  const heading = useMemo(() => {
    const what = reason ? `Dentists for ${reason.label.toLowerCase()}` : service ? `${service.shortName} dentists` : 'Dentists';
    if (geoCoords) return `${what} near you`;
    if (areaName) return `${what} in ${areaName}`;
    return emirateName ? `${what} in ${emirateName}` : `${what} in the UAE`;
  }, [reason, service, emirateName, areaName, geoCoords]);

  // The drawn map covers Dubai only
  const showMap = (emirate === 'dubai' || !!geoCoords) && clinics.length > 0;
  const spotlight = clinics.length >= 3
    ? geoCoords ? 'Closest to you' : sort === 'rating' ? 'Top result · highest rated' : 'Top result · most reviewed'
    : undefined;

  const showInList = useCallback((id: string) => {
    setActiveId(id);
    const el = document.querySelector<HTMLElement>(`[data-clinic="${id}"]`);
    if (el && view === 'list') el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }, [view, reduceMotion]);

  const clearGeo = () => {
    setGeo({ status: 'idle' });
    if (wantsNear) setParams({ near: '' });
  };

  // Active filters as removable chips
  const filters: { key: string; label: string; clear: () => void }[] = [];
  if (reason) filters.push({ key: 'reason', label: reason.label, clear: () => setParams({ reason: '' }) });
  if (service) filters.push({ key: 'specialty', label: service.name, clear: () => setParams({ specialty: '' }) });
  if (areaName) filters.push({ key: 'area', label: areaName, clear: () => setParams({ area: '' }) });
  if (emirate !== 'dubai') filters.push({ key: 'emirate', label: emirateName || 'All emirates', clear: () => setParams({ emirate: '', area: '' }) });
  if (insurance) filters.push({ key: 'insurance', label: insuranceName || 'Insurance', clear: () => setParams({ insurance: '' }) });
  if (q.trim()) filters.push({ key: 'q', label: `“${q.trim()}”`, clear: () => { setQ(''); if (initialQ) setParams({ q: '' }); } });
  if (geoCoords) filters.push({ key: 'near', label: 'Near me', clear: clearGeo });
  const clearAll = () => {
    setQ('');
    setGeo({ status: 'idle' });
    setParams({ reason: '', specialty: '', area: '', emirate: '', insurance: '', q: '', near: '' });
  };

  const countLabel = `${clinics.length}${clinics.length >= limit ? '+' : ''}`;
  const activeClinic = clinics.find((c) => c.id === activeId) || clinics[0];

  return (
    <PageLayout>
      <SEOHead
        title="Find a Dentist in Dubai: Search by Area, Treatment & Insurance"
        description="Search dentists in Dubai by area, reason for visit or insurance, compare Google ratings, and request an appointment online."
        canonical="/find-clinics/"
        // Results load in the browser, so the server HTML has no clinics to index;
        // /dubai/ and the area pages rank for these searches instead.
        noindex
      />

      {/* Command bar header */}
      <section className="px-3 pt-6 lg:px-6 lg:pt-10">
        <div className="mx-auto max-w-[1400px] px-1 lg:px-4">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Find a dentist', path: '/find-clinics/' }]} />
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div className="min-w-0 max-w-4xl">
              <span className="chip-label">Find a dentist</span>
              <h1 className="mt-4 text-[clamp(2.4rem,5.6vw,4.75rem)] font-light leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">{heading}</h1>
            </div>
            <div className="hidden pb-2 text-right lg:block" aria-hidden="true">
              <p className="kpi text-[3.5rem] text-ink">{isLoading ? '–' : countLabel}</p>
              <p className="text-sm text-navy-800">clinics match</p>
            </div>
          </div>

          <div className="glass-card mt-7 p-2.5 sm:p-3" role="search" aria-label="Search dental clinics">
            <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1fr_1fr_auto]">
              <label className="pill-input md:col-span-2 xl:col-span-1">
                <span className="sr-only">Search by clinic name</span>
                <Search className="h-4 w-4 shrink-0 text-navy-500" aria-hidden="true" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Clinic name" className="h-12 w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-navy-500" />
                {q && (
                  <button type="button" onClick={() => setQ('')} className="-mr-2 grid size-9 shrink-0 place-items-center rounded-full text-navy-700 hover:bg-mist" aria-label="Clear clinic name">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </label>
              <PillSelect
                label="Reason for visit"
                icon={<Stethoscope className="h-4 w-4" />}
                active={!!(reasonSlug || specialty)}
                value={reasonSlug || (specialty ? `t:${specialty}` : '')}
                onChange={(v) => {
                  if (v.startsWith('t:')) setParams({ specialty: v.slice(2), reason: '' });
                  else setParams({ reason: v, specialty: '' });
                }}
              >
                <option value="">Any reason or treatment</option>
                <optgroup label="Reason for visit">
                  {visitReasons.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}
                </optgroup>
                <optgroup label="Treatment">
                  {services.map((s) => <option key={s.slug} value={`t:${s.slug}`}>{s.name}</option>)}
                </optgroup>
              </PillSelect>
              <PillSelect
                label="Area"
                icon={<MapPin className="h-4 w-4" />}
                active={!!area || emirate !== 'dubai'}
                value={emirate === 'dubai' ? area : `e:${emirate || 'all'}`}
                onChange={(v) => {
                  if (v.startsWith('e:')) setParams({ emirate: v.slice(2), area: '' });
                  else setParams({ emirate: 'dubai', area: v });
                }}
              >
                <option value="">All of Dubai</option>
                {dubaiAreas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                <optgroup label="Other emirates (coming soon)">
                  {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e) => <option key={e.slug} value={`e:${e.slug}`}>{e.name} (coming soon)</option>)}
                  <option value="e:all">All emirates</option>
                </optgroup>
              </PillSelect>
              <PillSelect label="Insurance" icon={<ShieldCheck className="h-4 w-4" />} active={!!insurance} value={insurance} onChange={(v) => setParams({ insurance: v })}>
                <option value="">Any insurance or self-pay</option>
                {insuranceOptions.map((i) => <option key={i.slug} value={i.slug}>{i.name}</option>)}
              </PillSelect>
              <button type="button" onClick={locate} className="btn-ink h-12 md:col-span-2 xl:col-span-1" aria-pressed={!!geoCoords}>
                {geo.status === 'locating' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <LocateFixed className="h-4 w-4" aria-hidden="true" />}
                {geoCoords ? 'Update' : 'Near me'}
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 px-1">
              <div className="segmented" role="group" aria-label="Sort results">
                <button type="button" aria-pressed={sort === 'reviews'} onClick={() => setParams({ sort: '' })}>Most reviewed</button>
                <button type="button" aria-pressed={sort === 'rating'} onClick={() => setParams({ sort: 'rating' })}>Highest rated</button>
              </div>
              {filters.length > 0 && <span className="mx-1 hidden h-6 w-px bg-black/10 sm:block" aria-hidden="true" />}
              <ul className="flex flex-wrap items-center gap-1.5" aria-label="Active filters">
                {filters.map((f) => (
                  <li key={f.key}>
                    <button type="button" onClick={f.clear} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink py-1.5 pl-3.5 pr-2.5 text-[13px] font-medium text-white hover:bg-navy-800">
                      {f.label}
                      <X className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      <span className="sr-only">(remove filter)</span>
                    </button>
                  </li>
                ))}
              </ul>
              {filters.length > 1 && (
                <button type="button" onClick={clearAll} className="min-h-9 rounded-full px-3 text-[13px] font-medium text-navy-800 underline-offset-2 hover:underline">Clear all</button>
              )}
              {isFetching && !isLoading && <Loader2 className="ml-auto h-4 w-4 animate-spin text-navy-500" aria-label="Updating results" />}
            </div>
          </div>

          {/* Quick reasons */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="Popular reasons for a visit">
            {visitReasons.slice(0, 8).map((r) => (
              <button key={r.slug} type="button" className="chip shrink-0 !bg-white/70 aria-pressed:!bg-ink" aria-pressed={reasonSlug === r.slug} onClick={() => setParams({ reason: reasonSlug === r.slug ? '' : r.slug, specialty: '' })}>
                {r.urgency === 'emergency' && <span className="dot" aria-hidden="true" />}
                {r.label}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            {reason && (
              <div className={cn('flex gap-3 rounded-3xl p-4 text-sm leading-relaxed text-ink ring-1 ring-black/5', reason.urgency === 'emergency' ? 'bg-tone-blush' : 'bg-white/80')} role="note">
                {reason.urgency === 'emergency' && <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />}
                <p>
                  <strong>{reason.label}:</strong> {reason.advice}{' '}
                  <Link prefetch={false} href={urls.dubaiReason(reason.slug)} className="font-semibold underline">What to expect</Link>
                </p>
              </div>
            )}
            {!requestsOpen && (
              <p className="rounded-3xl bg-ink p-4 text-sm text-white" role="status">
                <strong className="text-tone-lemon">{emirateName ? `Coming soon to ${emirateName}.` : 'Outside Dubai, coming soon.'}</strong>{' '}
                Online appointment requests are open for Dubai clinics only. You can still view listings and contact clinics directly.
              </p>
            )}
            {geo.status === 'error' && <p className="text-sm text-ink/80" role="status">{geo.message}</p>}
            {geoCoords && (
              <p className="flex flex-wrap items-center gap-2 text-sm text-ink/80" role="status">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Sorted by distance. Your location stays in your browser.
                <button type="button" onClick={() => setGeo({ status: 'idle' })} className="inline-flex min-h-8 items-center gap-1 font-semibold underline"><X className="h-3.5 w-3.5" aria-hidden="true" /> Clear</button>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Results board */}
      <section className="px-3 pb-12 pt-8 lg:px-6" aria-labelledby="results-heading">
        <div className="mx-auto max-w-[1400px] px-1 lg:px-4">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-heading" className="text-2xl font-normal tracking-[-0.03em] text-ink">
              {isLoading ? 'Finding clinics…' : isError ? 'Results' : <><span className="tabular-nums">{countLabel}</span> {clinics.length === 1 ? 'clinic' : 'clinics'}</>}
            </h2>
            {showMap && (
              <div className="segmented lg:hidden" role="group" aria-label="Show results as">
                <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} className="gap-1.5"><LayoutGrid className="h-4 w-4" aria-hidden="true" /> List</button>
                <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')} className="gap-1.5"><MapIcon className="h-4 w-4" aria-hidden="true" /> Map</button>
              </div>
            )}
          </div>

          {!isLoading && !isError && unverified.length > 0 && clinics.length > 0 && (
            <p className="mb-5 rounded-3xl bg-white/80 p-4 text-sm leading-relaxed text-ink ring-1 ring-black/5" role="note">
              Clinics have not yet confirmed their {unverified.join(' and ')} details on AppointPanda, so these results are not filtered by {unverified.join(' or ')}.
              Ask the clinic when you request an appointment.
            </p>
          )}

          <div className={cn('grid gap-6', (showMap || isLoading) && 'lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.62fr)]')}>
            <div className={cn('min-w-0', showMap && view === 'map' && 'hidden lg:block')}>
              {isLoading ? (
                <div className="grid gap-4 sm:grid-cols-2" aria-busy="true" aria-label="Loading clinics">
                  {Array.from({ length: 6 }).map((_, i) => <ClinicTileSkeleton key={i} />)}
                </div>
              ) : isError ? (
                <div className="block-card-static p-8 text-center">
                  <p className="text-lg font-medium text-ink">We could not load clinics right now.</p>
                  <p className="mt-1 text-sm text-navy-700">Please try again in a moment.</p>
                  <button type="button" onClick={() => refetch()} className="btn-ink mt-5"><RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again</button>
                </div>
              ) : clinics.length === 0 ? (
                <div className="block-card-static overflow-hidden">
                  <div className="feature-card !rounded-none px-6 py-10 text-center sm:px-10">
                    <p className="text-[2rem] font-light leading-tight tracking-[-0.04em] text-ink">No clinics match these filters.</p>
                    <p className="mx-auto mt-2 max-w-md text-sm text-navy-800">Try a nearby area, remove the insurance filter, or search all of Dubai.</p>
                  </div>
                  <div className="space-y-5 p-6">
                    {filters.length > 0 && (
                      <div>
                        <p className="module-label mb-2"><span className="dot" aria-hidden="true" />Remove a filter</p>
                        <div className="flex flex-wrap gap-2">
                          {filters.map((f) => <button key={f.key} type="button" onClick={f.clear} className="chip">{f.label} <X className="h-3.5 w-3.5" aria-hidden="true" /></button>)}
                          {filters.length > 1 && <button type="button" onClick={clearAll} className="btn-ink !py-2 text-sm">Search all of Dubai</button>}
                        </div>
                      </div>
                    )}
                    {areaInfo && neighboursOf(areaInfo.slug).length > 0 && (
                      <div>
                        <p className="module-label mb-2"><span className="dot" aria-hidden="true" />Nearby areas</p>
                        <div className="flex flex-wrap gap-2">
                          {neighboursOf(areaInfo.slug).map((n) => <button key={n.slug} type="button" onClick={() => setParams({ emirate: 'dubai', area: n.slug })} className="chip"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{n.name}</button>)}
                        </div>
                      </div>
                    )}
                    <Link prefetch={false} href="/clinics/" className="btn-ghost">Browse all Dubai dental clinics A–Z <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </div>
                </div>
              ) : (
                <LazyMotion features={loadMotion} strict>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {clinics.map((c, i) => (
                      <m.li
                        key={c.id}
                        className={cn(spotlight && i === 0 && 'sm:col-span-2')}
                        initial={reduceMotion || i >= 12 ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.04 }}
                      >
                        <ClinicTile
                          clinic={c}
                          rank={i + 1}
                          spotlight={i === 0 ? spotlight : undefined}
                          active={activeId === c.id}
                          onActivate={setActiveId}
                          onRequest={requestsOpen ? setRequestFor : undefined}
                          now={now}
                        />
                      </m.li>
                    ))}
                  </ul>
                </LazyMotion>
              )}
              {!isLoading && clinics.length >= limit && (
                <div className="mt-8 text-center">
                  <button type="button" onClick={() => setLimit((l) => l + PAGE_SIZE)} className="btn-ghost">Show more clinics</button>
                </div>
              )}
            </div>

            {(showMap || isLoading) && (
              <aside className={cn('min-w-0', showMap && view === 'map' ? 'block' : 'hidden lg:block')} aria-label="Results map">
                <div className="lg:sticky lg:top-24">
                  {isLoading ? (
                    <div className="h-[60vh] animate-pulse rounded-[28px] bg-white/50 lg:h-[calc(100vh-8rem)]" aria-hidden="true" />
                  ) : (
                    <>
                      <ResultsMap
                        className="h-[62vh] lg:h-[calc(100vh-8rem)] lg:max-h-[860px]"
                        clinics={clinics.map((c, i) => ({ id: c.id, name: c.name, latitude: c.latitude, longitude: c.longitude, rank: i + 1, rating: c.rating, reviewCount: c.reviewCount }))}
                        activeId={activeId}
                        onActivate={(id) => { if (id || view === 'list') setActiveId(id); }}
                        onSelect={showInList}
                        user={geoCoords}
                      />
                      {/* Mobile map view: the chosen clinic under the map */}
                      {view === 'map' && activeClinic && (
                        <div className="mt-4 lg:hidden">
                          <ClinicTile clinic={activeClinic} rank={clinics.indexOf(activeClinic) + 1} onRequest={requestsOpen ? setRequestFor : undefined} now={now} />
                          <button type="button" onClick={() => setView('list')} className="btn-ghost mt-3 w-full"><LayoutGrid className="h-4 w-4" aria-hidden="true" /> Back to the list</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </aside>
            )}
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-2 text-xs leading-relaxed text-navy-700">
              <p>
                Ratings come from Google and are shown as reported. Results are ordered by your sort choice; inclusion is not a recommendation and no clinic pays to rank higher.{' '}
                <Link prefetch={false} href="/verification-policy/" className="underline">How we check listings</Link>
              </p>
              <p>Opening hours are those the clinic lists publicly and can change; confirm with the clinic before you go.</p>
            </div>
          </div>

          <nav className="mt-6 flex flex-wrap gap-2" aria-label="Guides">
            {areaName && emirate === 'dubai' && <Link prefetch={false} href={`/dubai/${areaInfo!.slug}/`} className="chip !bg-white ring-1 ring-black/5"><Building2 className="h-4 w-4" aria-hidden="true" />Guide to dentists in {areaName}</Link>}
            {service && <Link prefetch={false} href={urls.service(service.slug)} className="chip !bg-white ring-1 ring-black/5">Read the {service.name.toLowerCase()} guide</Link>}
            {emirateName && !areaName && <Link prefetch={false} href={urls.emirate(emirate)} className="chip !bg-white ring-1 ring-black/5">Guide to dentists in {emirateName}</Link>}
            <Link prefetch={false} href="/clinics/" className="chip !bg-white ring-1 ring-black/5">All Dubai dental clinics A–Z <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      <Dialog open={!!requestFor} onOpenChange={(open) => !open && setRequestFor(null)}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto rounded-3xl">
          <DialogTitle className="sr-only">Request an appointment</DialogTitle>
          {requestFor && (
            <AppointmentRequest clinicId={requestFor.id} clinicName={requestFor.name} clinicPhone={requestFor.phone} clinicClaimed={!!requestFor.claimed} defaultReason={reasonSlug} />
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
