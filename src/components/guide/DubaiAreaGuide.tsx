import Link from 'next/link';
import { ArrowRight, LocateFixed, ShieldCheck, TrainFront } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { ClinicResults } from '@/components/search/ClinicResults';
import { emirateBySlug, formatAed, hasLocalGuide, serviceBySlug, services, SITE_URL, urls } from '@/content';
import { MIN_AREA_CLINICS_TO_INDEX, neighboursOf, visitReasons, type DubaiArea } from '@/content/dubai';
import { breadcrumbSchema, faqSchema } from '@/content/schema';
import { imageForService } from '@/content/images';
import type { AreaData, AreaStats, LateClinic } from '@/lib/dubaiData';
import { FaqList, GuideCta, GuideHero, JsonLd, LinkTiles, PageImageCredits, Section } from './GuideBlocks';
import { clip, fitTitle } from '@/lib/metaText';
import { areaServiceNote } from '@/content/areaService';

/** Area name for titles: drop the ", Dubai" when the name already says Dubai. */
const withCity = (name: string) => (/dubai/i.test(name) || name.length > 34 ? name : `${name}, Dubai`);

/**
 * Title and description. The live clinic count goes in the title where it fits
 * (directories that rank for "dentist <area>" lead with a count); the
 * description adds the Friday figure and the area's own summary.
 */
export function areaMeta(area: DubaiArea, stats?: AreaStats | null) {
  const names = [area.name, ...(area.shortName ? [area.shortName] : [])];
  const n = stats?.clinicCount || 0;
  const candidates = [
    ...(n ? names.map((x) => `Dentists in ${withCity(x)}: ${n} Dental Clinic${n === 1 ? '' : 's'}`) : []),
    ...names.map((x) => `Dentists & Dental Clinics in ${withCity(x)}`),
  ];
  const title = candidates.find((t) => t.length <= 52) || `Dentists in ${area.shortName || area.name}`;
  const lead = n
    ? `${n} dental clinic${n === 1 ? '' : 's'} listed in ${withCity(area.name)}${stats && stats.withHours >= 3 ? `, ${stats.openFriday} open on Friday` : ''}.`
    : `Dentists and dental clinics in ${withCity(area.name)}.`;
  return {
    title,
    description: clip(`${lead} Compare Google ratings and hours, and request a time. ${area.summary}`),
  };
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const formatAsOf = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** One factual sentence built only from live figures. */
export function areaFactSentence(areaName: string, s: AreaStats): string {
  const parts = [`${plural(s.clinicCount, 'dental clinic')} ${s.clinicCount === 1 ? 'is' : 'are'} listed in ${areaName}.`];
  if (s.withHours >= 3) {
    parts.push(`Of the ${s.withHours} that list opening hours, ${s.openFriday} open on Friday, ${s.openSaturday} on Saturday and ${s.openLate} stay open after 9 pm on at least one day.`);
  }
  if (s.medianRating !== null && s.ratedCount >= 3) {
    parts.push(`The median Google rating is ${s.medianRating.toFixed(1)} across ${s.totalReviews.toLocaleString('en-GB')} reviews.`);
  }
  return parts.join(' ');
}

/** Compact facts grid; every number comes from the live listings. */
export function AreaFacts({ areaName, stats, scope }: { areaName: string; stats: AreaStats; scope?: string }) {
  const hours = stats.withHours >= 3;
  const facts = [
    { label: 'Dental clinics listed', value: stats.clinicCount.toLocaleString('en-GB') },
    ...(hours
      ? [
          { label: 'Open on Friday', value: `${stats.openFriday} of ${stats.withHours}` },
          { label: 'Open on Saturday', value: `${stats.openSaturday} of ${stats.withHours}` },
          { label: 'Open after 9 pm', value: `${stats.openLate} of ${stats.withHours}` },
        ]
      : []),
    ...(hours && stats.open24h > 0 ? [{ label: 'Open 24 hours', value: String(stats.open24h) }] : []),
    ...(stats.medianRating !== null && stats.ratedCount >= 3
      ? [
          { label: 'Median Google rating', value: stats.medianRating.toFixed(1) },
          { label: 'Google reviews in total', value: stats.totalReviews.toLocaleString('en-GB') },
        ]
      : []),
  ];
  return (
    <div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="rounded-2xl border border-black/10 bg-white p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{f.label}</dt>
            <dd className="mt-1 text-2xl font-semibold text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs leading-relaxed text-zinc-500">
        {scope || `All dental clinics listed in ${areaName}`} on AppointPanda, as of {formatAsOf(stats.asOf)}. Hours figures are based on listed hours
        {hours ? ` (${stats.withHours} of ${stats.clinicCount} clinics list them)` : ''}; confirm with the clinic before you go. Ratings are from Google.
      </p>
    </div>
  );
}

export function LateWeekendList({ clinics }: { clinics: LateClinic[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {clinics.map((c) => (
        <li key={c.slug}>
          <Link prefetch={false} href={`/clinic/${c.slug}/`} className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm ring-1 ring-black/10 hover:ring-ink">
            <span className="font-medium text-ink">{c.name}</span>
            <span className="shrink-0 text-xs text-zinc-600">
              {c.latestClose === '24 hours' ? '24 hours' : `Until ${c.latestClose}`} · {[c.friday && 'Fri', c.saturday && 'Sat'].filter(Boolean).join(' & ')}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function DubaiAreaGuide({ area, data }: { area: DubaiArea; data: AreaData }) {
  const dubai = emirateBySlug('dubai')!;
  const path = urls.dubaiArea(area.slug);
  // Figures are hidden where the database mixes in clinics from elsewhere (see dubai.ts)
  const stats = area.mixedAssignments ? null : data.stats;
  const { title, description } = areaMeta(area, stats);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dubai', path: urls.emirate('dubai') },
    { name: area.name, path },
  ];
  const isDhcc = area.slug === 'healthcare-city';
  const regulator = isDhcc ? 'Dubai Healthcare City Authority' : dubai.regulator.name;
  const thin = data.loaded !== false && data.clinicCount < MIN_AREA_CLINICS_TO_INDEX;
  // Treatments with a written local page for this area come first, then by confirmed clinics
  const treatmentLinks = services
    .map((s) => ({ s, n: data.treatmentCounts[s.slug] || 0, note: !!areaServiceNote(area.slug, s.slug) }))
    .sort((a, b) => Number(b.note) - Number(a.note) || b.n - a.n);
  const tileCount = Math.max(6, treatmentLinks.filter((t) => t.note).length);
  const nearby = neighboursOf(area.slug);
  const dubaiGuides = services.filter((s) => hasLocalGuide(s.slug, 'dubai'));
  const allListed = [...data.clinics, ...data.moreClinics];
  const cleaning = serviceBySlug('teeth-cleaning');
  const emergency = serviceBySlug('emergency-dentist');
  const kidsClinics = data.treatmentCounts['pediatric-dentistry'] || 0;
  const fridayLate = data.lateWeekend.filter((c) => c.friday).slice(0, 3);
  const asOf = stats ? ` (as of ${formatAsOf(stats.asOf)})` : '';
  const faqs = [
    {
      q: `How many dental clinics are there in ${area.name}?`,
      a: stats
        ? `${plural(stats.clinicCount, 'dental clinic')} ${stats.clinicCount === 1 ? 'is' : 'are'} listed in ${area.name} on AppointPanda${asOf}. They are listed above, most-reviewed first${stats.medianRating !== null && stats.ratedCount >= 3 ? `, and their median Google rating is ${stats.medianRating.toFixed(1)}` : ''}. Listing is not a recommendation; check the dentist's licence before you book.`
        : `We are still correcting which clinics belong to ${area.name}, so we do not give a count here. Check each clinic's address in the list above before you go.`,
    },
    {
      q: `Is there a dentist open on Friday in ${area.name}?`,
      a: stats && stats.withHours >= 3
        ? `Based on listed hours, ${stats.openFriday} of the ${stats.withHours} clinics in ${area.name} that list hours open on Friday and ${stats.openSaturday} on Saturday.${fridayLate.length ? ` Among those that also stay open after 9 pm: ${fridayLate.map((c) => c.name).join(', ')}.` : ''} Hours change, so call before you go.`
        : `Too few clinics in ${area.name} list their opening hours for us to give a figure. Call the clinic, or look at neighbouring areas such as ${nearby.slice(0, 2).map((n) => n.name).join(' and ')}.`,
    },
    {
      q: `Is there an emergency dentist in ${area.name}?`,
      a: `${stats && stats.withHours >= 3
        ? `${stats.open24h > 0 ? `${plural(stats.open24h, 'clinic')} in ${area.name} ${stats.open24h === 1 ? 'lists' : 'list'} 24-hour opening, and ` : `No clinic in ${area.name} lists 24-hour opening, but `}${plural(stats.openLate, 'clinic')} ${stats.openLate === 1 ? 'stays' : 'stay'} open after 9 pm on at least one day. `
        : ''}For toothache or a broken tooth, call a clinic and ask for a same-day slot${emergency ? `; an emergency consultation with an X-ray typically costs ${formatAed(emergency.price.from)} to ${formatAed(emergency.price.to)} at Dubai private clinics` : ''}. ${area.emergencyNote ? `${area.emergencyNote} ` : ''}If swelling spreads towards your eye or neck, or you have trouble breathing or swallowing, call 998.`,
    },
    {
      q: `Is there a kids dentist in ${area.name}?`,
      a: `${kidsClinics ? `${plural(kidsClinics, 'clinic')} in ${area.name} ${kidsClinics === 1 ? 'lists' : 'list'} children's dentistry on AppointPanda. ` : 'Many family dentists see children as well as adults. '}${area.kidsNote || 'Ask whether the dentist sees young children regularly when you book.'}`,
    },
    {
      q: `How much does a dentist cost in ${area.name}?`,
      a: `${cleaning ? `Across Dubai private clinics, a check-up with cleaning typically costs ${formatAed(cleaning.price.from)} to ${formatAed(cleaning.price.to)}; clinics in ${area.name} set their own prices within and around that range. ` : ''}${area.costNote || 'Ask for an itemised quote before treatment.'} Basic mandatory insurance generally excludes routine dental care, so check your plan's dental benefit.`,
    },
    {
      q: `How do I check a dentist's licence in ${area.name}?`,
      a: isDhcc
        ? 'Clinics inside Dubai Healthcare City are licensed by the Dubai Healthcare City Authority. Check a dentist there on its register of licensed professionals rather than with the DHA.'
        : `Dentists in ${area.name} are licensed by the Dubai Health Authority (DHA). Search the dentist's name in the professional search on the DHA website before you book; it shows whether they are a general dentist or a specialist.`,
    },
    ...(area.faqs || []),
  ];

  const itemList = allListed.length
    ? {
        '@type': 'ItemList',
        name: `Dental clinics in ${withCity(area.name)}`,
        numberOfItems: data.clinicCount,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        itemListElement: allListed.slice(0, 30).map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/clinic/${c.slug}/`, name: c.name })),
      }
    : null;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    url: `${SITE_URL}${path}`,
    name: title,
    description,
    isPartOf: { '@type': 'WebSite', name: 'AppointPanda', url: SITE_URL },
    about: {
      '@type': 'Place',
      name: area.name,
      containedInPlace: { '@type': 'City', name: 'Dubai' },
      ...(stats?.centroid ? { geo: { '@type': 'GeoCoordinates', latitude: stats.centroid.lat, longitude: stats.centroid.lng } } : {}),
    },
    ...(stats ? { dateModified: stats.asOf } : {}),
    ...(itemList ? { mainEntity: itemList } : {}),
  };

  const answer = stats ? `${areaFactSentence(area.name, stats)} ${area.summary}` : area.summary;

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} noindex={thin} ogImage={`${SITE_URL}/images/emirates/dubai.jpg`} />
      <JsonLd data={[pageSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <GuideHero
        tone={area.tone}
        crumbs={crumbs}
        label={`Dubai · ${area.group}`}
        title={<>Dentists and dental clinics in{' '}<br />{area.h1Name || area.name}</>}
        answer={answer}
      >
        <a href="#clinics" className="btn-ink">See clinics in {area.name} <ArrowRight className="h-4 w-4" /></a>
        <Link prefetch={false} href="/find-clinics/?near=me" className="btn-ghost"><LocateFixed className="h-4 w-4" /> Near me</Link>
      </GuideHero>

      <div className="mx-auto max-w-5xl px-5">
        {stats && (
          <Section id="at-a-glance" eyebrow="At a glance" title={`${area.name} in numbers`}>
            <AreaFacts areaName={area.name} stats={stats} />
          </Section>
        )}

        <section className="grid gap-3 pt-6 md:grid-cols-2" aria-label="Key facts">
          <div className="rounded-2xl border border-black/10 bg-white p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500"><ShieldCheck className="h-3.5 w-3.5" /> Licensing</p>
            <p className="mt-2 text-lg font-semibold text-ink">{regulator}</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500"><TrainFront className="h-3.5 w-3.5" /> Getting there</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{area.gettingThere}</p>
          </div>
        </section>

        {area.mixedAssignments && (
          <p className="mt-6 rounded-2xl bg-tone-lemon p-4 text-sm leading-relaxed text-ink" role="note">
            Some clinics below are located elsewhere in Dubai and are filed under {area.name} in our listings. We are correcting their areas from their map positions; check each clinic&apos;s address before you go.
          </p>
        )}

        <Section id="clinics" eyebrow="Clinics" title={`Dental clinics in ${area.name}`}>
          {data.clinics.length ? (
            <>
              <ClinicResults clinics={data.clinics} />
              <p className="mt-3 text-xs text-zinc-500">Sorted by number of Google reviews. Ratings come from Google; listing is not a recommendation.</p>
              {data.moreClinics.length > 0 && (
                <div className="mt-8">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">More dental clinics in {area.name}</h3>
                  <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                    {data.moreClinics.map((c) => (
                      <li key={c.slug}><Link prefetch={false} href={`/clinic/${c.slug}/`} className="text-ink underline decoration-black/20 underline-offset-2 hover:decoration-ink">{c.name}</Link></li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                {data.clinicCount > allListed.length && (
                  <Link prefetch={false} href={`/find-clinics/?area=${area.slug}`} className="btn-ghost">Search all {data.clinicCount} with filters <ArrowRight className="h-4 w-4" /></Link>
                )}
                <Link prefetch={false} href={`/clinics/#${area.slug}`} className="btn-ghost">All dental clinics in Dubai, A–Z <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </>
          ) : (
            <p className="rounded-3xl border border-dashed border-black/20 bg-white p-6 text-sm text-zinc-600">
              No dental clinics are listed in {area.name} yet.
              {nearby.length > 0 && <> Try {nearby.slice(0, 3).map((n, i) => (
                <span key={n.slug}>{i > 0 && ', '}<Link prefetch={false} href={urls.dubaiArea(n.slug)} className="font-semibold underline">{n.name}</Link></span>
              ))}.</>}{' '}
              Or see <Link prefetch={false} href="/clinics/" className="font-semibold underline">all dental clinics in Dubai, A–Z</Link>.
            </p>
          )}
        </Section>

        {stats && data.lateWeekend.length > 0 && (
          <Section id="late-weekend" eyebrow="Evenings and weekends" title={`Late-night and weekend dentists in ${area.name}`}>
            <p className="mb-4 max-w-3xl text-[15px] leading-relaxed text-zinc-700">
              Clinics in {area.name} whose listed hours run past 9 pm and include Friday or Saturday, most-reviewed first. Based on listed hours; call ahead.
            </p>
            <LateWeekendList clinics={data.lateWeekend} />
          </Section>
        )}

        <Section id="local" eyebrow="Local know-how" title={`Choosing a dentist in ${area.name}`}>
          <div className="prose-guide max-w-3xl">{area.notes.map((n) => <p key={n}>{n}</p>)}</div>
        </Section>

        <Section id="treatments" eyebrow="Treatments" title={`Treatments in ${area.name}`}>
          <LinkTiles
            columns={4}
            links={treatmentLinks.slice(0, tileCount).map(({ s, n }) => ({
              href: urls.dubaiAreaService(area.slug, s.slug),
              title: `${s.name} in ${area.name}`,
              text: n ? `${plural(n, 'listed clinic')}` : 'Clinics and prices',
              tone: s.tone,
              image: imageForService(s.slug),
            }))}
          />
          <p className="mt-4 text-sm text-zinc-600">
            Dubai prices and clinics by treatment:{' '}
            {dubaiGuides.map((s, i) => (
              <span key={s.slug}>{i > 0 && ', '}<Link prefetch={false} href={urls.serviceEmirate('dubai', s.slug)} className="font-medium text-ink underline">{s.name.toLowerCase()} in Dubai</Link></span>
            ))}.
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            How each treatment works:{' '}
            {services.map((s, i) => (
              <span key={s.slug}>{i > 0 && ', '}<Link prefetch={false} href={urls.service(s.slug)} className="font-medium text-ink underline">{s.name.toLowerCase()}</Link></span>
            ))}.
          </p>
        </Section>

        <Section id="reasons" eyebrow="Why are you visiting?" title="Find care by reason">
          <div className="flex flex-wrap gap-2">
            {visitReasons.map((r) => (
              <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink hover:border-ink">
                {r.label}
              </Link>
            ))}
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={faqs} />
        </Section>

        {nearby.length > 0 && (
          <Section eyebrow="Nearby" title="Neighbouring areas">
            <LinkTiles links={nearby.map((n) => ({ href: urls.dubaiArea(n.slug), title: `Dentists in ${n.name}`, text: n.summary, tone: n.tone }))} />
          </Section>
        )}
        <p className="mt-6 text-sm text-zinc-600">
          <Link prefetch={false} href={urls.emirate('dubai')} className="font-semibold text-ink underline">All Dubai areas, with clinic counts</Link>
          {' · '}
          <Link prefetch={false} href={urls.dubaiReasons} className="font-semibold text-ink underline">Find a dentist by reason for visit</Link>
          {' · '}
          <Link prefetch={false} href="/clinics/" className="font-semibold text-ink underline">All dental clinics in Dubai, A–Z</Link>
        </p>

        <PageImageCredits images={Array.from(new Set(treatmentLinks.slice(0, tileCount).map(({ s }) => imageForService(s.slug))))} />
      </div>

      <GuideCta
        title={`Request a dentist in ${area.name}`}
        text="Pick a clinic, choose a preferred day and time, and the clinic will call you to confirm."
        href={`/find-clinics/?area=${area.slug}`}
        cta="Search with filters"
      />
    </PageLayout>
  );
}
