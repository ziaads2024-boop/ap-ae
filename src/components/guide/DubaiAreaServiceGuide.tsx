import Link from 'next/link';
import { ArrowRight, Building2, CalendarCheck2, CalendarDays, Lightbulb, Receipt, ShieldCheck, Stethoscope, TrainFront } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { DubaiMap, type MapArea } from '@/components/map/DubaiMap';
import { LocationHero } from '@/components/location/LocationHero';
import { StatTiles, type StatTile } from '@/components/location/StatTiles';
import { ClinicShowcase } from '@/components/location/ClinicShowcase';
import { emirateBySlug, formatAed, hasLocalGuide, insuranceNote, services, SITE_URL, urls, type ServiceContent } from '@/content';
import { dubaiAreas, isAreaServiceIndexable, MIN_AREA_CLINICS_TO_INDEX, neighboursOf, reasonsForService, type DubaiArea } from '@/content/dubai';
import { areaServicePageSchema, breadcrumbSchema, clinicListSchema, faqSchema } from '@/content/schema';
import { dubaiAreaGeo } from '@/content/dubaiGeo';
import { imageForService } from '@/content/images';
import type { AreaServiceData } from '@/lib/dubaiData';
import { AreaFacts, LateWeekendList } from './DubaiAreaGuide';
import { BulletList, FaqList, GuideCta, JsonLd, MedicalNote, Section } from './GuideBlocks';
import { clip, fitTitle } from '@/lib/metaText';
import { areaServiceNote } from '@/content/areaService';

export function DubaiAreaServiceGuide({ area, service, data }: { area: DubaiArea; service: ServiceContent; data: AreaServiceData }) {
  const dubai = emirateBySlug('dubai')!;
  const path = urls.dubaiAreaService(area.slug, service.slug);
  // Figures are hidden where the database mixes in clinics from elsewhere (see dubai.ts)
  const areaStats = area.mixedAssignments ? null : data.areaStats;
  // Hand-written local note for this area and treatment (src/content/areaService)
  const note = areaServiceNote(area.slug, service.slug);
  const areaClinicCount = data.areaStats?.clinicCount || 0;
  const indexable = !area.mixedAssignments && (
    isAreaServiceIndexable({ areaClinics: areaClinicCount, treatmentClinics: data.clinicCount, uniqueBlocks: data.uniqueBlocks })
    // A local note makes the page useful on its own once the area has real clinics to show
    || (!!note && areaClinicCount >= MIN_AREA_CLINICS_TO_INDEX)
  );
  const placeName = /dubai/i.test(area.name) || `${service.name} in ${area.name}, Dubai`.length > 50 ? area.name : `${area.name}, Dubai`;
  const title = note?.metaTitle || fitTitle(`${service.name} in ${placeName}`, ': Clinics & Prices', 50);
  const description = note ? clip(note.metaDescription) : clip(`${data.clinicCount ? `${data.clinicCount} listed clinics offer ${service.name.toLowerCase()} in ${area.name}. ` : areaStats ? `${areaStats.clinicCount} dental clinics are listed in ${area.name}. ` : ''}Compare clinic-listed prices, Google ratings and insurance, and request an appointment in ${area.name}, Dubai.`);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dubai', path: urls.emirate('dubai') },
    { name: area.name, path: urls.dubaiArea(area.slug) },
    { name: service.name, path },
  ];
  const image = imageForService(service.slug);
  const reasons = reasonsForService(service.slug);
  const nearby = neighboursOf(area.slug);
  const related = service.related.map((r) => services.find((s) => s.slug === r)).filter(Boolean) as ServiceContent[];

  const answer = note ? note.answer : data.clinicCount
    ? `${data.clinicCount} clinic${data.clinicCount === 1 ? '' : 's'} listed on AppointPanda offer ${service.name.toLowerCase()} in ${area.name}${
        data.priceRange ? `, with clinic-listed prices starting from ${formatAed(data.priceRange.min)} to ${formatAed(data.priceRange.max)}` : ''
      }. ${service.summary}`
    : `${areaStats ? `${areaStats.clinicCount} dental clinic${areaStats.clinicCount === 1 ? ' is' : 's are'} listed in ${area.name}; none has yet confirmed ${service.name.toLowerCase()} on AppointPanda, so ask when you contact a clinic. ` : ''}${service.summary}`;

  const baseFaqs = [
    {
      q: `How much does ${service.name.toLowerCase()} cost in ${area.name}?`,
      a: data.priceRange
        ? `Among ${data.priceRange.n} clinics in ${area.name} that list a price, starting prices range from ${formatAed(data.priceRange.min)} to ${formatAed(data.priceRange.max)} ${service.price.unit}. Ask each clinic for an itemised quote, because prices depend on your case.`
        : `Across private clinics in Dubai, ${service.name.toLowerCase()} usually costs ${formatAed(service.price.from)} to ${formatAed(service.price.to)} ${service.price.unit}. Clinics in ${area.name} set their own prices; ask for an itemised quote.`,
    },
    {
      q: `Does insurance cover ${service.name.toLowerCase()} in Dubai?`,
      a: insuranceNote(service, dubai),
    },
    {
      q: `Which clinics in ${area.name} offer ${service.name.toLowerCase()}?`,
      a: data.clinicCount
        ? `${data.clinics.slice(0, 3).map((c) => c.name).join(', ')}${data.clinicCount > 3 ? ` and ${data.clinicCount - 3} more` : ''} list ${service.name.toLowerCase()} on AppointPanda. The list is sorted by number of Google reviews, not by quality.`
        : `No clinic in ${area.name} has confirmed this treatment on AppointPanda yet. You can contact dental clinics in ${area.name} or nearby areas such as ${nearby.map((n) => n.name).join(', ')} and ask.`,
    },
  ];
  // The note's questions are written for this area; keep the insurance and clinics answers too
  const faqs = note ? [...note.faqs, baseFaqs[1], baseFaqs[2]] : baseFaqs;

  // Hero map: this area and its neighbours; neighbours with a written page for this treatment link to it
  const mapAreas: MapArea[] = dubaiAreas.map((a) => ({
    slug: a.slug,
    name: a.name,
    shortName: a.shortName,
    group: a.group,
    count: a.slug === area.slug ? (data.clinicCount || areaStats?.clinicCount || null) : null,
  }));
  const treatmentAreas = [area, ...nearby].filter((a) => !!areaServiceNote(a.slug, service.slug)).map((a) => a.slug);
  const hoursStats = data.treatmentStats || (areaStats && areaStats.withHours >= 3 ? areaStats : null);
  const num = (n: number) => n.toLocaleString('en-US');
  const priceValue = data.priceRange
    ? `${num(data.priceRange.min)}–${num(data.priceRange.max)}`
    : `${num(service.price.from)}–${num(service.price.to)}`;
  const priceNote = data.priceRange
    ? `AED, starting prices listed by ${data.priceRange.n} clinics in ${area.name}`
    : `AED, typical private-clinic range in Dubai, ${service.price.unit}`;
  const heroStats: StatTile[] = [
    ...(data.clinicCount
      ? [{ label: `${service.shortName || service.name} clinics`, value: String(data.clinicCount), note: `list ${service.name.toLowerCase()} in ${area.name}`, feature: true, icon: <Stethoscope className="h-4 w-4" /> }]
      : []),
    { label: data.priceRange ? 'Clinic-listed prices' : 'Typical Dubai price', value: priceValue, note: priceNote, feature: !data.clinicCount, icon: <Receipt className="h-4 w-4" /> },
    ...(areaStats ? [{ label: 'Dental clinics in the area', value: String(areaStats.clinicCount), note: `all treatments, ${area.name}`, icon: <Building2 className="h-4 w-4" /> }] : []),
    ...(hoursStats
      ? [{ label: 'Open on Friday', value: String(hoursStats.openFriday), note: `of ${hoursStats.withHours} that list hours${data.treatmentStats ? ` (${service.name.toLowerCase()} clinics)` : ''}`, share: { n: hoursStats.openFriday, of: hoursStats.withHours }, icon: <CalendarDays className="h-4 w-4" /> }]
      : []),
  ];
  const hoursBySlug = Object.fromEntries(data.lateWeekend.map((c) => [c.slug, { latestClose: c.latestClose, friday: c.friday, saturday: c.saturday }]));
  const requestHref = `/find-clinics/?area=${area.slug}&specialty=${service.slug}`;
  const pill = 'chip !bg-white hover:!bg-mist';

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} noindex={!indexable} ogImage={`${SITE_URL}${image.src}`} />
      <JsonLd data={[areaServicePageSchema(service, area, path, title, description, dubaiAreaGeo[area.slug], image), breadcrumbSchema(crumbs), faqSchema(faqs), clinicListSchema(`${service.name} clinics in ${placeName}`, data.clinics)]} />

      <LocationHero
        crumbs={crumbs}
        label={`${area.name} · Dubai`}
        title={<>{service.name} in{' '}<br />{area.name}</>}
        answer={answer}
        actions={(
          <>
            <a href="#clinics" className="btn-ink">See clinics <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <Link prefetch={false} href={requestHref} className="btn-ghost"><CalendarCheck2 className="h-4 w-4" aria-hidden="true" /> Request an appointment</Link>
            <Link prefetch={false} href={urls.dubaiArea(area.slug)} className="btn-ghost">All dentists in {area.name}</Link>
          </>
        )}
        visualLabel={`${service.shortName || service.name} · ${area.shortName || area.name}`}
        visual={(
          <DubaiMap
            size="compact"
            areas={mapAreas}
            highlight={area.slug}
            linked={nearby.map((n) => n.slug)}
            treatmentSlug={service.slug}
            treatmentName={service.name}
            treatmentAreas={treatmentAreas}
            label={`Map of ${area.name} and neighbouring Dubai areas`}
          />
        )}
        stats={(
          <StatTiles
            items={heroStats}
            footnote="Clinic counts and hours come from the clinics listed on AppointPanda; prices are a starting point, not a quote."
          />
        )}
      />

      <div className="mx-auto grid max-w-[1320px] gap-x-10 px-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-9">
        {/* Request panel: after the hero on mobile, sticky in the right column on desktop */}
        <aside aria-label={`Request ${service.name.toLowerCase()} in ${area.name}`} className="pt-2 lg:order-2 lg:pt-14">
          <div className="space-y-3 lg:sticky lg:top-24">
            <div className="feature-card p-6">
              <span className="chip-label">Request an appointment</span>
              <p className="mt-4 text-[1.6rem] font-light leading-[1.1] tracking-[-0.035em] text-ink">
                {service.name} in {area.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-800">Choose a clinic and a preferred day; the clinic calls you to confirm a time.</p>
              <div className="mt-5 grid gap-2">
                <a href="#clinics" className="btn-ink w-full">Choose a clinic <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                <Link prefetch={false} href={requestHref} className="btn-ghost w-full">Search with filters</Link>
              </div>
            </div>
            <div className="block-card-static p-5">
              <p className="flex items-center gap-2 text-[13px] font-medium text-navy-700"><Receipt className="h-4 w-4" aria-hidden="true" /> Price summary</p>
              <p className="kpi mt-3 text-[2rem] tabular-nums text-ink">
                {data.priceRange ? `${formatAed(data.priceRange.min)} – ${formatAed(data.priceRange.max)}` : `${formatAed(service.price.from)} – ${formatAed(service.price.to)}`}
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-navy-700">
                {data.priceRange ? `Starting prices listed by ${data.priceRange.n} clinics in ${area.name}` : `Typical private-clinic range in Dubai, ${service.price.unit}`}
              </p>
              <a href="#cost" className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-ink underline underline-offset-2">What changes the price</a>
            </div>
          </div>
        </aside>

        <div className="min-w-0 lg:order-1">
        {data.treatmentStats && (
          <Section id="treatment-hours" eyebrow="Opening hours" title={`${service.name} clinics in ${area.name}: hours`}>
            <AreaFacts areaName={area.name} stats={data.treatmentStats} scope={`Clinics in ${area.name} that list ${service.name.toLowerCase()}`} />
          </Section>
        )}
        {areaStats && (
          <Section id="at-a-glance" eyebrow="At a glance" title={`Dental clinics in ${area.name}`}>
            <AreaFacts areaName={area.name} stats={areaStats} />
          </Section>
        )}

        {note && (
          <Section id="local" eyebrow={area.name} title={`${service.name} in ${area.name}: what to know`}>
            <div className="grid gap-3">
              {note.local.map((para, i) => (
                <div key={i} className="block-card-static flex gap-4 p-5 sm:p-6">
                  <span className="kpi shrink-0 text-[2rem] text-navy-300" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <p className="max-w-3xl text-[15px] leading-relaxed text-navy-800">{para}</p>
                </div>
              ))}
            </div>
            {note.tips.length > 0 && (
              <div className="glass-card mt-4 p-6">
                <h3 className="mb-4 flex items-center gap-2 font-medium text-ink"><Lightbulb className="h-4 w-4 text-ember-600" aria-hidden="true" /> Tips if you live or work in {area.name}</h3>
                <BulletList items={note.tips} tone={service.tone} />
              </div>
            )}
          </Section>
        )}

        <Section id="clinics" eyebrow="Clinics" title={`${service.name} clinics in ${area.name}`}>
          {data.clinics.length ? (
            <>
              <ClinicShowcase
                clinics={data.clinics}
                areaName={area.name}
                hours={hoursBySlug}
                priceLabel={`${service.name} from`}
                defaultReason={reasons[0]?.slug}
                spotlightLabel={`Most-reviewed ${service.name.toLowerCase()} clinic in ${area.name}`}
              />
              <p className="mt-3 text-xs text-navy-700">Sorted by number of Google reviews. Prices are those the clinic lists on AppointPanda and are a starting point, not a quote.</p>
            </>
          ) : data.areaClinics.length ? (
            <>
              <p className="mb-4 flex gap-3 rounded-[20px] bg-tone-sand p-4 text-sm leading-relaxed text-ink" role="note">
                <span className="dot mt-1.5" aria-hidden="true" />
                <span>
                  Clinics in {area.name} have not yet confirmed on AppointPanda which treatments they offer. These are dental clinics in the area;
                  when you request an appointment, ask whether the clinic provides {service.name.toLowerCase()}.
                </span>
              </p>
              <ClinicShowcase clinics={data.areaClinics} areaName={area.name} hours={hoursBySlug} defaultReason={reasons[0]?.slug} spotlightLabel={`Most-reviewed dental clinic in ${area.name}`} />
            </>
          ) : (
            <p className="rounded-[24px] border border-dashed border-navy-200 bg-white/70 p-6 text-sm text-navy-700">
              No dental clinics in {area.name} are listed yet.{' '}
              <Link prefetch={false} href={hasLocalGuide(service.slug, 'dubai') ? urls.serviceEmirate('dubai', service.slug) : urls.service(service.slug)} className="font-semibold text-ink underline">{service.name} in Dubai</Link>
            </p>
          )}
        </Section>

        <Section id="cost" eyebrow="Cost" title={`What it costs in ${area.name}`}>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[24px] bg-ink p-7 text-white">
              <span className="grid size-10 place-items-center rounded-full bg-white/10" aria-hidden="true"><Receipt className="h-5 w-5 text-ember" /></span>
              {data.priceRange ? (
                <>
                  <p className="display mt-4 text-5xl">{formatAed(data.priceRange.min)} – {formatAed(data.priceRange.max)}</p>
                  <p className="mt-2 text-sm text-navy-200">Starting prices listed by {data.priceRange.n} clinics in {area.name}</p>
                </>
              ) : (
                <>
                  <p className="display mt-4 text-5xl">{formatAed(service.price.from)} – {formatAed(service.price.to)}</p>
                  <p className="mt-2 text-sm text-navy-200">Typical private-clinic range in Dubai, {service.price.unit}</p>
                </>
              )}
            </div>
            <div className="block-card-static p-7">
              <h3 className="mb-4 font-medium text-ink">What changes the price</h3>
              <BulletList items={service.priceFactors} tone={service.tone} />
            </div>
          </div>
        </Section>

        <Section id="insurance" eyebrow="Insurance" title="Insurance and licensing">
          <div className="grid gap-3 md:grid-cols-2">
            <p className="block-card-static p-6 text-[15px] leading-relaxed text-navy-800">{insuranceNote(service, dubai)}</p>
            <p className="flex gap-3 rounded-[24px] border border-white/80 bg-tone-sky p-6 text-[15px] leading-relaxed text-ink">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              {area.slug === 'healthcare-city'
                ? 'Clinics in Dubai Healthcare City are licensed by the Dubai Healthcare City Authority.'
                : 'Clinics in this area are licensed by the Dubai Health Authority (DHA); you can check a dentist\'s licence on the DHA website.'}
            </p>
          </div>
        </Section>

        <Section id="area" eyebrow={area.name} title="Getting there">
          <div className="block-card-static flex gap-4 p-6">
            <span className="icon-btn shrink-0" aria-hidden="true"><TrainFront className="h-5 w-5" /></span>
            <div className="prose-guide max-w-3xl">
              <p>{area.gettingThere}</p>
              <p>{area.notes[0]}</p>
            </div>
          </div>
        </Section>

        {areaStats && data.lateWeekend.length > 0 && (
          <Section id="late-weekend" eyebrow="Evenings and weekends" title={`Late-night and weekend dentists in ${area.name}`}>
            <p className="mb-5 max-w-3xl text-[15px] leading-relaxed text-navy-700">
              Dental clinics in {area.name} whose listed hours run past 9 pm and include Friday or Saturday. Based on listed hours; ask whether the clinic offers {service.name.toLowerCase()} when you call.
            </p>
            <LateWeekendList clinics={data.lateWeekend} />
          </Section>
        )}

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={faqs} />
        </Section>

        <Section eyebrow="Keep reading" title="More guidance">
          <div className="flex flex-wrap gap-2">
            <Link prefetch={false} href={urls.service(service.slug)} className="chip chip-active">Full {service.name.toLowerCase()} guide</Link>
            {hasLocalGuide(service.slug, 'dubai') && (
              <Link prefetch={false} href={urls.serviceEmirate('dubai', service.slug)} className={pill}>{service.name} in Dubai</Link>
            )}
            {reasons.map((r) => (
              <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className={pill}>{r.label}</Link>
            ))}
            {nearby.map((n) => (
              <Link prefetch={false} key={n.slug} href={urls.dubaiAreaService(n.slug, service.slug)} className={pill}>{service.name} in {n.name}</Link>
            ))}
            {related.map((r) => (
              <Link prefetch={false} key={r.slug} href={urls.dubaiAreaService(area.slug, r.slug)} className={pill}>{r.name} in {area.name}</Link>
            ))}
          </div>
        </Section>

        <div className="pb-6">
          <MedicalNote />
        </div>
        </div>
      </div>

      <GuideCta
        title={`Request ${service.name.toLowerCase()} in ${area.name}`}
        text="Choose a clinic and a preferred day; the clinic calls you to confirm a time."
        href={requestHref}
        cta="Search with filters"
      />
    </PageLayout>
  );
}
