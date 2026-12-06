import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, BookOpen, Calculator, MapPin, Search, Stethoscope, X } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { GuideCta, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { LandingHero } from '@/components/conversion/GuideLanding';
import { LeadCaptureCard, MobileLeadBar } from '@/components/conversion/LeadCapture';
import { images, imageForService } from '@/content/images';
import { formatAed, hasLocalGuide, LOCAL_GUIDE_SERVICES, services, SITE_URL, toneClass, urls, type ServiceContent } from '@/content';
import { answerOf, headingOf } from '@/content/services';
import { breadcrumbSchema, SITE_ID } from '@/content/schema';
import { cn } from '@/lib/utils';

const GROUPS: { title: string; short: string; slugs: string[] }[] = [
  { title: 'Check-ups, X-rays and gum care', short: 'Check-ups', slugs: ['teeth-cleaning', 'dental-x-rays', 'gum-treatment', 'dental-fillings'] },
  { title: 'Children, urgent care and nervous patients', short: 'Kids and urgent', slugs: ['pediatric-dentistry', 'dental-sealants', 'emergency-dentist', 'sedation-dentistry'] },
  { title: 'Saving and repairing teeth', short: 'Repair', slugs: ['root-canal', 'dental-crowns', 'dental-bridges', 'tooth-extraction', 'wisdom-tooth-removal'] },
  { title: 'Replacing missing teeth', short: 'Missing teeth', slugs: ['dental-implants', 'all-on-4-implants', 'dentures'] },
  { title: 'Straightening teeth', short: 'Straightening', slugs: ['invisalign', 'braces'] },
  { title: 'Changing how your smile looks', short: 'Cosmetic', slugs: ['teeth-whitening', 'dental-bonding', 'veneers', 'hollywood-smile'] },
];

const bySlug = (slug: string) => services.find((s) => s.slug === slug);
const grouped = GROUPS.map((g) => ({ ...g, items: g.slugs.map(bySlug).filter(Boolean) as ServiceContent[] }));
// Any guide not placed in a group above still appears.
const ungrouped = services.filter((s) => !GROUPS.some((g) => g.slugs.includes(s.slug)));
if (ungrouped.length) grouped.push({ title: 'Other treatments', short: 'Other', slugs: [], items: ungrouped });
const ordered = grouped.flatMap((g) => g.items);

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Treatments', path: urls.services },
];

const DESCRIPTION = `Dental treatments and prices in Dubai: indicative AED ranges at private clinics for ${services.length} treatments, from a scale and polish to implants, Invisalign and veneers, with plain-language guides.`;
// Treatments with a Dubai guide (itemised prices, clinics and areas), in hub order.
const dubaiGuides = ordered.filter((s) => LOCAL_GUIDE_SERVICES.includes(s.slug) && hasLocalGuide(s.slug, 'dubai'));

// Price range bars on a log scale, so AED 250 and AED 100,000 both read.
const MIN_P = Math.min(...ordered.map((s) => s.price.from));
const MAX_P = Math.max(...ordered.map((s) => s.price.to));
const pos = (v: number) => ((Math.log(v) - Math.log(MIN_P)) / (Math.log(MAX_P) - Math.log(MIN_P))) * 100;

const haystack = (s: ServiceContent) => [s.name, headingOf(s), s.shortName, s.summary, ...(s.alternateName ?? [])].join(' ').toLowerCase();

export default function ServicesIndex() {
  const pageUrl = `${SITE_URL}${urls.services}`;
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const matches = useMemo(() => new Set(ordered.filter((s) => !q || haystack(s).includes(q)).map((s) => s.slug)), [q]);
  const visibleCount = grouped
    .filter((g) => !group || g.title === group)
    .reduce((n, g) => n + g.items.filter((s) => matches.has(s.slug)).length, 0);
  const filtering = !!q || !!group;

  return (
    <PageLayout>
      <SEOHead
        title="Dental Treatments & Prices in Dubai (AED Price Guide)"
        description={DESCRIPTION}
        canonical={urls.services}
        ogImage={`${SITE_URL}${images.chairWhite.src}`}
      />
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#webpage`,
            name: 'Dental treatments and prices in Dubai',
            description: DESCRIPTION,
            url: pageUrl,
            inLanguage: 'en-AE',
            isPartOf: { '@id': SITE_ID },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: ordered.length,
              itemListElement: ordered.map((s, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: headingOf(s),
                url: `${SITE_URL}${urls.service(s.slug)}`,
              })),
            },
          },
        ]}
      />

      <LandingHero
        crumbs={crumbs}
        label="Treatment guides"
        title="Dental treatments and prices in Dubai"
        answer={`At private clinics in Dubai, a scale and polish typically costs AED 250 to 800, a filling AED 250 to 900, a root canal AED 1,000 to 6,000 and a single implant with its crown AED 5,000 to 12,000. These are indicative ranges, not quotes. Each guide explains what the treatment involves, who it suits, how long it takes and what changes the price.`}
        price={{ label: 'Indicative prices in Dubai', from: MIN_P, to: MAX_P, unit: `across ${services.length} treatments`, note: 'Private clinics, not quotes. See the price list below.' }}
        facts={[
          { label: 'Guides', value: `${services.length} treatments explained`, href: '#treatments', icon: <BookOpen className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> },
          { label: 'Dubai guides', value: `${dubaiGuides.length} with itemised Dubai prices`, href: '#dubai-guides', icon: <MapPin className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> },
        ]}
        actions={(
          <>
            <a href="#treatments" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find your treatment</a>
            <a href="#prices" className="btn-ghost">Get prices <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </>
        )}
        links={(
          <>
            <Link prefetch={false} href="/tools/dental-cost-calculator/" className="inline-flex min-h-11 items-center gap-1.5 underline decoration-navy-200 underline-offset-4 hover:decoration-ink"><Calculator className="h-4 w-4" aria-hidden="true" /> Cost calculator</Link>
            <Link prefetch={false} href="/find-clinics/?near=me" className="inline-flex min-h-11 items-center gap-1.5 underline decoration-navy-200 underline-offset-4 hover:decoration-ink"><Stethoscope className="h-4 w-4" aria-hidden="true" /> Find a dentist near me</Link>
          </>
        )}
      />

      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
        <Section id="prices" eyebrow="Price list" title="Dental treatment prices in Dubai at a glance" className="!pt-4">
          <div className="block-card-static overflow-hidden">
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="px-5 pb-3 pt-5 text-left md:px-6">
                <span className="module-label"><span className="dot" aria-hidden="true" />Price dashboard</span>
                <span className="mt-1 block text-[17px] font-semibold tracking-[-0.01em] text-ink">Indicative private-clinic price ranges in Dubai</span>
              </caption>
              <thead className="max-md:sr-only">
                <tr className="border-y border-navy-100 bg-mist/70 text-[12.5px] font-medium text-navy-700">
                  <th scope="col" className="px-6 py-2.5 font-medium">Treatment</th>
                  <th scope="col" className="px-6 py-2.5 font-medium">Indicative range (AED)</th>
                  <th scope="col" className="px-6 py-2.5 font-medium">Priced</th>
                  <th scope="col" className="px-6 py-2.5 font-medium">Typical time</th>
                </tr>
              </thead>
              <tbody className="max-md:block max-md:space-y-2 max-md:px-3 max-md:pb-3">
                {ordered.map((s) => (
                  <tr key={s.slug} className="align-top max-md:block max-md:rounded-2xl max-md:border max-md:border-navy-100 max-md:p-4 md:border-b md:border-navy-100/70 md:last:border-0">
                    <th scope="row" className="font-medium max-md:block md:px-6 md:py-3.5">
                      <Link prefetch={false} href={urls.service(s.slug)} className="text-ink underline decoration-navy-200 underline-offset-2 hover:decoration-ink">{headingOf(s)}</Link>
                      {hasLocalGuide(s.slug, 'dubai') && (
                        <Link prefetch={false} href={urls.serviceEmirate('dubai', s.slug)} className="mt-1 flex items-center gap-1 text-[13px] font-normal text-navy-700 hover:text-ink hover:underline"><MapPin className="h-3 w-3" aria-hidden="true" />{headingOf(s)} prices and clinics in Dubai</Link>
                      )}
                    </th>
                    <td className="max-md:mt-2 max-md:block md:min-w-[220px] md:px-6 md:py-3.5">
                      <span className="font-semibold tabular-nums text-ink">{formatAed(s.price.from)} – {formatAed(s.price.to)}</span>
                      <span className="relative mt-2 block h-1.5 rounded-full bg-mist" aria-hidden="true">
                        <span className="absolute inset-y-0 rounded-full bg-gradient-to-r from-ember/40 to-ember" style={{ left: `${pos(s.price.from)}%`, width: `${Math.max(pos(s.price.to) - pos(s.price.from), 2)}%` }} />
                      </span>
                    </td>
                    <td className="text-navy-700 max-md:mt-2 max-md:block max-md:text-sm md:px-6 md:py-3.5">{s.price.unit}</td>
                    <td className="text-navy-700 max-md:mt-1 max-md:block max-md:text-sm md:px-6 md:py-3.5">{s.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="flex gap-2.5 border-t border-navy-100 bg-mist/50 px-5 py-4 text-sm leading-relaxed text-navy-700 md:px-6">
              <span className="dot mt-2" aria-hidden="true" />
              <span>Indicative ranges for private clinics in Dubai, not quotes. Each guide breaks the price down by type. Ask any clinic for a written, itemised quote.</span>
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link prefetch={false} href="/tools/dental-cost-calculator/" className="btn-ink"><Calculator className="h-4 w-4" /> Dental cost calculator</Link>
            <Link prefetch={false} href={urls.dubaiReasons} className="btn-ghost">Find care by reason for your visit</Link>
          </div>
        </Section>

        <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_380px]">
          <Section id="how-prices" eyebrow="About these prices" title="How to read dental prices in Dubai">
            <div className="prose-guide max-w-3xl">
              <p>
                Dubai has no fixed tariff for private dental treatment, so the same procedure can be quoted very differently from one clinic to the next. The ranges here are AppointPanda&apos;s indicative ranges for private clinics in Dubai. They are a starting point for comparing quotes, not a price any clinic has agreed to.
              </p>
              <p>
                Most of the gap between quotes comes from what is bundled: X-rays and scans, the material and lab used, temporary teeth, review visits and, for orthodontics, retainers. Whether the treating dentist is a specialist also matters. Cosmetic treatment such as whitening, veneers and a Hollywood smile is generally not covered by insurance; check-ups, fillings and root canals often are when your plan has a dental benefit.
              </p>
            </div>
          </Section>
          <div className="hidden pt-10 lg:block lg:pt-14">
            <LeadCaptureCard source="guide:services" topic="Not sure yet (treatments hub)" intro="Tell us your area and when suits you; a clinic or the AppointPanda team will call to help you choose." />
          </div>
        </div>

        {dubaiGuides.length > 0 && (
          <Section id="dubai-guides" eyebrow="Dubai guides" title="Prices, clinics and areas in Dubai by treatment">
            <p className="prose-guide mb-5 max-w-3xl">
              For these treatments, a separate Dubai guide has the full itemised price table, what quotes usually leave out, DHA and DHCC licensing, insurance and the Dubai areas where clinics are.
            </p>
            <div className="flex flex-wrap gap-2">
              {dubaiGuides.map((s) => (
                <Link prefetch={false} key={s.slug} href={urls.serviceEmirate('dubai', s.slug)} className="chip bg-white">
                  <MapPin className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> {headingOf(s)} in Dubai
                </Link>
              ))}
            </div>
          </Section>
        )}

        {/* Client-side finder: all cards are in the server HTML; filters only hide them */}
        <div id="treatments" className="sticky top-[84px] z-20 mt-6 scroll-mt-24">
          <div className="flex flex-col gap-3 rounded-[26px] border border-white/80 bg-white/75 p-2.5 shadow-elevated backdrop-blur-xl md:flex-row md:items-center">
            <label className="pill-input min-w-0 md:w-72 md:shrink-0">
              <Search className="h-4 w-4 shrink-0 text-navy-700" aria-hidden="true" />
              <span className="sr-only">Search treatments</span>
              <input
                type="search"
                enterKeyHint="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments"
                className="h-11 min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-navy-500 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="-mr-2 grid size-9 place-items-center rounded-full hover:bg-mist" aria-label="Clear search"><X className="h-4 w-4" /></button>
              )}
            </label>
            <div className="scrollbar-hide -mx-1 flex gap-1.5 overflow-x-auto px-1" role="group" aria-label="Filter by type of treatment">
              <button type="button" className="chip shrink-0" aria-pressed={!group} onClick={() => setGroup(null)}>All</button>
              {grouped.map((g) => (
                <button key={g.title} type="button" className="chip shrink-0" aria-pressed={group === g.title} onClick={() => setGroup(group === g.title ? null : g.title)} title={g.title}>{g.short}</button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{filtering ? `${visibleCount} treatments shown` : ''}</p>
        </div>

        {grouped.map((g) => {
          if (g.items.length === 0) return null;
          const hiddenGroup = (group && g.title !== group) || g.items.every((s) => !matches.has(s.slug));
          return (
            <Section key={g.title} title={g.title} className={cn(hiddenGroup && 'hidden')}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {g.items.map((s) => {
                  const img = imageForService(s.slug);
                  return (
                    <Link prefetch={false} key={s.slug} href={urls.service(s.slug)} className={cn('block-card group flex flex-col overflow-hidden', !matches.has(s.slug) && 'hidden')}>
                      <span className="relative m-1.5 mb-0 block aspect-[16/10] overflow-hidden rounded-[18px]">
                        <Image src={img.src} alt="" width={img.width} height={img.height} sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                        <span className="glass-card absolute left-2.5 top-2.5 !rounded-full px-3 py-1 text-[13px] font-semibold tabular-nums text-ink">From {formatAed(s.price.from)}</span>
                        <span aria-hidden="true" className={cn('absolute bottom-2.5 left-2.5 h-2 w-10 rounded-full ring-1 ring-white/80', toneClass[s.tone])} />
                      </span>
                      <span className="flex flex-1 flex-col px-5 pt-4">
                        <span className="block text-[20px] font-medium leading-snug tracking-[-0.02em] text-ink">{headingOf(s)}</span>
                        <span className="mt-2 text-sm leading-relaxed text-navy-800 line-clamp-3">{answerOf(s)}</span>
                      </span>
                      <span className="mt-4 flex items-center justify-between gap-3 border-t border-navy-100 px-5 py-3.5 text-[13px] text-navy-700">
                        <span className="line-clamp-1">{s.duration}</span>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </Section>
          );
        })}

        {filtering && visibleCount === 0 && (
          <div className="mt-8 rounded-[24px] border border-dashed border-navy-200 bg-white/70 p-6 text-[15px] text-navy-800">
            No treatment matches &ldquo;{query}&rdquo;.{' '}
            <button type="button" onClick={() => { setQuery(''); setGroup(null); }} className="font-semibold text-ink underline">Show all treatments</button>
          </div>
        )}
      </div>

      <GuideCta title="Not sure what you need?" text="A check-up is the right first step. Find a licensed clinic near you and book a consultation." href="/find-clinics/?near=me" cta="Find a dentist near me" />
      <MobileLeadBar source="guide:services" topic="Not sure yet (treatments hub)" label="Not sure where to start?" sub="Get matched with a Dubai clinic" />
    </PageLayout>
  );
}
