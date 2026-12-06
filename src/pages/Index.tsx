'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ArrowRight, LocateFixed, MapPin, Search, ShieldCheck, Star, Receipt, MessageCircleQuestion, Stethoscope, PhoneCall, ListChecks } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { PageLayout } from '@/components/layout/PageLayout';
import { FaqList, JsonLd, PageImageCredits } from '@/components/guide/GuideBlocks';
import { images, imageForService } from '@/content/images';
import { emirates, services, urls, formatAed, serviceBySlug, isLiveEmirate } from '@/content';
import { faqSchema, organizationSchema, websiteSchema } from '@/content/schema';
import { dubaiAreas, DUBAI_AREA_GROUPS, visitReasons } from '@/content/dubai';
import type { HomePageData } from '../../pages/index';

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
  'h-12 w-full appearance-none rounded-xl border border-navy-100 bg-paper pl-4 pr-10 text-[15px] font-medium text-ink transition-colors hover:border-navy-200 focus-visible:border-brand-700 md:h-[3.25rem]';

function SelectChevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute bottom-4 right-3.5 h-4 w-4 text-navy-500 md:bottom-[1.125rem]">
      <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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

  const featured = FEATURED_TREATMENTS.map((slug) => services.find((s) => s.slug === slug)).filter((s): s is (typeof services)[number] => Boolean(s));
  const moreTreatments = services.filter((s) => !FEATURED_TREATMENTS.includes(s.slug));

  return (
    <PageLayout>
      <SEOHead
        title="Find a Dentist in Dubai | AppointPanda"
        description="Find a licensed dentist in Dubai by area, reason for visit or insurance. Compare Google ratings and clinic-listed prices, read plain-language treatment guides and request an appointment."
        canonical="/"
      />
      <JsonLd data={[organizationSchema(), websiteSchema(), faqSchema(HOME_FAQS)]} />

      {/* Hero: search first */}
      <section className="px-3 pt-4 lg:px-6">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-tone-lemon px-5 pb-8 pt-8 sm:px-8 md:pb-12 md:pt-14 lg:px-14 lg:pb-14 lg:pt-16">
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="chip-label">Dubai dental directory</span>
              <h1 className="display mt-4 text-[clamp(2.35rem,6.2vw,4.6rem)] text-ink md:mt-5">
                Find a Dubai dentist <span className="text-brand-700">you can trust.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80 md:mt-5 md:text-lg">
                Compare licensed clinics near you, understand the treatment before you go, and know what it usually costs in AED.
              </p>

              <form
                className="mt-6 grid gap-2 rounded-2xl bg-white p-2.5 shadow-[0_18px_40px_-18px_rgba(31,29,51,0.35)] ring-1 ring-navy-100 md:mt-8 md:grid-cols-2 md:gap-2.5 md:p-3"
                onSubmit={(e) => { e.preventDefault(); go(); }}
                role="search"
                aria-label="Find a dental clinic"
              >
                <label className="relative block">
                  <span className="mb-1 block px-1 text-xs font-semibold text-navy-700">Reason or treatment</span>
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
                  <span className="mb-1 block px-1 text-xs font-semibold text-navy-700">Area</span>
                  <select value={where} onChange={(e) => setWhere(e.target.value)} className={selectClass}>
                    <option value="">All of Dubai</option>
                    {dubaiAreas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                    <optgroup label="Other emirates">
                      {emirates.filter((e) => e.slug !== 'dubai').map((e) => <option key={e.slug} value={`e:${e.slug}`}>{e.name}</option>)}
                    </optgroup>
                  </select>
                  <SelectChevron />
                </label>
                <div className="grid grid-cols-[auto_1fr] gap-2 md:col-span-2 md:gap-2.5">
                  <button type="button" onClick={() => go(true)} className="btn-ghost h-12 !rounded-xl !px-4 md:h-[3.25rem]">
                    <LocateFixed className="h-4 w-4" aria-hidden="true" /> Near me
                  </button>
                  <button type="submit" className="btn-ink h-12 whitespace-nowrap !rounded-xl text-base md:h-[3.25rem]">
                    <Search className="h-4 w-4" aria-hidden="true" /> Search<span className="hidden sm:inline">&nbsp;clinics</span>
                  </button>
                </div>
              </form>

              <div className="mt-5">
                <p className="text-xs font-semibold text-navy-700">Common reasons</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {QUICK_REASONS.map((slug) => {
                    const r = visitReasons.find((x) => x.slug === slug);
                    if (!r) return null;
                    return (
                      <li key={slug}>
                        <Link prefetch={false} href={urls.dubaiReason(slug)} className="inline-flex min-h-11 items-center rounded-full border border-brand-700/15 bg-white/70 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand-700/40 hover:bg-white">
                          {r.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Photo (desktop only, so it never delays the mobile hero) */}
            <div aria-hidden="true" className="relative hidden lg:block">
              <div className="relative ml-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(31,29,51,0.45)]">
                <Image src={images.chairWhite.src} alt="" width={images.chairWhite.width} height={images.chairWhite.height} sizes="420px" priority className="h-full w-full object-cover" />
              </div>
              <div className="absolute -left-2 bottom-10 w-60 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-16px_rgba(31,29,51,0.35)]">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><ShieldCheck className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">Dental regulators</p>
                    <p className="text-sm font-semibold text-ink">DHA · DoH · MOHAP</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-2 top-10 rounded-2xl bg-ink px-4 py-3 text-white shadow-[0_18px_40px_-16px_rgba(31,29,51,0.5)]">
                <p className="flex items-center gap-1.5 text-sm font-semibold"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> Google ratings</p>
                <p className="text-xs text-navy-200">shown as reported</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip: factual statements only */}
      <section aria-label="How AppointPanda works with information" className="mx-auto max-w-6xl px-5 pt-10 md:pt-12">
        <ul className="grid gap-6 rounded-3xl border border-navy-100 bg-white p-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy-100 md:p-2">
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
            <li key={t} className="flex gap-4 md:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700" aria-hidden="true"><Icon className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold text-ink">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-navy-700">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Treatments */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">Treatment guides</p>
            <h2 className="heading-section mt-2">Understand it before you book it</h2>
          </div>
          <Link prefetch={false} href={urls.services} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">All treatments <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {featured.map((s) => {
            const img = imageForService(s.slug);
            return (
              <li key={s.slug}>
                <Link prefetch={false} href={urls.service(s.slug)} className="block-card group block h-full overflow-hidden">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-brand-50">
                    <Image src={img.src} alt="" width={img.width} height={img.height} sizes="(min-width: 1024px) 270px, 46vw" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  </span>
                  <span className="block p-4 md:p-5">
                    <span className="block font-semibold leading-snug text-ink">{s.name}</span>
                    <span className="mt-1 block text-sm text-navy-700">From {formatAed(s.price.from)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {moreTreatments.length > 0 && (
          <div className="mt-6 rounded-3xl bg-white p-5 ring-1 ring-navy-100 md:p-6">
            <h3 className="text-sm font-semibold text-ink">More treatment guides</h3>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {moreTreatments.map((s) => (
                <li key={s.slug} className="border-b border-navy-100/70 last:border-0 sm:[&:nth-last-child(-n+2)]:border-0 lg:[&:nth-last-child(-n+3)]:border-0">
                  <Link prefetch={false} href={urls.service(s.slug)} className="group flex min-h-12 items-center justify-between gap-3 py-2 text-[15px]">
                    <span className="font-medium text-ink group-hover:text-brand-800">{s.name}</span>
                    <span className="shrink-0 text-sm text-navy-500">from {formatAed(s.price.from)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Dubai areas (primary market) */}
      <section className="px-3 lg:px-6">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-white px-5 py-14 ring-1 ring-navy-100 md:py-16 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">Areas</p>
                <h2 className="heading-section mt-2">Dentists across Dubai</h2>
              </div>
              <Link prefetch={false} href={urls.emirate('dubai')} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">Dubai guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {DUBAI_AREA_GROUPS.map((group) => (
                <div key={group}>
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-500">
                    <MapPin className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" /> {group}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {dubaiAreas.filter((a) => a.group === group).map((a) => (
                      <li key={a.slug}>
                        <Link prefetch={false} href={urls.dubaiArea(a.slug)} className="chip !bg-paper hover:!bg-white">{a.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-navy-100 pt-10">
              <h3 className="text-lg font-semibold text-ink">Popular in Dubai</h3>
              <p className="mt-1 max-w-2xl text-sm text-navy-700">What people search for most, by area: clinics, clinic-listed prices and what to expect locally.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {LOCAL_PICKS.map(([a, s]) => {
                  const service = serviceBySlug(s);
                  const area = dubaiAreas.find((x) => x.slug === a);
                  if (!service || !area) return null;
                  return (
                    <li key={`${a}-${s}`}>
                      <Link prefetch={false} href={urls.dubaiAreaService(a, s)} className="block-card group flex items-center justify-between gap-4 !bg-paper p-5">
                        <span>
                          <span className="block font-semibold text-ink">{service.shortName} in {area.name}</span>
                          <span className="block text-sm text-navy-700">Typically from {formatAed(service.price.from)}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand-700 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Real clinics, only when the directory returned them */}
      {topClinics.length > 0 && (
        <section id="clinics" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">Clinics</p>
              <h2 className="heading-section mt-2">Most-reviewed clinics</h2>
            </div>
            <Link prefetch={false} href="/find-clinics/" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">All clinics <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-navy-700">Sorted by number of Google reviews. This is not a ranking of quality or a recommendation.</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {topClinics.map((c) => (
              <li key={c.id}>
                <Link prefetch={false} href={`/clinic/${c.slug}/`} className="block-card group block h-full overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden bg-brand-50">
                    {c.coverImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.coverImageUrl} alt={`${c.name}`} loading="lazy" width={480} height={270} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-brand-600" aria-hidden="true"><Stethoscope className="h-8 w-8" /></span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="font-semibold leading-snug text-ink line-clamp-2">{c.name}</p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-navy-700">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {[c.cityName, c.stateName].filter(Boolean).join(', ') || 'UAE'}
                    </p>
                    {c.rating > 0 && (
                      <p className="mt-3 flex items-center gap-1.5 text-sm">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" /> <span className="font-semibold text-ink">{c.rating.toFixed(1)}</span>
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
      <section className={topClinics.length > 0 ? 'px-3 lg:px-6' : 'px-3 pt-14 lg:px-6 md:pt-20'}>
        <div className="bg-ink mx-auto max-w-[1400px] rounded-[2rem] px-6 py-14 text-white md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <span className="chip-label">How requests work</span>
            <h2 className="heading-section mt-4 !text-white">From search to a confirmed time</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { icon: Search, t: 'Search', d: 'Choose an area and a reason for your visit or a treatment, then compare listed clinics nearby.' },
                { icon: ListChecks, t: 'Compare', d: 'Open clinic profiles to see treatments, opening hours, insurance and Google ratings. Read the treatment guide to know what to ask.' },
                { icon: PhoneCall, t: 'Send a request', d: 'Pick a preferred day and time of day. The clinic, or our team if the clinic is not on AppointPanda yet, calls you to agree a time.' },
              ].map(({ icon: Icon, t, d }, i) => (
                <li key={t} className="rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-brand-500 text-sm font-semibold text-ink" aria-hidden="true">{i + 1}</span>
                    <Icon className="h-5 w-5 text-brand-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white"><span className="sr-only">Step {i + 1}: </span>{t}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-navy-200">{d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link prefetch={false} href="/find-clinics/?near=me" className="btn-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Dentists near me</Link>
              <Link prefetch={false} href="/how-it-works/" className="btn-ghost">How AppointPanda works</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Before you book */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <span className="grid size-12 place-items-center rounded-2xl bg-tone-sky text-ink" aria-hidden="true"><MessageCircleQuestion className="h-6 w-6" /></span>
            <h2 className="heading-section mt-5">Five questions for any clinic</h2>
            <p className="mt-4 max-w-md text-navy-700">Ask these at your first consultation, whatever the treatment.</p>
          </div>
          <ol className="divide-y divide-navy-100 rounded-3xl border border-navy-100 bg-white">
            {[
              'Who will treat me, and what are their qualifications for this treatment?',
              'Can I have an itemised quote in writing, including X-rays and follow-ups?',
              'What are the alternatives, including doing nothing for now?',
              'Do you bill my insurer directly, and do you need pre-approval?',
              'What happens, and what does it cost, if something needs redoing?',
            ].map((q, i) => (
              <li key={q} className="flex gap-4 p-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-brand-800" aria-hidden="true">{i + 1}</span>
                <span className="text-[15px] font-medium leading-snug text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-14 md:pb-20">
        <h2 className="heading-section">Questions, answered</h2>
        <div className="mt-8"><FaqList faqs={HOME_FAQS} /></div>
      </section>

      {/* Other emirates: not live yet (compact, Dubai is the live market) */}
      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="rounded-3xl bg-tone-sand p-6">
          <h2 className="text-base font-semibold text-ink">Coming soon to other emirates</h2>
          <p className="mt-1 text-sm text-navy-700">We are live in Dubai and launching across the other emirates next. Guides and listings are available for information.</p>
          <ul className="mt-4 flex flex-wrap gap-2">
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

      <div className="mx-auto max-w-6xl px-5">
        <PageImageCredits images={[images.chairWhite, ...featured.map((s) => imageForService(s.slug))]} />
      </div>

      {/* Closing CTA */}
      <section className="px-3 py-10 lg:px-6">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-tone-lemon px-6 py-14 text-center lg:py-20">
          <h2 className="display mx-auto max-w-2xl text-[clamp(2.1rem,5vw,3.75rem)] text-ink">Find your dentist in Dubai.</h2>
          <p className="mx-auto mt-4 max-w-md text-ink/80">Use your location to see licensed clinics closest to you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link prefetch={false} href="/find-clinics/?near=me" className="btn-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Dentists near me</Link>
            <Link prefetch={false} href="/find-clinics/" className="btn-ghost">Browse all clinics</Link>
          </div>
          <p className="mt-6 text-sm text-ink/80">
            Run a clinic? <Link prefetch={false} href="/list-your-practice/" className="font-semibold text-brand-800 underline underline-offset-2">List your clinic</Link>
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
