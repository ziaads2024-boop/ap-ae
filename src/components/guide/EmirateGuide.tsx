import Link from 'next/link';
import { ArrowRight, Building2, LocateFixed, MapPin, MapPinned, ShieldCheck, Car } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { DubaiMap } from '@/components/map/DubaiMap';
import { LocationHero } from '@/components/location/LocationHero';
import { StatTiles } from '@/components/location/StatTiles';
import { emirateBySlug, hasLocalGuide, serviceBySlug, services, urls, type EmirateContent, SITE_URL } from '@/content';
import { breadcrumbSchema, clinicListSchema, emiratePageSchema, faqSchema } from '@/content/schema';
import {
  BulletList, ClinicList, FaqList, GuideCta, GuideHero, JsonLd, LinkTiles, Section,
  type ClinicSummary,
} from './GuideBlocks';
import { imageForEmirate, imageForService } from '@/content/images';
import { headingOf } from '@/content/services';

/** Area + treatment pages with the most Dubai search demand (Search Console). */
const MOST_SEARCHED: [string, string][] = [
  ['jumeirah-beach-residence', 'veneers'], ['palm-jumeirah', 'veneers'], ['mirdif', 'invisalign'], ['umm-suqeim', 'veneers'],
  ['dubai-marina', 'veneers'], ['palm-jumeirah', 'invisalign'], ['mirdif', 'dental-implants'], ['al-warqa', 'veneers'],
  ['palm-jumeirah', 'root-canal'], ['jumeirah', 'invisalign'], ['bur-dubai', 'veneers'], ['al-warqa', 'root-canal'],
];
import { dubaiAreas, dubaiHub, DUBAI_AREA_GROUPS, visitReasons } from '@/content/dubai';

export interface CityLink {
  name: string;
  slug: string;
}

/** Keep the title within a search result once " | AppointPanda" is added. */
function hubTitle(metaTitle: string): string {
  if (metaTitle.length <= 50) return metaTitle;
  const head = metaTitle.split(':')[0];
  return `${head}: Compare Licensed Clinics`.length <= 50 ? `${head}: Compare Licensed Clinics` : head;
}

export function EmirateGuide({ emirate, clinics, cities, areaCounts }: { emirate: EmirateContent; clinics: ClinicSummary[]; cities: CityLink[]; areaCounts?: Record<string, number> }) {
  const path = urls.emirate(emirate.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Emirates', path: urls.emirates },
    { name: emirate.name, path },
  ];
  const localGuides = services.filter((s) => hasLocalGuide(s.slug, emirate.slug));
  const otherServices = services.filter((s) => !hasLocalGuide(s.slug, emirate.slug));
  const neighbours = emirate.neighbours.map(emirateBySlug).filter(Boolean) as EmirateContent[];
  const heroImage = imageForEmirate(emirate.slug);

  // Dubai is the live market: its hub leads with the live clinic total and
  // targets "dentist in Dubai" / "dental clinic Dubai". Other emirates keep
  // their hand-written copy until they launch.
  const isDubai = emirate.slug === 'dubai';
  const counted = isDubai && areaCounts ? dubaiAreas.filter((a) => (areaCounts[a.slug] || 0) > 0) : [];
  const total = counted.reduce((sum, a) => sum + (areaCounts?.[a.slug] || 0), 0);
  const topAreas = counted
    .filter((a) => !a.mixedAssignments)
    .sort((a, b) => (areaCounts![b.slug] || 0) - (areaCounts![a.slug] || 0))
    .slice(0, 3);
  const listNames = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names.join(''));
  const pageTitle = isDubai
    ? total ? `Dentists in Dubai: ${total} Dental Clinics by Area` : 'Dentists & Dental Clinics in Dubai by Area'
    : hubTitle(emirate.metaTitle);
  const pageDescription = isDubai
    ? `${total ? `${total} dental clinics listed across ${dubaiAreas.length} Dubai areas. ` : ''}Compare Google ratings, Friday and late hours and typical AED prices, check a DHA licence, and request an appointment.`
    : emirate.metaDescription;
  const answer = isDubai && total
    ? `AppointPanda lists ${total} dental clinics across ${dubaiAreas.length} Dubai areas, with the most in ${listNames(topAreas.map((a) => `${a.name} (${areaCounts![a.slug]})`))}. ${emirate.summary}`
    : emirate.summary;
  const faqs = isDubai
    ? [
        ...(total
          ? [{
              q: 'How many dental clinics are there in Dubai?',
              a: `AppointPanda lists ${total} dental clinics across ${dubaiAreas.length} Dubai areas. ${listNames(topAreas.map((a) => a.name))} have the most. Each area page shows its own count, opening hours and Google ratings.`,
            }]
          : []),
        ...dubaiHub.faqs,
      ]
    : emirate.faqs;
  const groupTotal = (group: string) =>
    dubaiAreas.filter((a) => a.group === group && !a.mixedAssignments).reduce((sum, a) => sum + (areaCounts?.[a.slug] || 0), 0);

  return (
    <PageLayout>
      <SEOHead title={pageTitle} description={pageDescription} canonical={path} ogImage={`${SITE_URL}${heroImage.src}`} />
      <JsonLd
        data={[
          emiratePageSchema(emirate, heroImage),
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          clinicListSchema(`Dental clinics in ${emirate.name}`, clinics),
        ]}
      />

      {isDubai ? (
        <LocationHero
          crumbs={crumbs}
          label={`${emirate.nameAr} · ${emirate.regulator.short}`}
          title={<>Dentists and dental clinics{' '}<br />in Dubai</>}
          answer={answer}
          actions={(
            <>
              <Link prefetch={false} href={`/find-clinics/?emirate=${emirate.slug}&near=me`} className="btn-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Find a dentist near me</Link>
              <a href={localGuides.length ? '#treatments' : urls.services} className="btn-ghost">Browse by treatment <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              <Link prefetch={false} href={`/find-clinics/?emirate=${emirate.slug}`} className="btn-ghost">Browse clinics in {emirate.name}</Link>
            </>
          )}
          wideVisual
          visualLabel={total ? `${total} clinics · ${dubaiAreas.length} areas` : `${dubaiAreas.length} Dubai areas`}
          visual={(
            <DubaiMap
              size="full"
              areas={dubaiAreas.map((a) => ({ slug: a.slug, name: a.name, shortName: a.shortName, group: a.group, count: a.mixedAssignments ? null : areaCounts?.[a.slug] ?? null }))}
              label="Map of Dubai areas with dental clinic counts"
            />
          )}
          stats={(
            <StatTiles
              items={[
                ...(total ? [{ label: 'Dental clinics listed', value: total.toLocaleString('en-GB'), note: 'across Dubai', feature: true, icon: <Building2 className="h-4 w-4" /> }] : []),
                { label: 'Dubai areas covered', value: String(dubaiAreas.length), note: `in ${DUBAI_AREA_GROUPS.length} districts`, icon: <MapPinned className="h-4 w-4" /> },
                ...(topAreas[0] ? [{ label: 'Most clinics in one area', value: String(areaCounts![topAreas[0].slug]), note: topAreas[0].name, share: { n: areaCounts![topAreas[0].slug], of: total }, icon: <MapPin className="h-4 w-4" /> }] : []),
                { label: 'Licensing', value: emirate.regulator.short, note: emirate.regulator.name, icon: <ShieldCheck className="h-4 w-4" /> },
              ]}
              footnote={total ? 'Live counts of the dental clinics listed on AppointPanda in each area.' : undefined}
            />
          )}
        />
      ) : (
        <GuideHero
          tone={emirate.tone}
          crumbs={crumbs}
          label={`${emirate.nameAr} · ${emirate.regulator.short}`}
          title={<>Dentists in{' '}<br />{emirate.name}</>}
          answer={answer}
          image={heroImage}
          badge={{ label: 'Licensing', value: emirate.regulator.name }}
        >
          <Link prefetch={false} href={`/find-clinics/?emirate=${emirate.slug}`} className="btn-ink">Browse clinics in {emirate.name} <ArrowRight className="h-4 w-4" /></Link>
          <Link prefetch={false} href={`/find-clinics/?emirate=${emirate.slug}&near=me`} className="btn-ghost"><LocateFixed className="h-4 w-4" /> Near me</Link>
        </GuideHero>
      )}

      <div className={isDubai ? 'mx-auto max-w-[1320px] px-5 lg:px-9' : 'mx-auto max-w-5xl px-5'}>
        <Section id="overview" eyebrow="Overview" title={`Finding a dentist in ${emirate.name}`}>
          <div className={isDubai ? 'glass-card p-6 sm:p-8' : undefined}>
            <div className="prose-guide max-w-3xl">
              {(isDubai ? dubaiHub.intro : emirate.intro).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </Section>

        {emirate.slug === 'dubai' && (
          <>
            <Section id="dubai-areas" eyebrow="Dubai areas" title="Find a dentist by area">
              {areaCounts && Object.keys(areaCounts).length > 0 && (
                <p className="mb-6 max-w-3xl text-[15px] leading-relaxed text-navy-700">
                  All {dubaiAreas.length} Dubai areas we cover, grouped by district. Figures are the dental clinics currently listed in each area. You can also see{' '}
                  <Link prefetch={false} href="/clinics/" className="font-semibold text-ink underline">all dental clinics in Dubai, A–Z</Link>.
                </p>
              )}
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {DUBAI_AREA_GROUPS.map((group) => {
                  const inGroup = dubaiAreas.filter((a) => a.group === group);
                  const maxInGroup = Math.max(1, ...inGroup.map((a) => (a.mixedAssignments ? 0 : areaCounts?.[a.slug] || 0)));
                  return (
                    <div key={group} className="block-card-static p-5">
                      <h3 className="flex items-baseline justify-between gap-3 border-b border-navy-100 pb-3">
                        <span className="text-[15px] font-medium text-ink">{group}</span>
                        {areaCounts && groupTotal(group) > 0 && <span className="text-[13px] font-medium tabular-nums text-navy-700">{groupTotal(group)} clinics</span>}
                      </h3>
                      <ul className="mt-2">
                        {inGroup.map((a) => {
                          const n = areaCounts && !a.mixedAssignments ? areaCounts[a.slug] : undefined;
                          return (
                            <li key={a.slug}>
                              <Link prefetch={false} href={urls.dubaiArea(a.slug)} className="group flex min-h-11 items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-mist">
                                <span className="min-w-0 flex-1">{a.name}</span>
                                {n !== undefined && (
                                  <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-navy-100 sm:block" aria-hidden="true">
                                    <span className="block h-full rounded-full bg-ember" style={{ width: `${Math.round((n / maxInGroup) * 100)}%` }} />
                                  </span>
                                )}
                                <span className="flex w-20 items-center justify-end gap-2 text-xs font-normal tabular-nums text-navy-700">
                                  {n !== undefined && `${n} clinic${n === 1 ? '' : 's'}`}
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </Section>
            <Section id="reasons" eyebrow="Why are you visiting?" title="Start with your reason">
              <div className="flex flex-wrap gap-2">
                {visitReasons.map((r) => (
                  <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="chip !bg-white hover:!bg-mist">{r.label}</Link>
                ))}
              </div>
            </Section>
          </>
        )}

        <Section id="licensing" eyebrow="Licensing" title="Who licenses dentists here">
          <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
            <div className="rounded-[24px] bg-ink p-7 text-white">
              <span className="grid size-11 place-items-center rounded-full bg-white/10" aria-hidden="true"><ShieldCheck className="h-5 w-5 text-ember" /></span>
              <p className="display mt-4 text-5xl">{emirate.regulator.short}</p>
              <p className="mt-1 text-sm text-navy-200">{emirate.regulator.name}</p>
            </div>
            <div className="block-card-static p-7">
              <p className="text-[15px] leading-relaxed text-navy-800">{emirate.regulator.note}</p>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink">{emirate.regulator.checkLicence}</p>
              {isDubai && (
                <>
                  <h3 className="mt-5 font-semibold text-ink">How to check a dentist&apos;s licence in Dubai</h3>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-navy-800">
                    {dubaiHub.licenceSteps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </>
              )}
              <Link prefetch={false} href="/verification-policy/" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink underline">
                How AppointPanda checks listings
              </Link>
            </div>
          </div>
        </Section>

        <Section id="insurance" eyebrow="Insurance" title="What insurance usually covers">
          <div className="block-card-static p-7">
            <BulletList items={emirate.insurance} tone={emirate.tone} />
            <p className="mt-4 text-sm text-navy-700">Policies differ. Ask the clinic to confirm cover with your insurer before treatment.</p>
          </div>
        </Section>

        <Section id="areas" eyebrow={isDubai ? 'Getting there' : 'Neighbourhoods'} title={isDubai ? 'Getting to a dentist in Dubai' : `Where to find clinics in ${emirate.name}`}>
          <div className={isDubai ? 'hidden' : 'grid gap-3 sm:grid-cols-2'}>
            {(isDubai ? [] : emirate.areas).map((a) => (
              <div key={a.name} className="rounded-2xl border border-black/10 bg-white p-5">
                <h3 className="font-semibold text-ink">{a.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">{a.note}</p>
              </div>
            ))}
          </div>
          <div className={`${isDubai ? '' : 'mt-4 '}flex gap-4 rounded-[24px] border border-white/80 bg-tone-sand p-6 text-[15px] leading-relaxed text-ink`}>
            <span className="icon-btn shrink-0 !bg-white" aria-hidden="true"><Car className="h-5 w-5" /></span> <span className="self-center">{emirate.gettingThere}</span>
          </div>
          {cities.length > 0 && emirate.slug !== 'dubai' && (
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">Browse by area</h3>
              <div className="flex flex-wrap gap-2">
                {cities.map((c) => (
                  <Link prefetch={false} key={c.slug} href={`/${emirate.slug}/${c.slug}/`} className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm font-medium text-ink hover:border-ink">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Section>

        {localGuides.length > 0 && (
          <Section id="treatments" eyebrow="Local treatment guides" title={`Treatments in ${emirate.name}`}>
            <LinkTiles
              columns={4}
              links={localGuides.map((s) => ({ href: urls.serviceEmirate(emirate.slug, s.slug), title: `${headingOf(s)} in ${emirate.name}`, tone: s.tone, image: imageForService(s.slug) }))}
            />
            {otherServices.length > 0 && (
              <p className="mt-4 text-sm text-zinc-600">
                Also see our general guides to{' '}
                {otherServices.map((s, i) => (
                  <span key={s.slug}>
                    {i > 0 && (i === otherServices.length - 1 ? ' and ' : ', ')}
                    <Link prefetch={false} href={urls.service(s.slug)} className="font-medium text-ink underline">{s.name.toLowerCase()}</Link>
                  </span>
                ))}.
              </p>
            )}
            {isDubai && (
              <nav aria-labelledby="most-searched" className="glass-card mt-5 p-5 sm:p-6">
                <p id="most-searched" className="module-label mb-3"><span className="dot" aria-hidden="true" />Most searched in Dubai</p>
                <ul className="flex flex-wrap gap-2">
                  {MOST_SEARCHED.map(([a, sv]) => {
                    const area = dubaiAreas.find((x) => x.slug === a);
                    const service = serviceBySlug(sv);
                    if (!area || !service) return null;
                    return (
                      <li key={`${a}/${sv}`}>
                        <Link prefetch={false} href={urls.dubaiAreaService(a, sv)} className="chip">{service.name} in {area.name}</Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </Section>
        )}

        <Section id="tips" eyebrow="Practical tips" title="Before you book">
          <ol className="grid gap-3 md:grid-cols-3">
            {emirate.tips.map((tip, i) => (
              <li key={tip} className="block-card-static p-6">
                <span className="kpi text-[2.25rem] text-navy-300">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-800">{tip}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="clinics" eyebrow="Clinics" title={`Dental clinics in ${emirate.name}`}>
          <ClinicList
            clinics={clinics}
            emptyText={`Live listings for ${emirate.name} are not available right now.`}
            moreHref={`/find-clinics/?emirate=${emirate.slug}`}
          />
          {isDubai && (
            <p className="mt-4 text-sm text-zinc-600">
              <Link prefetch={false} href="/clinics/" className="font-semibold text-ink underline">All dental clinics in Dubai, A–Z</Link>, grouped by area.
            </p>
          )}
        </Section>

        <Section id="faq" eyebrow="FAQ" title={isDubai ? 'Dentists in Dubai: common questions' : 'Common questions'}>
          <FaqList faqs={faqs} />
        </Section>

        {neighbours.length > 0 && (
          <Section eyebrow="Nearby" title="Neighbouring emirates">
            <LinkTiles links={neighbours.map((n) => ({ href: urls.emirate(n.slug), title: `Dentists in ${n.name}`, text: n.summary, tone: n.tone, image: imageForEmirate(n.slug) }))} />
          </Section>
        )}

      </div>

      <GuideCta
        title={`Find your dentist in ${emirate.name}`}
        text="Filter by area, treatment and insurance, then contact the clinic directly."
        href={`/find-clinics/?emirate=${emirate.slug}`}
        cta="Browse clinics"
      />
    </PageLayout>
  );
}
