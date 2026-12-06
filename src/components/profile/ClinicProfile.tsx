import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, CalendarCheck, Clock, ExternalLink, Globe, MapPin, MessageCircle, Navigation, Phone, ShieldCheck, Star, Stethoscope, Users } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { Crumbs, FaqList, JsonLd } from '@/components/guide/GuideBlocks';
import { AppointmentRequest } from '@/components/booking/AppointmentRequest';
import { canonicalTreatment, emirateBySlug, isLiveEmirate, serviceBySlug, SITE_URL, urls, formatAed, type Faq } from '@/content';
import { dubaiAreaBySlug } from '@/content/dubai';
import { breadcrumbSchema, faqSchema } from '@/content/schema';
import { cn } from '@/lib/utils';
import { clip } from '@/lib/metaText';
import { clinicIndexable, hasDentalName, uaePhone } from '@/lib/clinicQuality';

export interface ClinicProfileProps {
  clinic: {
    id: string; name: string; slug: string; description: string | null; address: string | null;
    phone: string | null; whatsapp: string | null; website: string | null; googleMapsUrl: string | null;
    coverImageUrl: string | null; logoUrl: string | null; latitude: number | null; longitude: number | null;
    rating: number | null; reviewCount: number | null; verified: boolean; claimed: boolean; updatedAt: string | null; googlePlaceId?: string | null;
    city: { name: string; slug: string } | null; emirate: { name: string; slug: string } | null; area: { name: string } | null;
    languages?: string[]; social?: Record<string, string>; bookingUrl?: string | null;
  };
  treatments: { name: string; slug: string; priceFrom: number | null; priceTo: number | null }[];
  /** 'clinic' = confirmed on AppointPanda; 'website' = named on the clinic's own website */
  treatmentSource?: 'clinic' | 'website' | null;
  dentists: { name: string; slug: string; title: string | null; specializations: string[]; languages: string[]; photoUrl: string | null; yearsExperience: number | null }[];
  images: { url: string; alt: string | null }[];
  hours: { day: number; open: string | null; close: string | null; closed: boolean }[];
  insurances: { name: string; slug: string | null }[];
  faqs: Faq[];
  nearby: { name: string; slug: string; rating: number | null; reviewCount: number | null; imageUrl: string | null }[];
}

const SOCIAL_LABEL: Record<string, string> = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', tiktok: 'TikTok', youtube: 'YouTube', x: 'X' };
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SCHEMA_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hhmm = (t: string | null) => (t ? t.slice(0, 5) : '');

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn('h-4 w-4', i < Math.round(rating) ? 'fill-ember text-ember' : 'text-navy-200')} />
      ))}
    </span>
  );
}

/** Current weekday (0 = Sunday) and "HH:MM" in Dubai time. */
function dubaiNow(): { day: number; time: string } {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day: day < 0 ? new Date().getDay() : day, time: `${get('hour')}:${get('minute')}` };
}

type OpenState = { today: number; open: boolean; label: string };

/** Open or closed right now, from the listed hours. Computed on the client only, so the static HTML never shows a stale status. */
function useOpenState(hours: ClinicProfileProps['hours']): OpenState | null {
  const [state, setState] = useState<OpenState | null>(null);
  useEffect(() => {
    const compute = () => {
      const { day, time } = dubaiNow();
      const row = hours.find((h) => h.day === day);
      if (row && !row.closed && row.open && row.close) {
        const o = hhmm(row.open);
        const c = hhmm(row.close);
        const overnight = c <= o;
        const isOpen = overnight ? time >= o || time < c : time >= o && time < c;
        if (isOpen) return setState({ today: day, open: true, label: `Open now · until ${c}` });
        if (time < o) return setState({ today: day, open: false, label: `Closed now · opens ${o}` });
      }
      for (let i = 1; i <= 7; i++) {
        const d = (day + i) % 7;
        const next = hours.find((h) => h.day === d && !h.closed && h.open);
        if (next) return setState({ today: day, open: false, label: `Closed now · opens ${i === 1 ? 'tomorrow' : DAYS[d]} ${hhmm(next.open)}` });
      }
      setState({ today: day, open: false, label: 'Closed now' });
    };
    compute();
    const id = window.setInterval(compute, 60_000);
    return () => window.clearInterval(id);
  }, [hours]);
  return state;
}

function OpenNowPill({ hours, compact }: { hours: ClinicProfileProps['hours']; compact?: boolean }) {
  const state = useOpenState(hours);
  if (!state) return null;
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-full font-medium', compact ? 'min-h-8 px-3 text-xs' : 'min-h-11 px-4 text-sm', state.open ? 'bg-tone-lime text-ink' : 'bg-mist text-navy-800')}>
      <span className={cn('relative size-2 rounded-full', state.open ? 'bg-emerald-600' : 'bg-ember')} aria-hidden="true" />
      {compact ? (state.open ? 'Open now' : 'Closed now') : state.label}
      {!compact && <span className="sr-only"> (from the listed hours, Dubai time)</span>}
    </span>
  );
}

/** Week table with today highlighted (today is known only on the client). */
function HoursTable({ hours }: { hours: ClinicProfileProps['hours'] }) {
  const state = useOpenState(hours);
  return (
    <dl className="mt-4 space-y-1 text-sm">
      {hours.map((h) => {
        const isToday = state?.today === h.day;
        return (
          <div key={h.day} className={cn('flex justify-between gap-4 rounded-full px-3 py-1.5', isToday ? 'bg-ink text-white' : 'odd:bg-mist/60')}>
            <dt className={isToday ? 'font-medium' : 'text-navy-700'}>{DAYS[h.day]}{isToday && <span className="ml-2 text-xs font-normal text-white/80">Today</span>}</dt>
            <dd className={cn('font-medium tabular-nums', isToday ? 'text-white' : 'text-ink')}>{h.closed || !h.open ? 'Closed' : `${hhmm(h.open)} – ${hhmm(h.close)}`}</dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Facts generated only from the clinic's own listing data. */
function dataFaqs(p: ClinicProfileProps): Faq[] {
  const { clinic, insurances, treatments, hours } = p;
  const out: Faq[] = [];
  if (insurances.length) {
    out.push({
      q: `Which insurance does ${clinic.name} accept?`,
      a: `${clinic.name} lists ${insurances.slice(0, 8).map((i) => i.name).join(', ')}${insurances.length > 8 ? ` and ${insurances.length - 8} more` : ''}. Cover depends on your plan, so confirm with the clinic before treatment.`,
    });
  }
  if (treatments.length) {
    out.push({
      q: `What treatments does ${clinic.name} offer?`,
      a: `The clinic lists ${treatments.slice(0, 10).map((t) => t.name.toLowerCase()).join(', ')}${treatments.length > 10 ? ' and more' : ''}.`,
    });
  }
  if (clinic.address) {
    out.push({ q: `Where is ${clinic.name}?`, a: `${clinic.address}${clinic.city ? ` (${clinic.city.name}${clinic.emirate ? `, ${clinic.emirate.name}` : ''})` : ''}.` });
  }
  if (hours.some((h) => !h.closed && h.open)) {
    const open = hours.filter((h) => !h.closed && h.open).map((h) => DAYS[h.day]).join(', ');
    out.push({ q: `When is ${clinic.name} open?`, a: `According to its listing, the clinic opens on ${open}. Hours can change on public holidays, so call ahead.` });
  }
  return out;
}

/** Opening days in plain words, e.g. "Saturday to Thursday; closed Friday". */
function openingSummary(hours: ClinicProfileProps['hours']): string | null {
  const open = new Set(hours.filter((h) => !h.closed && h.open).map((h) => h.day));
  if (open.size === 0) return null;
  if (open.size === 7) return 'every day';
  const closed = [0, 1, 2, 3, 4, 5, 6].filter((d) => !open.has(d)).map((d) => DAYS[d]);
  return `${open.size} days a week; closed ${closed.join(' and ')}`;
}

/** Latest closing time across open days ("until 22:00" etc.), useful for evening visits. */
function latestClose(hours: ClinicProfileProps['hours']): string | null {
  const closes = hours.filter((h) => !h.closed && h.close).map((h) => hhmm(h.close)).sort();
  return closes.length ? closes[closes.length - 1] : null;
}

/**
 * Factual summary built only from listing data. Imported descriptions are
 * mostly marketing copy written for the clinic, so they are shown only once
 * the clinic has claimed its profile and taken responsibility for them.
 */
function factualSummary(p: ClinicProfileProps, place: string, regulator: string | undefined): string {
  const { clinic, hours } = p;
  const parts: string[] = [];
  const kind = hasDentalName(clinic.name) ? 'a dental practice' : 'a medical centre listed for dental care';
  parts.push(`${clinic.name} is ${kind}${place ? ` in ${place}` : ''}${clinic.address ? `, at ${clinic.address}` : ''}.`);
  const days = openingSummary(hours);
  const late = latestClose(hours);
  if (days) parts.push(`Its listing shows it open ${days}${late && late >= '20:00' ? `, with some days until ${late}` : ''}.`);
  if (clinic.rating && clinic.reviewCount) {
    parts.push(`On Google it has a rating of ${clinic.rating.toFixed(1)} from ${clinic.reviewCount.toLocaleString()} reviews; ratings are set by reviewers, not checked by AppointPanda.`);
  }
  if (regulator) parts.push(`Dental clinics here are licensed by the ${regulator}, and you can check a dentist's licence with it before treatment.`);
  return parts.join(' ');
}

export function ClinicProfile(props: ClinicProfileProps) {
  const { clinic, treatments, dentists, images, hours, insurances, nearby } = props;
  const emirate = clinic.emirate ? emirateBySlug(clinic.emirate.slug) : undefined;
  const area = clinic.city && clinic.emirate?.slug === 'dubai' ? dubaiAreaBySlug(clinic.city.slug) : undefined;
  const inHealthcareCity = clinic.city?.slug === 'healthcare-city';
  const regulator = inHealthcareCity ? 'Dubai Healthcare City Authority' : emirate?.regulator.name;
  const path = `/clinic/${clinic.slug}/`;
  const place = [clinic.area?.name || clinic.city?.name, clinic.emirate?.name].filter(Boolean).join(', ');
  const crumbs = [
    { name: 'Home', path: '/' },
    ...(clinic.emirate ? [{ name: clinic.emirate.name, path: urls.emirate(clinic.emirate.slug) }] : []),
    ...(clinic.city && clinic.emirate ? [{ name: clinic.city.name, path: `/${clinic.emirate.slug}/${clinic.city.slug}/` }] : []),
    { name: clinic.name, path },
  ];
  const faqs = [...props.faqs, ...dataFaqs(props)].slice(0, 8);
  const mapsHref = clinic.googleMapsUrl || (clinic.latitude && clinic.longitude ? `https://www.google.com/maps/search/?api=1&query=${clinic.latitude},${clinic.longitude}` : null);
  const whatsappHref = clinic.whatsapp ? `https://wa.me/${clinic.whatsapp.replace(/[^\d]/g, '')}` : null;
  const areaName = clinic.area?.name || clinic.city?.name || '';
  // Avoid "Marina Clinic Dubai Marina – Dentist in Dubai Marina": skip the place when the name already has it
  const nameHasPlace = areaName && clinic.name.toLowerCase().includes(areaName.toLowerCase());
  // People search clinic names with "reviews", "timings" and "location", so the title answers those
  const titleBase = nameHasPlace || !areaName ? clinic.name : `${clinic.name}, ${areaName}`;
  const title = [': Reviews, Hours & Location', ': Reviews & Hours', ' – Dentist']
    .map((suffix) => `${titleBase}${suffix}`)
    .find((t) => t.length <= 55) || titleBase;
  const summary = factualSummary(props, place, regulator);
  const phone = uaePhone(clinic.phone);
  // Emirates that are not live yet stay out of the index, like their hub pages
  const indexable = (!clinic.emirate || isLiveEmirate(clinic.emirate.slug)) && clinicIndexable({ name: clinic.name, phone: clinic.phone, hasHours: hours.some((h) => !h.closed && h.open), reviewCount: clinic.reviewCount, claimed: clinic.claimed });
  const googleReviewsHref = clinic.googlePlaceId ? `https://search.google.com/local/reviews?placeid=${encodeURIComponent(clinic.googlePlaceId)}` : clinic.googleMapsUrl;
  const openDays = openingSummary(hours);
  const description = clip(`${clinic.name}${place ? `, ${place}` : ''}: ${clinic.rating && clinic.reviewCount ? `rated ${clinic.rating.toFixed(1)} from ${clinic.reviewCount.toLocaleString()} Google reviews. ` : ''}${openDays ? `Open ${openDays}. ` : ''}Opening hours, location, phone and directions; request an appointment.`);
  const heroImage = clinic.coverImageUrl || images[0]?.url || null;
  const avatar = clinic.logoUrl || heroImage || '';

  const dentistSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${SITE_URL}${path}#clinic`,
    name: clinic.name,
    url: `${SITE_URL}${path}`,
    ...(heroImage ? { image: heroImage } : {}),
    ...(clinic.logoUrl ? { logo: clinic.logoUrl } : {}),
    description: clinic.claimed && clinic.description ? clinic.description.slice(0, 500) : summary,
    ...(phone ? { telephone: phone } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(clinic.address ? { streetAddress: clinic.address } : {}),
      ...(clinic.emirate ? { addressLocality: clinic.emirate.name, addressRegion: clinic.emirate.name } : {}),
      addressCountry: 'AE',
    },
    ...(clinic.latitude && clinic.longitude ? { geo: { '@type': 'GeoCoordinates', latitude: clinic.latitude, longitude: clinic.longitude } } : {}),
    ...(hours.some((h) => !h.closed && h.open && h.close)
      ? {
          openingHoursSpecification: hours.filter((h) => !h.closed && h.open && h.close).map((h) => ({
            '@type': 'OpeningHoursSpecification', dayOfWeek: SCHEMA_DAYS[h.day], opens: hhmm(h.open), closes: hhmm(h.close),
          })),
        }
      : {}),
    ...(insurances.length ? { paymentAccepted: insurances.map((i) => i.name).join(', ') } : {}),
    medicalSpecialty: 'https://schema.org/Dentistry',
    ...(treatments.length ? { availableService: treatments.slice(0, 20).map((t) => ({ '@type': 'MedicalProcedure', name: t.name })) } : {}),
    ...(mapsHref ? { hasMap: mapsHref } : {}),
    ...(clinic.website ? { sameAs: [clinic.website] } : {}),
  };

  const live = !clinic.emirate || isLiveEmirate(clinic.emirate.slug);
  const listedHours = hours.some((h) => !h.closed && h.open);
  const pricedTreatments = treatments.filter((t) => t.priceFrom);
  const cityHref = clinic.emirate && clinic.city ? `/${clinic.emirate.slug}/${clinic.city.slug}/` : null;

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} ogImage={heroImage || undefined} noindex={!indexable} />
      <JsonLd data={[dentistSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      {/* Header card */}
      <section className="px-3 pt-6 lg:px-6 lg:pt-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="px-2 lg:px-3"><Crumbs items={crumbs} /></div>
          <div className="glass-card p-2.5 md:p-3">
            <div className="grid gap-2.5 md:gap-3 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip-label !bg-mist">{hasDentalName(clinic.name) ? 'Dental clinic' : 'Medical centre with dental care'}</span>
                  {(clinic.area?.name || clinic.city?.name) && (
                    cityHref ? (
                      <Link prefetch={false} href={area ? urls.dubaiArea(area.slug) : cityHref} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-mist px-3 text-[13px] font-medium text-ink hover:bg-navy-100">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {clinic.area?.name || clinic.city?.name}
                      </Link>
                    ) : (
                      <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-mist px-3 text-[13px] font-medium text-ink">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {clinic.area?.name || clinic.city?.name}
                      </span>
                    )
                  )}
                  {!live && <span className="inline-flex min-h-8 items-center rounded-full bg-ink px-3 text-[13px] font-medium text-white">Coming soon</span>}
                </div>

                <div className="mt-6 flex items-start gap-4 md:gap-5">
                  <div className="size-16 shrink-0 overflow-hidden rounded-[20px] bg-mist ring-1 ring-navy-100 md:size-20">
                    {avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={avatar} alt={`${clinic.name} logo`} width={80} height={80} className="h-full w-full object-cover" />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-3xl font-light text-navy-500" aria-hidden="true">{clinic.name.charAt(0)}</div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-[clamp(2.1rem,4.6vw,3.75rem)] font-light leading-[1.02] tracking-[-0.045em] text-ink">{clinic.name}</h1>
                    {place && <p className="mt-2 flex items-center gap-1.5 text-[15px] text-navy-700"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {place}</p>}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                  {clinic.rating && clinic.reviewCount ? (
                    <span className="inline-flex min-h-11 flex-wrap items-center gap-2 rounded-full bg-mist py-1.5 pl-3 pr-1.5">
                      <Stars rating={clinic.rating} />
                      <strong className="font-semibold text-ink">{clinic.rating.toFixed(1)}</strong>
                      <span className="text-navy-700">{clinic.reviewCount.toLocaleString()} Google reviews</span>
                      {googleReviewsHref ? (
                        <a href={googleReviewsHref} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex min-h-8 items-center gap-1 rounded-full bg-white px-3 text-xs font-medium text-ink hover:bg-navy-50">
                          Source: Google <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-ink">Source: Google</span>
                      )}
                    </span>
                  ) : null}
                  {clinic.verified && (
                    <Link prefetch={false} href="/verification-policy/" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-tone-lime px-4 font-medium text-ink">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" /> Verified listing
                    </Link>
                  )}
                  {listedHours && <OpenNowPill hours={hours} />}
                </div>

                {regulator && (
                  <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-navy-700">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                    <span>
                      Regulator: {regulator}. AppointPanda has not checked this clinic&apos;s licence;{' '}
                      {clinic.emirate?.slug === 'dubai' && !inHealthcareCity ? (
                        <a href="https://services.dha.gov.ae/sheryan/wps/portal/home/medical-directory" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-2">look it up in the DHA medical directory</a>
                      ) : (
                        <>you can check it with the {regulator}</>
                      )}.
                    </span>
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-2 border-t border-navy-100 pt-5">
                  {live && <a href="#request" className="btn-ink"><CalendarCheck className="h-4 w-4" aria-hidden="true" /> Request appointment</a>}
                  {phone && <a href={`tel:${phone}`} className={live ? 'chip' : 'btn-ink'}><Phone className="h-4 w-4" aria-hidden="true" /> Call</a>}
                  {mapsHref && <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="chip"><Navigation className="h-4 w-4" aria-hidden="true" /> Directions</a>}
                  {whatsappHref && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="chip"><MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp</a>}
                  {clinic.website && <a href={clinic.website} target="_blank" rel="noopener noreferrer nofollow" className="chip"><Globe className="h-4 w-4" aria-hidden="true" /> Website</a>}
                  {clinic.bookingUrl && <a href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer nofollow" className="chip"><ExternalLink className="h-4 w-4" aria-hidden="true" /> Book on clinic site</a>}
                  {Object.entries(clinic.social || {}).map(([k, href]) => (
                    <a key={k} href={href} target="_blank" rel="noopener noreferrer nofollow" className="chip">{SOCIAL_LABEL[k] || k}</a>
                  ))}
                </div>
                {clinic.languages && clinic.languages.length > 0 && (
                  <p className="mt-4 text-sm text-navy-700"><span className="font-medium text-ink">Languages on the clinic&apos;s website:</span> {clinic.languages.join(', ')}</p>
                )}
              </div>

              {/* Visual + quick figures (only figures from the listing) */}
              <div className="grid gap-2.5 md:gap-3">
                <div className={cn('relative min-h-[220px] overflow-hidden rounded-[22px]', heroImage ? 'bg-mist' : 'feature-card hidden lg:block')}>
                  {heroImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={heroImage} alt={`${clinic.name}`} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-between p-6">
                      <span className="text-[13px] font-medium text-ink/80">{clinic.emirate?.name || 'UAE'}</span>
                      <p className="text-[clamp(2.25rem,4vw,3.25rem)] font-light leading-none tracking-[-0.05em] text-ink">{clinic.city?.name || 'Dentist'}</p>
                    </div>
                  )}
                </div>
                {(treatments.length > 0 || dentists.length > 0 || insurances.length > 0) && (
                  <dl className="grid grid-cols-3 gap-2.5 md:gap-3">
                    {[
                      { label: 'Treatments', value: treatments.length, href: '#treatments' },
                      { label: 'Dentists', value: dentists.length, href: '#team' },
                      { label: 'Insurers', value: insurances.length, href: '#insurance' },
                    ].map((s) => (
                      <div key={s.label} className="rounded-[20px] border border-navy-100 bg-white p-4">
                        <dt className="text-[13px] font-medium text-navy-700">{s.label}</dt>
                        <dd className="kpi mt-2 text-[2rem] text-ink">
                          {s.value > 0 ? <a href={s.href} className="hover:underline">{s.value}</a> : <span className="text-navy-300">0</span>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 lg:px-6 lg:py-14">
        <div className="min-w-0 space-y-6">
          {/* Dashboard row: hours + location */}
          {(hours.length > 0 || clinic.address) && (
            <div className="grid gap-3 md:grid-cols-2">
              {hours.length > 0 && (
                <section aria-labelledby="hours" className="block-card-static p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h2 id="hours" className="module-label !text-base !text-ink"><Clock className="h-4 w-4" aria-hidden="true" /> Opening hours</h2>
                    {listedHours && <OpenNowPill hours={hours} compact />}
                  </div>
                  <HoursTable hours={hours} />
                  <p className="mt-3 text-xs text-navy-700">Hours from the clinic&apos;s listing; call ahead on public holidays.</p>
                </section>
              )}
              {clinic.address && (
                <section aria-labelledby="location" className="block-card-static flex flex-col p-6">
                  <h2 id="location" className="module-label !text-base !text-ink"><MapPin className="h-4 w-4" aria-hidden="true" /> Location</h2>
                  <div className="rule-grid relative mt-4 overflow-hidden rounded-[18px] bg-mist p-4">
                    <span className="grid size-10 place-items-center rounded-full bg-ink text-white shadow-elevated" aria-hidden="true"><MapPin className="h-4 w-4" /></span>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink">{clinic.address}</p>
                  </div>
                  {area && <p className="mt-3 text-sm leading-relaxed text-navy-700">{area.gettingThere}</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {mapsHref && (
                      <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="chip">
                        Open in Google Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </section>
              )}
            </div>
          )}

          <section aria-labelledby="about-clinic" className="block-card-static p-6 md:p-8">
            <p className="module-label"><span className="dot" aria-hidden="true" />Overview</p>
            <h2 id="about-clinic" className="heading-section mt-3">About the clinic</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-navy-800">{summary}</p>
            {clinic.claimed && clinic.description && (
              <div className="mt-6 rounded-[18px] bg-mist p-5">
                <h3 className="font-semibold text-ink">From the clinic</h3>
                <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-navy-800">{clinic.description}</p>
                <p className="mt-2 text-xs text-navy-700">Written by the clinic, which manages this profile.</p>
              </div>
            )}
            {area && (
              <p className="mt-4 rounded-[18px] bg-mist p-4 text-sm leading-relaxed text-navy-800">
                <span className="font-semibold text-ink">Getting to {area.name}: </span>{area.gettingThere}{' '}
                <Link prefetch={false} href={urls.dubaiArea(area.slug)} className="font-medium text-ink underline underline-offset-2">Dentists in {area.name}</Link>
              </p>
            )}
          </section>

          {treatments.length > 0 && (
            <section id="treatments" aria-labelledby="treatments-h" className="scroll-mt-24 block-card-static p-6 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="module-label"><span className="dot" aria-hidden="true" />{treatments.length} {props.treatmentSource === 'website' ? "named on the clinic's website" : 'listed'}{pricedTreatments.length ? ` · ${pricedTreatments.length} with clinic prices` : ''}</p>
                  <h2 id="treatments-h" className="heading-section mt-3">Treatments</h2>
                </div>
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {treatments.map((t) => {
                  const guide = serviceBySlug(canonicalTreatment(t.slug));
                  const localHref = clinic.emirate && clinic.city ? `/${clinic.emirate.slug}/${clinic.city.slug}/${canonicalTreatment(t.slug)}/` : null;
                  return (
                    <li key={t.slug} className="flex flex-col justify-between gap-3 rounded-[18px] border border-navy-100 bg-white p-4">
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink">{t.name}</span>
                        <span className={cn('mt-1.5 inline-block rounded-full px-2.5 py-1 text-[13px]', t.priceFrom ? 'bg-ember/10 font-medium text-ember-600' : 'bg-mist text-navy-700')}>
                          {t.priceFrom ? `From ${formatAed(t.priceFrom)}${t.priceTo ? ` to ${formatAed(t.priceTo)}` : ''} (clinic-listed)` : 'Price on request'}
                        </span>
                      </span>
                      {(guide || (localHref && clinic.city)) && (
                        <span className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium">
                          {guide && <Link prefetch={false} href={urls.service(guide.slug)} className="inline-flex min-h-6 items-center gap-1 text-ink underline underline-offset-2">Guide</Link>}
                          {localHref && clinic.city && <Link prefetch={false} href={localHref} className="inline-flex min-h-6 items-center gap-1 text-ink underline underline-offset-2">More in {clinic.city.name}</Link>}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {insurances.length > 0 && (
            <section id="insurance" aria-labelledby="insurance-h" className="scroll-mt-24 block-card-static p-6 md:p-8">
              <p className="module-label"><span className="dot" aria-hidden="true" />{insurances.length} insurers listed</p>
              <h2 id="insurance-h" className="heading-section mt-3">Insurance</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {insurances.map((i) => (
                  <li key={i.name}>
                    {i.slug && clinic.emirate ? (
                      <Link prefetch={false} href={`/insurance/${i.slug}/`} className="chip">{i.name}</Link>
                    ) : (
                      <span className="chip pointer-events-none">{i.name}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-navy-700">Insurers listed by the clinic. Your cover depends on your plan; the clinic can check before treatment.</p>
            </section>
          )}

          {dentists.length > 0 && (
            <section id="team" aria-labelledby="team-h" className="scroll-mt-24">
              <p className="module-label"><span className="dot" aria-hidden="true" />Team</p>
              <h2 id="team-h" className="heading-section mt-3">Dentists</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {dentists.map((d) => (
                  <li key={d.slug}>
                    <Link prefetch={false} href={`/dentist/${d.slug}/`} className="block-card group flex items-center gap-4 p-4">
                      <div className="size-16 shrink-0 overflow-hidden rounded-full bg-mist">
                        {d.photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={d.photoUrl} alt={d.name} width={64} height={64} loading="lazy" className="h-full w-full object-cover" />
                        ) : (
                          <div className="grid h-full w-full place-items-center"><Stethoscope className="h-6 w-6 text-navy-500" aria-hidden="true" /></div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-ink">{d.name}</p>
                        <p className="text-sm text-navy-700">{d.title || d.specializations[0] || 'Dentist'}</p>
                        {d.languages.length > 0 && <p className="mt-1 text-xs text-navy-700">Speaks {d.languages.join(', ')}</p>}
                      </div>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {images.length > 1 && (
            <section aria-labelledby="photos-h">
              <h2 id="photos-h" className="heading-section">Photos</h2>
              <div className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-3">
                {images.slice(0, 6).map((img, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={img.url} src={img.url} alt={img.alt || `${clinic.name} photo ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full rounded-[18px] border border-white/80 object-cover shadow-card" />
                ))}
              </div>
              <p className="mt-3 text-xs text-navy-700">Photos supplied by the clinic or from its public business listing.</p>
            </section>
          )}

          {clinic.rating && clinic.reviewCount ? (
            <section aria-labelledby="reviews-h" className="feature-card p-6 md:p-8">
              <span className="chip-label">Reviews summary</span>
              <h2 id="reviews-h" className="heading-section mt-4">Reviews</h2>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
                <div className="flex items-end gap-4">
                  <p className="kpi text-[4.5rem] text-ink">{clinic.rating.toFixed(1)}</p>
                  <div className="pb-2">
                    <Stars rating={clinic.rating} />
                    <p className="mt-1 text-sm text-ink">from {clinic.reviewCount.toLocaleString()} Google reviews</p>
                  </div>
                </div>
                {googleReviewsHref && (
                  <a href={googleReviewsHref} target="_blank" rel="noopener noreferrer nofollow" className="btn-ghost">Read reviews on Google <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
                )}
              </div>
              <p className="mt-4 text-[13px] text-ink/80">Rating and count as shown on Google. AppointPanda does not collect, filter or edit these reviews.</p>
            </section>
          ) : null}

          {faqs.length > 0 && (
            <section aria-labelledby="faq-h">
              <p className="module-label"><span className="dot" aria-hidden="true" />FAQ</p>
              <h2 id="faq-h" className="heading-section mt-3">Questions</h2>
              <div className="mt-5"><FaqList faqs={faqs} /></div>
            </section>
          )}

          {nearby.length > 0 && clinic.city && (
            <section aria-labelledby="nearby-h" className="glass-card p-5 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="module-label"><span className="dot" aria-hidden="true" />Nearby</p>
                  <h2 id="nearby-h" className="heading-section mt-3">Other dentists in {clinic.city.name}</h2>
                </div>
                {clinic.emirate && (
                  <Link prefetch={false} href={`/${clinic.emirate.slug}/${clinic.city.slug}/`} className="chip !bg-white hover:!bg-mist">All dentists in {clinic.city.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
                )}
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link prefetch={false} href={`/clinic/${n.slug}/`} className="block-card group flex h-full flex-col overflow-hidden p-1.5">
                      <span className="relative block aspect-[16/9] overflow-hidden rounded-[18px] bg-mist">
                        {n.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={n.imageUrl} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                        ) : (
                          <span className="rule-grid grid h-full w-full place-items-center text-2xl font-light text-navy-500" aria-hidden="true">{n.name.trim().charAt(0).toUpperCase()}</span>
                        )}
                      </span>
                      <span className="flex flex-1 items-end justify-between gap-3 p-3">
                        <span className="min-w-0">
                          <span className="block font-semibold leading-snug text-ink line-clamp-2">{n.name}</span>
                          {n.rating && n.reviewCount ? (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-[13px]"><Star className="h-3.5 w-3.5 fill-ember text-ember" aria-hidden="true" /> <span className="font-semibold text-ink">{n.rating.toFixed(1)}</span> <span className="text-navy-700">({n.reviewCount} Google)</span></span>
                          ) : null}
                        </span>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sticky booking rail */}
        <aside id="request" aria-label="Request an appointment" className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
          <div className="glass-card p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              {live ? (
                <AppointmentRequest clinicId={clinic.id} clinicName={clinic.name} clinicPhone={phone} clinicClaimed={clinic.claimed} closedDays={hours.filter((h) => h.closed).map((h) => h.day)} compact />
              ) : (
                <div className="text-sm leading-relaxed text-navy-800">
                  <p className="text-base font-semibold text-ink">Online requests coming soon to {clinic.emirate?.name}</p>
                  <p className="mt-2">AppointPanda currently takes appointment requests for Dubai clinics only. To book with {clinic.name}, contact the clinic directly.</p>
                  {phone && <a href={`tel:${phone}`} className="btn-ink mt-4 w-full"><Phone className="h-4 w-4" aria-hidden="true" /> Call {clinic.phone}</a>}
                  <Link prefetch={false} href="/dubai/" className="btn-ghost mt-2 w-full">Find a dentist in Dubai</Link>
                </div>
              )}
            </div>
            <div className="flex items-start gap-2 px-3 pb-1.5 pt-3 text-xs leading-relaxed text-navy-700">
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {clinic.claimed
                  ? 'This profile is managed by the clinic.'
                  : <>Work here? <Link prefetch={false} href="/claim-profile/" className="font-medium text-ink underline underline-offset-2">Claim this profile</Link> to keep its details up to date.</>}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile action bar: the request form sits below the profile on small screens */}
      {(live || phone || mapsHref) && (
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="mx-2 mb-2 flex gap-2 rounded-full border border-white/80 bg-white/90 p-1.5 shadow-portal backdrop-blur">
          {live && <a href="#request" className="btn-ink flex-1 !px-4">Request appointment</a>}
          {phone && <a href={`tel:${phone}`} className={cn('icon-btn shrink-0', !live && 'flex-1 !w-auto gap-2 px-4 text-sm font-medium')} aria-label={`Call ${clinic.name}`}><Phone className="h-4 w-4" aria-hidden="true" />{!live && 'Call'}</a>}
          {mapsHref && <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="icon-btn shrink-0" aria-label="Directions"><Navigation className="h-4 w-4" aria-hidden="true" /></a>}
        </div>
      </div>
      )}
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </PageLayout>
  );
}
