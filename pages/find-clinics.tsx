import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarCheck2, LocateFixed, Loader2, MapPin, Search, ShieldCheck, Star, X } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { Crumbs } from '@/components/guide/GuideBlocks';
import { AppointmentRequest } from '@/components/booking/AppointmentRequest';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { dbSlugsFor, emirates, hasLocalGuide, isLiveEmirate, services, urls } from '@/content';
import { dubaiAreas, dubaiAreaBySlug, visitReasons, visitReasonBySlug } from '@/content/dubai';
import { liveImage } from '@/lib/liveImage';
import { cn } from '@/lib/utils';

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
  latitude: number | null;
  longitude: number | null;
  city: { name: string; slug: string; state: { slug: string } | null } | null;
  area: { name: string } | null;
  clinic_insurances: { insurance: { name: string } | null }[] | null;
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
  const { data: treatments, error: treatmentsError } = await supabase.from('treatments').select('id').in('slug', Array.from(new Set(slugs.flatMap(dbSlugsFor))));
  if (treatmentsError) throw treatmentsError;
  const ids = (treatments || []).map((t) => t.id);
  if (ids.length === 0) return { ids, hasData: false };
  const { count, error } = await supabase.from('clinic_treatments').select('clinic_id', { count: 'exact', head: true }).in('treatment_id', ids);
  if (error) throw error;
  return { ids, hasData: (count || 0) > 0 };
}

async function insuranceFilter(slug: string): Promise<{ id: string; hasData: boolean } | null> {
  if (!slug) return null;
  const { data: ins, error: lookupError } = await supabase.from('insurances').select('id').eq('slug', slug).maybeSingle();
  if (lookupError) throw lookupError;
  if (!ins) return { id: '', hasData: false };
  const { count, error } = await supabase.from('clinic_insurances').select('clinic_id', { count: 'exact', head: true }).eq('insurance_id', ins.id);
  if (error) throw error;
  return { id: ins.id, hasData: (count || 0) > 0 };
}

const dedupe = (rows: ClinicRow[]) => Array.from(new Map(rows.map((r) => [r.id, r])).values());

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
    const { data: cities, error } = await supabase.from('cities').select('id').in('slug', slugs);
    if (error) throw error;
    cityIds = (cities || []).map((c) => c.id);
    if (cityIds.length === 0) return { rows: [], unverified: [] };
  } else if (opts.emirate) {
    const { data: state, error: stateError } = await supabase.from('states').select('id').eq('slug', opts.emirate).maybeSingle();
    if (stateError) throw stateError;
    if (!state) return { rows: [], unverified: [] };
    const { data: cities, error: cityError } = await supabase.from('cities').select('id').eq('state_id', state.id);
    if (cityError) throw cityError;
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
      'id, name, slug, phone, rating, review_count, cover_image_url, latitude, longitude, city:cities(name, slug, state:states(slug)), area:areas(name), clinic_insurances(insurance:insurances(name))',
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
    return query.order(opts.sort === 'rating' ? 'rating' : 'review_count', { ascending: false, nullsFirst: false }).order('id').limit(opts.geo ? 300 : opts.limit);
  };

  if (opts.geo) {
    for (const radius of [0.1, 0.3, 0.75]) {
      const { data, error } = await build(radius);
      if (error) throw error;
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
    setQ(initialQ);
  }, [initialQ]);
  const [debouncedQ, setDebouncedQ] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [geo, setGeo] = useState<GeoState>({ status: 'idle' });
  const [requestFor, setRequestFor] = useState<ClinicRow | null>(null);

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
  const clearFilters = () => {
    setQ('');
    setGeo({ status: 'idle' });
    setParams({ emirate: '', area: '', specialty: '', reason: '', insurance: '', q: '', sort: '', near: '' });
  };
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

  const { data: result, isPending, isError, refetch } = useQuery({
    queryKey: ['find-clinics', emirate, area, treatmentFilter.join(','), insurance, debouncedQ, sort, geoCoords?.lat, geoCoords?.lng, limit],
    queryFn: () => fetchClinics({ emirate, area, treatments: treatmentFilter, insurance, q: debouncedQ, sort, geo: geoCoords, limit }),
    enabled: router.isReady,
    staleTime: 5 * 60 * 1000,
  });
  const clinics = result?.rows || [];
  const unverified = result?.unverified || [];

  const emirateName = emirates.find((e) => e.slug === emirate)?.name;
  const selectedArea = dubaiAreaBySlug(area);
  const areaName = selectedArea?.name;
  const service = services.find((s) => s.slug === specialty);
  const heading = useMemo(() => {
    const what = reason ? `Dentists for ${reason.label.toLowerCase()}` : service ? `Clinics for ${service.name.toLowerCase()}` : 'Dentists';
    if (geoCoords) return `${what} near you`;
    if (areaName) return `${what} in ${areaName}`;
    return emirateName ? `${what} in ${emirateName}` : `${what} in the UAE`;
  }, [reason, service, emirateName, areaName, geoCoords]);

  const select = 'h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-base sm:text-sm';
  const fieldLabel = 'mb-1.5 block text-sm font-medium text-ink';
  const hasFilters = Boolean(emirateParam || area || reasonSlug || specialty || insurance || q || geoCoords || wantsNear);
  const guideHref = service && emirate && hasLocalGuide(service.slug, emirate)
    ? urls.serviceEmirate(emirate, service.slug)
    : service ? urls.service(service.slug) : null;

  return (
    <PageLayout>
      <SEOHead
        title="Search Dubai Dentists by Area and Insurance"
        description="Search dentists in Dubai by area, reason for visit or insurance, compare Google ratings, and request an appointment online."
        canonical="/find-clinics/"
      />

      <section className="px-3 pt-4 lg:px-6">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] border border-black/10 bg-tone-sky px-4 pb-7 pt-5 sm:px-7 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Find a dentist', path: '/find-clinics/' }]} />
            <h1 className="text-[clamp(2rem,5.5vw,4.25rem)] font-bold leading-tight tracking-tight text-ink">{heading}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base">
              Compare clinic locations and Google reviews. Confirm treatment, prices and insurance with the clinic before you visit.
            </p>

            <section aria-label="Clinic search filters" className="mt-5 grid gap-3 rounded-2xl border border-black/10 bg-white p-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end lg:p-4">
              <label>
                <span className={fieldLabel}>Reason or treatment</span>
                <select value={reasonSlug || (specialty ? `t:${specialty}` : '')} onChange={(e) => {
                  const v = e.target.value;
                  if (v.startsWith('t:')) setParams({ specialty: v.slice(2), reason: '' });
                  else setParams({ reason: v, specialty: '' });
                }} className={select}>
                  <option value="">Any reason or treatment</option>
                  <optgroup label="Reason for visit">
                    {visitReasons.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}
                  </optgroup>
                  <optgroup label="Treatment">
                    {services.map((s) => <option key={s.slug} value={`t:${s.slug}`}>{s.name}</option>)}
                  </optgroup>
                </select>
              </label>
              <label>
                <span className={fieldLabel}>Location</span>
                <select value={emirate === 'dubai' ? area : `e:${emirate || 'all'}`} onChange={(e) => {
                  const v = e.target.value;
                  if (v.startsWith('e:')) setParams({ emirate: v.slice(2), area: '' });
                  else setParams({ emirate: 'dubai', area: v });
                }} className={select}>
                  <option value="">All of Dubai</option>
                  {dubaiAreas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                  <optgroup label="Other emirates">
                    {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e) => <option key={e.slug} value={`e:${e.slug}`}>{e.name}</option>)}
                  </optgroup>
                  <option value="e:all">All emirates</option>
                </select>
              </label>
              <label>
                <span className={fieldLabel}>Insurance</span>
                <select value={insurance} onChange={(e) => setParams({ insurance: e.target.value })} className={select}>
                  <option value="">Any insurance or self-pay</option>
                  {insuranceOptions.map((i) => <option key={i.slug} value={i.slug}>{i.name}</option>)}
                </select>
              </label>
              <button type="button" onClick={locate} disabled={geo.status === 'locating'} className="btn-ink h-11 disabled:opacity-70">
                {geo.status === 'locating' ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
                {geo.status === 'locating' ? 'Finding location' : geoCoords ? 'Update location' : 'Near me'}
              </button>
            </section>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <label className="relative min-w-0 basis-full sm:flex-1">
                <span className="sr-only">Search by clinic name</span>
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by clinic name" className="h-10 w-full rounded-full border border-black/10 bg-white pl-10 pr-4 text-base sm:text-sm" />
              </label>
              <label className="flex items-center gap-2 text-sm text-ink">
                Sort
                <select value={geoCoords ? 'distance' : sort} disabled={Boolean(geoCoords)} onChange={(e) => setParams({ sort: e.target.value === 'rating' ? 'rating' : '' })} className="h-10 rounded-full border border-black/10 bg-white px-3 text-sm">
                  {geoCoords && <option value="distance">Nearest first</option>}
                  <option value="reviews">Most reviewed</option>
                  <option value="rating">Highest rated</option>
                </select>
              </label>
              {hasFilters && <button type="button" onClick={clearFilters} className="ml-auto px-2 py-2 text-sm font-semibold underline underline-offset-4">Clear filters</button>}
            </div>

            {reason && (
              <div className={cn('mt-4 flex gap-3 rounded-2xl p-4 text-sm leading-relaxed', reason.urgency === 'emergency' ? 'bg-tone-blush' : 'bg-white')} role="note">
                {reason.urgency === 'emergency' && <AlertTriangle className="h-5 w-5 shrink-0" />}
                <p>
                  <strong>{reason.label}:</strong> {reason.advice}{' '}
                  <Link prefetch={false} href={urls.dubaiReason(reason.slug)} className="font-semibold underline">What to expect</Link>
                </p>
              </div>
            )}
            {emirate && !requestsOpen && (
              <p className="mt-4 rounded-2xl bg-ink p-4 text-sm text-white" role="status">
                <strong className="text-tone-lemon">{emirateName ? `Coming soon to ${emirateName}.` : 'Outside Dubai, coming soon.'}</strong>{' '}
                Online appointment requests are open for Dubai clinics only. You can still view listings and contact clinics directly.
              </p>
            )}
            {geo.status === 'error' && <p className="mt-3 text-sm text-ink/80" role="status">{geo.message}</p>}
            {geoCoords && (
              <p className="mt-3 flex items-center gap-2 text-sm text-ink/80" role="status">
                <MapPin className="h-4 w-4" /> Sorted by distance. Your location is used to find nearby clinics.
                <button type="button" onClick={() => { setGeo({ status: 'idle' }); setParams({ near: '' }); }} className="inline-flex items-center gap-1 font-semibold underline"><X className="h-3.5 w-3.5" /> Clear</button>
              </p>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="results-heading" aria-busy={isPending} className="mx-auto max-w-6xl px-5 py-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="results-heading" className="text-2xl font-bold tracking-tight text-ink">Clinic listings</h2>
          <p role="status" className="text-sm text-zinc-600">
            {isPending ? 'Loading clinics' : isError ? 'Clinic search unavailable' : `${clinics.length} clinic${clinics.length === 1 ? '' : 's'} shown`}
          </p>
        </div>
        {isPending ? (
          <div aria-hidden="true" className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-28 animate-pulse rounded-3xl bg-white" />)}</div>
        ) : isError ? (
          <div className="rounded-3xl bg-white p-6 text-sm text-zinc-600">
            <p>We could not load clinics right now.</p>
            <button type="button" className="btn-ghost mt-3" onClick={() => { void refetch(); }}>Try again</button>
          </div>
        ) : clinics.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 text-center">
            <p className="font-semibold text-ink">No clinics match these filters.</p>
            <p className="mt-1 text-sm text-zinc-500">Try a nearby area, remove the insurance filter, or search all of Dubai.</p>
            {selectedArea && (specialty || reasonSlug) && (
              <button type="button" className="btn-ghost mt-4" onClick={() => setParams({ specialty: '', reason: '' })}>
                Search {selectedArea.name} without a treatment filter
              </button>
            )}
          </div>
        ) : (
          <>
            {unverified.length > 0 && (
              <p className="mb-4 rounded-2xl bg-tone-lemon p-4 text-sm leading-relaxed text-ink" role="note">
                Clinics have not yet confirmed their {unverified.join(' and ')} details on AppointPanda, so these results are not filtered by {unverified.join(' or ')}.
                Ask the clinic when you request an appointment.
              </p>
            )}
            <ul className="space-y-3">
              {clinics.map((c) => {
                const ins = (c.clinic_insurances || []).map((x) => x.insurance?.name).filter(Boolean) as string[];
                const place = c.area?.name || c.city?.name || 'UAE';
                const canRequest = requestsOpen || (!emirate && isLiveEmirate(c.city?.state?.slug));
                return (
                  <li key={c.id} className="block-card grid grid-cols-[48px_minmax(0,1fr)] gap-3 p-3 sm:grid-cols-[72px_minmax(0,1fr)] sm:p-4 lg:grid-cols-[96px_minmax(0,1fr)_auto] lg:items-center">
                    <Link prefetch={false} href={`/clinic/${c.slug}/`} className="block size-12 overflow-hidden rounded-xl bg-paper sm:size-[72px] lg:size-24" tabIndex={-1} aria-hidden="true">
                      {liveImage(c.cover_image_url) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={liveImage(c.cover_image_url)!} alt="" loading="lazy" width={112} height={112} className="h-full w-full object-cover" />
                      ) : (
                        <div className="grid h-full w-full place-items-center text-3xl font-bold text-zinc-300">{c.name.charAt(0)}</div>
                      )}
                    </Link>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold leading-snug text-ink"><Link prefetch={false} href={`/clinic/${c.slug}/`} className="hover:underline">{c.name}</Link></h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {place}</span>
                        {c.distanceKm != null && <span className="font-medium text-ink">{c.distanceKm < 1 ? '<1' : c.distanceKm.toFixed(1)} km away</span>}
                        {c.rating && c.review_count ? (
                          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-ink text-ink" /> <strong className="text-ink">{Number(c.rating).toFixed(1)}</strong> ({c.review_count} Google reviews)</span>
                        ) : null}
                      </p>
                      {ins.length > 0 && (
                        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                          {ins.slice(0, 3).map((n) => <span key={n} className="rounded-full bg-tone-sky px-2 py-0.5 font-medium text-ink">{n}</span>)}
                          {ins.length > 3 && <span className="text-zinc-500">+{ins.length - 3} more</span>}
                        </p>
                      )}
                    </div>
                    <div className="col-span-2 flex flex-wrap gap-2 sm:col-span-1 sm:col-start-2 lg:col-start-auto lg:flex-col">
                      {canRequest && (
                        <button type="button" onClick={() => setRequestFor(c)} className="btn-ink flex-1 !py-2.5 text-sm"><CalendarCheck2 className="h-4 w-4" /> Request appointment</button>
                      )}
                      <Link prefetch={false} href={`/clinic/${c.slug}/`} className="btn-ghost flex-1 !py-2.5 text-sm">View profile</Link>
                    </div>
                  </li>
                );
              })}
            </ul>
            {clinics.length >= limit && (
              <div className="mt-8 text-center">
                <button type="button" onClick={() => setLimit((l) => l + PAGE_SIZE)} className="btn-ghost">Show more clinics</button>
              </div>
            )}
          </>
        )}

        <p className="mt-8 text-xs text-zinc-500">
          Ratings come from Google and are shown as reported. Results are ordered by your sort choice; inclusion is not a recommendation and no clinic pays to rank higher.{' '}
          <Link prefetch={false} href="/verification-policy/" className="underline">How we check listings</Link>
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {selectedArea && emirate === 'dubai' && <Link prefetch={false} href={urls.dubaiArea(selectedArea.slug)} className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-black/10">Guide to dentists in {areaName}</Link>}
          {service && guideHref && <Link prefetch={false} href={guideHref} className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-black/10">Read the {service.name.toLowerCase()} guide</Link>}
          {emirateName && !areaName && <Link prefetch={false} href={urls.emirate(emirate)} className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-black/10">Guide to dentists in {emirateName}</Link>}
        </div>
      </section>

      <Dialog open={!!requestFor} onOpenChange={(open) => !open && setRequestFor(null)}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto rounded-3xl">
          <DialogTitle className="sr-only">Request an appointment</DialogTitle>
          {requestFor && (
            <AppointmentRequest clinicId={requestFor.id} clinicName={requestFor.name} clinicPhone={requestFor.phone} defaultReason={reasonSlug} />
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
