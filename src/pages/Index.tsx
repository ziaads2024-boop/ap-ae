'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ArrowRight, LocateFixed, MapPin, Search, ShieldCheck, Star, Receipt, MessageCircleQuestion } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { PageLayout } from '@/components/layout/PageLayout';
import { FaqList, JsonLd, PageImageCredits } from '@/components/guide/GuideBlocks';
import { images, imageForService } from '@/content/images';
import { emirates, services, toneClass, urls, formatAed, serviceBySlug, isLiveEmirate } from '@/content';
import { faqSchema, organizationSchema, websiteSchema } from '@/content/schema';
import { dubaiAreas, DUBAI_AREA_GROUPS, visitReasons } from '@/content/dubai';
import { cn } from '@/lib/utils';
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

const DUBAI_TREATMENTS = ['invisalign', 'pediatric-dentistry', 'root-canal', 'braces', 'veneers', 'teeth-whitening'];

interface IndexPageProps {
  pageData?: HomePageData | null;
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

  const reviewCount = pageData?.reviewCount || 0;
  const topClinics = (pageData?.topDentalClinics || []).slice(0, 6);

  return (
    <PageLayout>
      <SEOHead
        title="Dubai Dental Directory | AppointPanda"
        description="Compare Dubai dental clinics by area, treatment and insurance. See Google ratings, explore typical costs in AED and request an appointment."
        canonical="/"
      />
      <JsonLd data={[organizationSchema(), websiteSchema(), faqSchema(HOME_FAQS)]} />

      <section className="px-4 pt-5 sm:px-6 lg:pt-8" aria-labelledby="home-title">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white lg:grid-cols-[1.22fr_1fr]">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <h1 id="home-title" className="display max-w-[13ch] text-[clamp(2.75rem,6.2vw,5.25rem)] text-ink">Find a dentist in Dubai</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
              Compare dental clinics by neighbourhood and treatment. Check Google reviews, explore typical costs in AED, and request an appointment.
            </p>

            <form
              className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-emerald-900/10 bg-paper p-2 sm:mt-8"
              onSubmit={(e) => { e.preventDefault(); go(); }}
              role="search"
              aria-label="Find a dental clinic"
            >
              <div className="col-span-2 min-w-0 sm:col-span-1">
                <label htmlFor="home-treatment" className="sr-only">Reason for visit or treatment</label>
                <select id="home-treatment" value={what} onChange={(e) => setWhat(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-ink">
                  <option value="">Reason or treatment</option>
                  <optgroup label="Reason for visit">
                    {visitReasons.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}
                  </optgroup>
                  <optgroup label="Treatment">
                    {services.map((s) => <option key={s.slug} value={`t:${s.slug}`}>{s.name}</option>)}
                  </optgroup>
                </select>
              </div>
              <div className="col-span-2 min-w-0 sm:col-span-1">
                <label htmlFor="home-location" className="sr-only">Location</label>
                <select id="home-location" value={where} onChange={(e) => setWhere(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-ink">
                  <option value="">All of Dubai</option>
                  {dubaiAreas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                  <optgroup label="Other emirates">
                    {emirates.filter((e) => e.slug !== 'dubai').map((e) => <option key={e.slug} value={`e:${e.slug}`}>{e.name}</option>)}
                  </optgroup>
                </select>
              </div>
              <button type="button" onClick={() => go(true)} className="btn-ghost min-h-12 !rounded-xl !px-2">
                <LocateFixed className="h-4 w-4" /> Near me
              </button>
              <button type="submit" className="btn-ink min-h-12 !rounded-xl !px-2">
                <Search className="h-4 w-4" /> Find clinics
              </button>
            </form>

            <div className="mt-5 flex flex-wrap gap-2">
              {['toothache', 'checkup-and-cleaning', 'crooked-teeth', 'missing-tooth', 'broken-tooth', 'childs-first-visit'].map((slug) => {
                const r = visitReasons.find((x) => x.slug === slug)!;
                return (
                  <Link prefetch={false} key={slug} href={urls.dubaiReason(slug)} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-ink hover:border-primary hover:bg-tone-lime">
                    {r.label}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="relative hidden min-h-[420px] lg:block">
            <Image src={images.chairWhite.src} alt="" fill sizes="(min-width: 1280px) 520px, 44vw" className="object-cover object-center" />
            <Link prefetch={false} href="/verification-policy/" className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-semibold text-ink shadow-lg hover:text-primary">
              <ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden="true" />
              How to verify a dental clinic
              <ArrowRight className="ml-auto size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Honest trust strip */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <ul className="grid gap-3 md:grid-cols-3">
          <li className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-black/5">
            <ShieldCheck className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-ink">Licensing explained</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">Each emirate guide names the regulator (DHA, DoH or MOHAP) so you can check a dentist&apos;s licence yourself.</p>
            </div>
          </li>
          <li className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-black/5">
            <Star className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-ink">Ratings, unedited</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                {reviewCount > 0
                  ? `${reviewCount.toLocaleString()} Google reviews in our directory. Ratings and review counts are shown as reported.`
                  : 'Clinic ratings come from Google and are shown as reported. We never write or edit reviews.'}
              </p>
            </div>
          </li>
          <li className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-black/5">
            <Receipt className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-ink">Typical costs in AED</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">Indicative price ranges for every treatment guide, plus what pushes a quote up or down.</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="dubai-treatments">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="dubai-treatments" className="display text-[clamp(2.15rem,5vw,3.6rem)] text-ink">Dental treatments in Dubai</h2>
            <p className="mt-3 max-w-xl text-slate-600">Find Dubai clinics and check what’s included in a treatment quote.</p>
          </div>
          <Link prefetch={false} href="/tools/dental-cost-calculator/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">Estimate dental costs <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DUBAI_TREATMENTS.map((slug) => {
            const service = serviceBySlug(slug);
            if (!service) return null;
            return (
              <li key={slug}>
                <Link prefetch={false} href={urls.serviceEmirate('dubai', slug)} className="block-card flex h-full items-center justify-between gap-4 p-5 text-ink hover:text-primary">
                  <span className="font-semibold">{service.name} in Dubai</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Dubai areas (primary market) */}
      <section className="mx-auto max-w-6xl px-5 pb-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)] text-ink">Dentists across Dubai</h2>
          <Link prefetch={false} href={urls.emirate('dubai')} className="inline-flex items-center gap-1 text-sm font-semibold text-ink">Dubai guide <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DUBAI_AREA_GROUPS.map((group) => (
            <div key={group} className="rounded-3xl bg-white p-5 ring-1 ring-black/5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {dubaiAreas.filter((a) => a.group === group).map((a) => (
                  <li key={a.slug}>
                    <Link prefetch={false} href={urls.dubaiArea(a.slug)} className={cn('inline-block rounded-full px-3 py-1.5 text-sm font-medium text-ink', toneClass[a.tone])}>{a.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Treatments */}
      <section className="px-3 py-14 lg:px-6">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-ink px-6 py-14 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <span className="chip-label !bg-tone-lemon !text-ink">Treatment guides</span>
            <h2 className="display mt-5 text-[clamp(2.4rem,6vw,4.5rem)] text-white">Treatment guides and costs</h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <Link prefetch={false} key={s.slug} href={urls.service(s.slug)} className="group overflow-hidden rounded-3xl bg-white/[0.06] ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]">
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image src={imageForService(s.slug).src} alt="" width={imageForService(s.slug).width} height={imageForService(s.slug).height} sizes="(min-width: 1024px) 22vw, 50vw" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
                    <span className={cn('absolute left-3 top-3 size-3 rounded-full ring-2 ring-white', toneClass[s.tone])} aria-hidden="true" />
                  </span>
                  <span className="block p-5">
                    <span className="block font-semibold text-white">{s.name}</span>
                    <span className="mt-1 block text-sm text-zinc-400">From {formatAed(s.price.from)}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)] text-ink">How to compare dental clinics</h2>
        <ol className="mt-10 grid gap-3 md:grid-cols-3">
          {[
            { n: '01', t: 'Read the guide', d: 'Learn what the treatment involves, who it suits, the risks and the usual cost range in the UAE.', tone: 'lemon' },
            { n: '02', t: 'Compare clinics', d: 'Filter by emirate, treatment or your location and check each clinic\'s Google rating and licence.', tone: 'sky' },
            { n: '03', t: 'Ask the right questions', d: 'Every guide ends with questions to ask, so you get an itemised quote and a clear plan.', tone: 'blush' },
          ].map((step) => (
            <li key={step.n} className={cn('rounded-3xl p-7', toneClass[step.tone])}>
              <span className="display text-6xl text-ink">{step.n}</span>
              <p className="mt-4 text-lg font-semibold text-ink">{step.t}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{step.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Real clinics, only when the directory returned them */}
      {topClinics.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)] text-ink">Most-reviewed clinics</h2>
            <Link prefetch={false} href="/find-clinics/" className="inline-flex items-center gap-1 text-sm font-semibold text-ink">All clinics <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-zinc-500">Listings are ordered by their number of Google reviews.</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {topClinics.map((c) => (
              <li key={c.id}>
                <Link prefetch={false} href={`/clinic/${c.slug}/`} className="block-card block overflow-hidden">
                  <div className="aspect-[16/9] bg-paper">
                    {c.coverImageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.coverImageUrl} alt={`${c.name}`} loading="lazy" width={480} height={270} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="p-5">
                    <p className="font-semibold leading-snug text-ink line-clamp-2">{c.name}</p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-zinc-500">
                      <MapPin className="h-3.5 w-3.5" /> {[c.cityName, c.stateName].filter(Boolean).join(', ') || 'UAE'}
                    </p>
                    {c.rating > 0 && (
                      <p className="mt-2 flex items-center gap-1 text-sm">
                        <Star className="h-3.5 w-3.5 fill-ink" /> <span className="font-semibold">{c.rating.toFixed(1)}</span>
                        <span className="text-zinc-500">({c.reviewCount.toLocaleString()} Google reviews)</span>
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Before you book */}
      <section className="px-3 py-10 lg:px-6">
        <div className="mx-auto grid max-w-[1400px] gap-8 rounded-[2rem] bg-tone-sky px-6 py-14 lg:grid-cols-[1fr_1.2fr] lg:px-14">
          <div>
            <MessageCircleQuestion className="h-8 w-8 text-ink" />
            <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4rem)] text-ink">Five questions for any clinic</h2>
            <p className="mt-4 text-ink/75">Ask these at your first consultation, whatever the treatment.</p>
          </div>
          <ol className="space-y-3">
            {[
              'Who will treat me, and what are their qualifications for this treatment?',
              'Can I have an itemised quote in writing, including X-rays and follow-ups?',
              'What are the alternatives, including doing nothing for now?',
              'Do you bill my insurer directly, and do you need pre-approval?',
              'What happens, and what does it cost, if something needs redoing?',
            ].map((q, i) => (
              <li key={q} className="flex gap-4 rounded-2xl bg-white p-5">
                <span className="display text-3xl text-primary">{i + 1}</span>
                <span className="text-[15px] font-medium leading-snug text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-10">
        <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)] text-ink">Frequently asked questions</h2>
        <div className="mt-8"><FaqList faqs={HOME_FAQS} /></div>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <PageImageCredits images={[images.chairWhite, ...services.map((s) => imageForService(s.slug))]} />
      </div>

      {/* Closing CTA */}
      <section className="px-3 py-10 lg:px-6">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-tone-lime px-6 py-16 text-center lg:py-24">
          <h2 className="display mx-auto text-[clamp(2.6rem,6vw,5.5rem)] text-ink">Browse dental clinics near you</h2>
          <p className="mx-auto mt-4 max-w-md text-ink/75">Use your location to see licensed clinics closest to you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link prefetch={false} href="/find-clinics/?near=me" className="btn-ink"><LocateFixed className="h-4 w-4" /> Dentists near me</Link>
            <Link prefetch={false} href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
