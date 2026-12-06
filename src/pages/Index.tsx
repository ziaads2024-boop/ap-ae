'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ArrowUpRight, LocateFixed, MapPin, Search, ShieldCheck, Star, Receipt, MessageCircleQuestion, Stethoscope, PhoneCall, ListChecks } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { PageLayout } from '@/components/layout/PageLayout';
import { FaqList, JsonLd } from '@/components/guide/GuideBlocks';
import { images, imageForService } from '@/content/images';
import { emirates, services, urls, formatAed, serviceBySlug, isLiveEmirate } from '@/content';
import { faqSchema, organizationSchema, websiteSchema } from '@/content/schema';
import { dubaiAreas, DUBAI_AREA_GROUPS, visitReasons } from '@/content/dubai';
import type { HomePageData } from '../../pages/index';
import { DubaiMap } from '@/components/map/DubaiMap';

const HOME_FAQS = [
  {
    q: 'How does AppointPanda choose which clinics to list?',
    a: 'We list dental clinics operating in the UAE and show the licensing authority for each emirate so you can check a clinic yourself. Being listed is not a recommendation. Our verification policy explains what a "verified" label means.',
  },
  {
    q: 'Are the prices on AppointPanda quotes?',
    a: 'No. Treatment guides show indicative AED ranges for private clinics so you know what to expect. Only the clinic can give you a price, after examining you. Ask for an itemised quote in writing.',
  },
  {
    q: 'Where do the ratings come from?',
    a: 'Ratings and review counts on clinic listings come from Google and are shown as reported. We do not write, buy or edit reviews.',
  },
  {
    q: 'Will my insurance cover dental treatment?',
    a: 'It depends on your plan. Basic mandatory plans in the UAE usually cover little routine dental care; employer plans often add a dental benefit with an annual limit. Each emirate guide explains the basics, and the clinic can check cover with your insurer.',
  },
  {
    q: 'What should I do in a dental emergency?',
    a: 'Call a dental clinic and describe the problem; many keep same-day slots. If swelling spreads towards your eye or neck, you have difficulty breathing or swallowing, or there was a serious injury, call 998 or go to a hospital emergency department.',
  },
];

// Dubai area + treatment pairs with the most search demand (Search Console)
const LOCAL_PICKS: [string, string][] = [
  ['jumeirah-beach-residence', 'veneers'],
  ['mirdif', 'invisalign'],
  ['downtown-dubai', 'dental-implants'],
  ['palm-jumeirah', 'veneers'],
  ['dubai-marina', 'teeth-whitening'],
  ['umm-suqeim', 'pediatric-dentistry'],
];

// Treatments shown with a photo; every other guide is linked in the compact list below
const FEATURED_TREATMENTS = ['dental-implants', 'invisalign', 'veneers', 'teeth-whitening', 'braces', 'root-canal', 'emergency-dentist', 'hollywood-smile'];

const QUICK_REASONS = ['toothache', 'checkup-and-cleaning', 'crooked-teeth', 'missing-tooth', 'broken-tooth', 'childs-first-visit'];

interface IndexPageProps {
  pageData?: HomePageData | null;
}

const selectClass =
  'h-12 w-full appearance-none rounded-full border border-navy-100 bg-white pl-5 pr-11 text-[15px] font-medium text-ink transition-colors hover:border-navy-200 focus-visible:border-navy-300 md:h-[3.25rem]';

function SelectChevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 text-navy-500 md:bottom-[1.125rem]">
      <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Module header used across the home page: light H2, optional pill action. */
function ModuleHead({ label, title, action }: { label: string; title: string; action?: { href: string; text: string } }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="module-label"><span className="dot" aria-hidden="true" />{label}</p>
        <h2 className="heading-section mt-3">{title}</h2>
      </div>
      {action && (
        <Link prefetch={false} href={action.href} className="chip !bg-white hover:!bg-mist">
          {action.text} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default function IndexPage({ pageData }: IndexPageProps) {
  const router = useRouter();
  const [where, setWhere] = useState('');
  const [what, setWhat] = useState('');

  const go = (near = false) => {
    const params = new URLSearchParams();
    if (where.startsWith('e:')) params.set('emirate', where.slice(2));
    else if (where) params.set('area', where);
    if (what.startsWith('t:')) params.set('specialty', what.slice(2));
    else if (what) params.set('reason', what);
    if (near) params.set('near', 'me');
    const qs = params.toString();
    router.push(`/find-clinics/${qs ? `?${qs}` : ''}`);
  };

  const clinicCount = pageData?.clinicCount || 0;
  const reviewCount = pageData?.reviewCount || 0;
  const topClinics = (pageData?.topDentalClinics || []).slice(0, 6);
  // Per-area counts for the Dubai map (areas whose listings are mixed show no figure;
  // the total counts every listed clinic, as on the Dubai hub)
  const areaCounts = pageData?.dubaiAreaCounts;
  const areaTotal = dubaiAreas.reduce((n, a) => n + (areaCounts?.[a.slug] || 0), 0);

  const featured = FEATURED_TREATMENTS.map((slug) => services.find((s) => s.slug === slug)).filter((s): s is (typeof services)[number] => Boolean(s));
  const moreTreatments = services.filter((s) => !FEATURED_TREATMENTS.includes(s.slug));

  return (
    <PageLayout>
      <SEOHead
        title="AppointPanda: Book a Dentist in Dubai Online"
        description="Find a licensed dentist in Dubai by area, reason for visit or insurance. Compare Google ratings and clinic-listed prices, read plain-language treatment guides and request an appointment."
        canonical="/"
      />
      <JsonLd data={[organizationSchema(), websiteSchema(), faqSchema(HOME_FAQS)]} />

      {/* Hero: search first */}
      <section className="px-3 pt-6 lg:px-6 lg:pt-10">
        <div className="mx-auto max-w-[1320px] px-2 lg:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-2" aria-label="What you will find here">
              <li><span className="chip-label">Dubai dental directory</span></li>
              <li className="hidden sm:block"><span className="chip-label !pl-3 before:!hidden">Treatment guides</span></li>
              <li className="hidden sm:block"><span className="chip-label !pl-3 before:!hidden">Costs in AED</span></li>
            </ul>
            <span className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white md:inline-flex">
              <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" /> Live in Dubai
            </span>
          </div>
          <h1 className="mt-6 max-w-[15ch] text-[clamp(2.75rem,8.4vw,7.5rem)] font-light leading-[0.98] tracking-[-0.055em] text-ink md:mt-8 lg:font-extralight">
            Find a Dubai dentist <span className="text-navy-700">you can trust.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-navy-800 md:mt-6 md:text-lg">
            Compare licensed clinics near you, understand the treatment before you go, and know what it usually costs in AED.
          </p>
        </div>

        {/* Portal panel: search module + feature card */}
        <div className="glass-card mx-auto mt-8 max-w-[1320px] p-2.5 md:mt-12 md:p-3">
          <div className="grid gap-2.5 lg:grid-cols-[1.35fr_0.65fr] md:gap-3">
            <div className="rounded-[22px] border border-navy-100 bg-white p-4 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-white" aria-hidden="true"><Search className="h-4 w-4" /></span>
                  Find a dental clinic
                </p>
                <span className="segmented hidden sm:inline-flex" aria-hidden="true">
                  <span className="is-active">Dubai</span>
                  <span>Other emirates soon</span>
                </span>
              </div>
              <form
                className="mt-5 grid gap-2.5 md:grid-cols-2"
                onSubmit={(e) => { e.preventDefault(); go(); }}
                role="search"
                aria-label="Find a dental clinic"
              >
                <label className="relative block">
                  <span className="mb-1.5 block px-2 text-[13px] font-medium text-navy-700">Reason or treatment</span>
                  <select value={what} onChange={(e) => setWhat(e.target.value)} className={selectClass}>
                    <option value="">Any reason</option>
                    <optgroup label="Reason for visit">
                      {visitReasons.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}
                    </optgroup>
                    <optgroup label="Treatment">
                      {services.map((s) => <option key={s.slug} value={`t:${s.slug}`}>{s.name}</option>)}
                    </optgroup>
                  </select>
                  <SelectChevron />
                </label>
                <label className="relative block">
                  <span className="mb-1.5 block px-2 text-[13px] font-medium text-navy-700">Area</span>
                  <select value={where} onChange={(e) => setWhere(e.target.value)} className={selectClass}>
                    <option value="">All of Dubai</option>
                    {dubaiAreas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                    <optgroup label="Other emirates">
                      {emirates.filter((e) => e.slug !== 'dubai').map((e) => <option key={e.slug} value={`e:${e.slug}`}>{e.name}</option>)}
                    </optgroup>
                  </select>
                  <SelectChevron />
                </label>
                <div className="grid grid-cols-[auto_1fr] gap-2.5 md:col-span-2">
                  <button type="button" onClick={() => go(true)} className="btn-ghost h-12 !bg-mist !border-transparent hover:!bg-navy-100 md:h-[3.25rem]">
                    <LocateFixed className="h-4 w-4" aria-hidden="true" /> Near me
                  </button>
                  <button type="submit" className="btn-ink h-12 whitespace-nowrap text-base md:h-[3.25rem]">
                    <Search className="h-4 w-4" aria-hidden="true" /> <span>Search<span className="hidden sm:inline">&nbsp;clinics</span></span>
                  </button>
                </div>
              </form>

              <div className="mt-6 border-t border-navy-100 pt-5">
                <p className="module-label"><span className="dot" aria-hidden="true" />Common reasons</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {QUICK_REASONS.map((slug) => {
                    const r = visitReasons.find((x) => x.slug === slug);
                    if (!r) return null;
                    return (
                      <li key={slug}>
                        <Link prefetch={false} href={urls.dubaiReason(slug)} className="chip">
                          {r.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Feature card with photo (photo on desktop only, so it never delays the mobile hero) */}
            <div aria-hidden="true" className="feature-card hidden min-h-[420px] p-3 lg:flex lg:flex-col">
              <div className="flex items-center justify-between px-2 pt-1">
                <span className="text-[13px] font-medium text-ink/80">Dental regulators</span>
                <span className="grid size-8 place-items-center rounded-full bg-white/60 text-ink"><ShieldCheck className="h-4 w-4" /></span>
              </div>
              <p className="px-2 pt-2 text-[2.5rem] font-light leading-none tracking-[-0.05em] text-ink">DHA · DoH · MOHAP</p>
              <div className="relative mt-4 flex-1 overflow-hidden rounded-[20px]">
                <Image src={images.chairWhite.src} alt="" width={images.chairWhite.width} height={images.chairWhite.height} sizes="400px" priority className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-full bg-white/85 py-1.5 pl-4 pr-1.5 backdrop-blur">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-ink"><Star className="h-4 w-4 fill-ember text-ember" /> Google ratings</span>
                  <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-white">shown as reported</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust strip: factual statements only */}
          <section aria-label="How AppointPanda works with information" className="mt-2.5 md:mt-3">
            <ul className="grid gap-2.5 md:grid-cols-3 md:gap-3">
              {[
                { icon: ShieldCheck, t: 'Licensing explained', d: 'Each emirate guide names the regulator (DHA, DoH or MOHAP) so you can check a dentist’s licence yourself.' },
                {
                  icon: Star,
                  t: 'Ratings, unedited',
                  d: reviewCount > 0
                    ? `Google ratings and review counts for ${clinicCount.toLocaleString()} listed clinics, shown as reported.`
                    : 'Clinic ratings come from Google and are shown as reported. We never write or edit reviews.',
                },
                { icon: Receipt, t: 'Costs in AED, as a guide', d: 'Indicative price ranges for every treatment guide, plus what pushes a quote up or down.' },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-4 rounded-[22px] border border-navy-100 bg-white p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Icon className="h-[18px] w-[18px]" /></span>
                  <div>
                    <p className="font-semibold text-ink">{t}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-navy-700">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      {/* Treatments */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 md:py-24 lg:px-9">
        <ModuleHead label="Treatment guides" title="Understand it before you book it" action={{ href: urls.services, text: 'All treatments' }} />
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {featured.map((s) => {
            const img = imageForService(s.slug);
            return (
              <li key={s.slug}>
                <Link prefetch={false} href={urls.service(s.slug)} className="block-card group flex h-full flex-col overflow-hidden p-1.5">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-mist">
                    <Image src={img.src} alt="" width={img.width} height={img.height} sizes="(min-width: 1024px) 300px, 46vw" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  </span>
                  <span className="flex flex-1 items-end justify-between gap-3 p-3 md:p-4">
                    <span>
                      <span className="block font-semibold leading-snug text-ink">{s.name}</span>
                      <span className="mt-1 block text-sm text-navy-700">From {formatAed(s.price.from)}</span>
                    </span>
                    <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white sm:grid" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {moreTreatments.length > 0 && (
          <div className="block-card-static mt-3 p-5 md:p-7">
            <h3 className="module-label !text-ink"><span className="dot" aria-hidden="true" />More treatment guides</h3>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {moreTreatments.map((s) => (
                <li key={s.slug} className="border-b border-navy-100/80 last:border-0 sm:[&:nth-last-child(-n+2)]:border-0 lg:[&:nth-last-child(-n+3)]:border-0">
                  <Link prefetch={false} href={urls.service(s.slug)} className="group flex min-h-12 items-center justify-between gap-3 py-2 text-[15px]">
                    <span className="font-medium text-ink group-hover:underline group-hover:underline-offset-2">{s.name}</span>
                    <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 text-[13px] text-navy-700">from {formatAed(s.price.from)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Dubai areas (primary market) */}
      <section className="px-3 lg:px-6">
        <div className="glass-card mx-auto max-w-[1320px] px-5 py-12 md:py-14 lg:px-12">
          <ModuleHead label="Areas" title="Dentists across Dubai" action={{ href: urls.emirate('dubai'), text: 'Dubai guide' }} />
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
            <div className="rounded-[26px] border border-white/80 bg-white/60 p-2.5 shadow-card lg:sticky lg:top-24">
              <DubaiMap
                size="full"
                areas={dubaiAreas.map((a) => ({ slug: a.slug, name: a.name, shortName: a.shortName, group: a.group, count: a.mixedAssignments ? null : areaCounts?.[a.slug] ?? null }))}
                label="Map of Dubai areas with dental clinic counts"
              />
            </div>
            <div>
              {areaTotal > 0 && (
                <p className="mb-5 flex items-end gap-3">
                  <span className="kpi text-[3rem] tabular-nums text-ink">{areaTotal.toLocaleString('en-GB')}</span>
                  <span className="pb-1 text-sm leading-snug text-navy-700">dental clinics listed<br />across {dubaiAreas.length} Dubai areas</span>
                </p>
              )}
              <div className="divide-y divide-navy-100 overflow-hidden rounded-[24px] border border-navy-100 bg-white">
                {DUBAI_AREA_GROUPS.map((group) => {
                  const inGroup = dubaiAreas.filter((a) => a.group === group);
                  const groupCount = inGroup.reduce((n, a) => n + (a.mixedAssignments ? 0 : areaCounts?.[a.slug] || 0), 0);
                  return (
                    <div key={group} className="p-4 sm:px-5">
                      <h3 className="flex items-center justify-between gap-3 text-sm font-semibold text-ink">
                        <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-navy-500" aria-hidden="true" /> {group}</span>
                        {groupCount > 0 && <span className="text-[13px] font-medium tabular-nums text-navy-700">{groupCount} clinics</span>}
                      </h3>
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {inGroup.map((a) => {
                          const n = a.mixedAssignments ? undefined : areaCounts?.[a.slug];
                          return (
                            <li key={a.slug}>
                              <Link prefetch={false} href={urls.dubaiArea(a.slug)} className="chip !min-h-11 !px-3.5 !py-1.5 hover:!bg-ink hover:!text-white">
                                {a.name}
                                {n ? <span className="text-[12px] tabular-nums opacity-70">{n}</span> : null}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-[24px] border border-navy-100 bg-white p-5 md:p-7">
            <h3 className="text-xl font-normal tracking-[-0.03em] text-ink">Popular in Dubai</h3>
            <p className="mt-1 max-w-2xl text-[15px] text-navy-700">What people search for most, by area: clinics, clinic-listed prices and what to expect locally.</p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {LOCAL_PICKS.map(([a, s]) => {
                const service = serviceBySlug(s);
                const area = dubaiAreas.find((x) => x.slug === a);
                if (!service || !area) return null;
                return (
                  <li key={`${a}-${s}`}>
                    <Link prefetch={false} href={urls.dubaiAreaService(a, s)} className="group flex items-center justify-between gap-4 rounded-[18px] bg-mist p-4 transition-colors hover:bg-navy-100">
                      <span>
                        <span className="flex items-center gap-2 font-semibold text-ink"><span className="dot" aria-hidden="true" />{service.shortName} in {area.name}</span>
                        <span className="mt-0.5 block pl-3.5 text-sm text-navy-700">Typically from {formatAed(service.price.from)}</span>
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Real clinics, only when the directory returned them */}
      {topClinics.length > 0 && (
        <section id="clinics" className="mx-auto max-w-[1320px] scroll-mt-24 px-5 py-16 md:py-24 lg:px-9">
          <ModuleHead label="Clinics" title="Most-reviewed clinics" action={{ href: '/find-clinics/', text: 'All clinics' }} />
          <p className="mt-3 max-w-2xl text-[15px] text-navy-700">Sorted by number of Google reviews. This is not a ranking of quality or a recommendation.</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {topClinics.map((c) => (
              <li key={c.id}>
                <Link prefetch={false} href={`/clinic/${c.slug}/`} className="block-card group flex h-full flex-col overflow-hidden p-1.5">
                  <div className="aspect-[16/9] overflow-hidden rounded-[18px] bg-mist">
                    {c.coverImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.coverImageUrl} alt={`${c.name}`} loading="lazy" width={480} height={270} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-navy-300" aria-hidden="true"><Stethoscope className="h-8 w-8" /></span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-semibold leading-snug text-ink line-clamp-2">{c.name}</p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-navy-700">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {[c.cityName, c.stateName].filter(Boolean).join(', ') || 'UAE'}
                    </p>
                    {c.rating > 0 && (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-sm">
                        <Star className="h-4 w-4 fill-ember text-ember" aria-hidden="true" /> <span className="font-semibold text-ink">{c.rating.toFixed(1)}</span>
                        <span className="text-navy-700">({c.reviewCount.toLocaleString()} Google reviews)</span>
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* How appointment requests work */}
      <section className={topClinics.length > 0 ? 'px-3 lg:px-6' : 'px-3 pt-16 lg:px-6 md:pt-24'}>
        <div className="mx-auto max-w-[1320px] rounded-[32px] border border-navy-100 bg-white px-5 py-12 shadow-card md:py-16 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="chip-label !bg-mist">How requests work</span>
              <h2 className="heading-section mt-4">From search to a confirmed time</h2>
            </div>
            <span className="segmented" aria-hidden="true">
              <span className="is-active">Search</span><span>Compare</span><span>Request</span>
            </span>
          </div>
          <ol className="mt-10 grid gap-3 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy-100">
            {[
              { icon: Search, t: 'Search', d: 'Choose an area and a reason for your visit or a treatment, then compare listed clinics nearby.' },
              { icon: ListChecks, t: 'Compare', d: 'Open clinic profiles to see treatments, opening hours, insurance and Google ratings. Read the treatment guide to know what to ask.' },
              { icon: PhoneCall, t: 'Send a request', d: 'Pick a preferred day and time of day. The clinic, or our team if the clinic is not on AppointPanda yet, calls you to agree a time.' },
            ].map(({ icon: Icon, t, d }, i) => (
              <li key={t} className={i === 0 ? 'rounded-[22px] bg-mist p-6 md:rounded-none md:bg-transparent md:py-2 md:pl-0 md:pr-8' : 'rounded-[22px] bg-mist p-6 md:rounded-none md:bg-transparent md:px-8 md:py-2'}>
                <div className="flex items-center gap-3">
                  <span className="grid h-8 min-w-12 place-items-center rounded-full bg-ink px-3 text-sm font-medium text-white" aria-hidden="true">0{i + 1}</span>
                  <span className="grid size-8 place-items-center rounded-full bg-white text-ink ring-1 ring-navy-100 md:bg-mist md:ring-0" aria-hidden="true"><Icon className="h-4 w-4" /></span>
                </div>
                <h3 className="mt-6 text-2xl font-normal tracking-[-0.03em] text-ink"><span className="sr-only">Step {i + 1}: </span>{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-navy-100 pt-8">
            <Link prefetch={false} href="/find-clinics/?near=me" className="btn-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Dentists near me</Link>
            <Link prefetch={false} href="/how-it-works/" className="btn-ghost">How AppointPanda works</Link>
          </div>
        </div>
      </section>

      {/* Before you book */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 md:py-24 lg:px-9">
        <div className="grid gap-3 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="feature-card flex flex-col justify-between p-7 md:p-9">
            <span className="grid size-11 place-items-center rounded-full bg-white/70 text-ink" aria-hidden="true"><MessageCircleQuestion className="h-5 w-5" /></span>
            <div className="mt-16">
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.04] tracking-[-0.045em] text-ink">Five questions for any clinic</h2>
              <p className="mt-4 max-w-md text-[17px] text-navy-800">Ask these at your first consultation, whatever the treatment.</p>
            </div>
          </div>
          <ol className="divide-y divide-navy-100 rounded-[28px] border border-navy-100 bg-white shadow-card">
            {[
              'Who will treat me, and what are their qualifications for this treatment?',
              'Can I have an itemised quote in writing, including X-rays and follow-ups?',
              'What are the alternatives, including doing nothing for now?',
              'Do you bill my insurer directly, and do you need pre-approval?',
              'What happens, and what does it cost, if something needs redoing?',
            ].map((q, i) => (
              <li key={q} className="flex items-center gap-4 p-5 md:px-7">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-sm font-medium text-ink" aria-hidden="true">{i + 1}</span>
                <span className="text-[16px] font-medium leading-snug text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-16 md:pb-24">
        <p className="module-label"><span className="dot" aria-hidden="true" />FAQ</p>
        <h2 className="heading-section mt-3">Questions, answered</h2>
        <div className="mt-8"><FaqList faqs={HOME_FAQS} /></div>
      </section>

      {/* Other emirates: not live yet (compact, Dubai is the live market) */}
      <section className="mx-auto max-w-[1320px] px-5 pb-6 lg:px-9">
        <div className="flex flex-col gap-5 rounded-[24px] border border-navy-100 bg-white/80 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-ink"><span className="dot !bg-navy-300" aria-hidden="true" />Coming soon to other emirates</h2>
            <p className="mt-1 text-[15px] text-navy-700">We are live in Dubai and launching across the other emirates next. Guides and listings are available for information.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e) => (
              <li key={e.slug}>
                <Link prefetch={false} href={urls.emirate(e.slug)} className="chip">
                  {e.name} <span className="text-navy-500" lang="ar">{e.nameAr}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
      </div>

      {/* Closing CTA */}
      <section className="px-3 py-10 lg:px-6">
        <div className="feature-card mx-auto max-w-[1320px] px-6 py-14 text-center lg:py-20">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.0] tracking-[-0.055em] text-ink lg:font-extralight">Find your dentist in Dubai.</h2>
          <p className="mx-auto mt-5 max-w-md text-[17px] text-navy-800">Use your location to see licensed clinics closest to you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <Link prefetch={false} href="/find-clinics/?near=me" className="btn-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Dentists near me</Link>
            <Link prefetch={false} href="/find-clinics/" className="btn-ghost">Browse all clinics</Link>
          </div>
          <p className="mt-6 text-[15px] text-navy-800">
            Run a clinic? <Link prefetch={false} href="/list-your-practice/" className="font-semibold text-ink underline underline-offset-2">List your clinic</Link>
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
