import Link from 'next/link';
import { ArrowRight, Receipt, ShieldCheck } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { ClinicResults } from '@/components/search/ClinicResults';
import { emirateBySlug, formatAed, hasLocalGuide, insuranceNote, services, SITE_URL, urls, type ServiceContent } from '@/content';
import { dubaiAreaBySlug, MIN_CLINICS_TO_INDEX, reasonsForService, type DubaiArea } from '@/content/dubai';
import { breadcrumbSchema, clinicListSchema, faqSchema } from '@/content/schema';
import { imageForService } from '@/content/images';
import type { AreaServiceData } from '@/lib/dubaiData';
import { BulletList, FaqList, GuideCta, GuideHero, JsonLd, MedicalNote, PageImageCredits, Section } from './GuideBlocks';
import { clip, fitTitle } from '@/lib/metaText';
import { DubaiGuideNav } from './DubaiGuideNav';

export function DubaiAreaServiceGuide({ area, service, data }: { area: DubaiArea; service: ServiceContent; data: AreaServiceData }) {
  const dubai = emirateBySlug('dubai')!;
  const path = urls.dubaiAreaService(area.slug, service.slug);
  const indexable = data.clinicCount >= MIN_CLINICS_TO_INDEX;
  const clinicSearch = `/find-clinics/?area=${area.slug}&specialty=${service.slug}`;
  const title = fitTitle(`${service.name} in ${area.name}, Dubai`, ': Clinics & Costs');
  const description = clip(`Explore ${service.name.toLowerCase()} in ${area.name}, Dubai. ${data.clinics.length
    ? 'Compare clinics that list the treatment.'
    : 'Check availability with local clinics.'} See ${data.priceRange ? 'clinic-listed starting prices' : 'indicative UAE costs'} and what to ask before booking.`);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dubai', path: urls.emirate('dubai') },
    { name: area.name, path: urls.dubaiArea(area.slug) },
    { name: service.shortName, path },
  ];
  const image = imageForService(service.slug);
  const reasons = reasonsForService(service.slug);
  const nearby = area.nearby.map(dubaiAreaBySlug).filter(Boolean) as DubaiArea[];
  const related = service.related.map((r) => services.find((s) => s.slug === r)).filter(Boolean) as ServiceContent[];

  const answer = data.clinicCount > 0
    ? `${data.clinicCount} ${data.clinicCount === 1 ? 'clinic lists' : 'clinics list'} ${service.name.toLowerCase()} in ${area.name}. Compare listings and ask your clinic to confirm the treatment and give you a written quote.`
    : `See which dental clinics are listed in ${area.name}, what to ask about ${service.name.toLowerCase()} and the indicative cost in the UAE.`;

  const faqs = [
    {
      q: `How much does ${service.name.toLowerCase()} cost in ${area.name}?`,
      a: data.priceRange
        ? `Among ${data.priceRange.n} clinics in ${area.name} that list a price, starting prices range from ${formatAed(data.priceRange.min)} to ${formatAed(data.priceRange.max)} ${service.price.unit}. Ask each clinic for an itemised quote, because prices depend on your case.`
        : `Across private clinics in the UAE, ${service.name.toLowerCase()} usually costs ${formatAed(service.price.from)} to ${formatAed(service.price.to)} ${service.price.unit}. Clinics in ${area.name} set their own prices; ask for an itemised quote.`,
    },
    {
      q: `Does insurance cover ${service.name.toLowerCase()} in Dubai?`,
      a: insuranceNote(service, dubai),
    },
    {
      q: `Which clinics in ${area.name} offer ${service.name.toLowerCase()}?`,
      a: data.clinics.length
        ? `AppointPanda listings for ${service.name.toLowerCase()} include ${new Intl.ListFormat('en').format(data.clinics.slice(0, 3).map((clinic) => clinic.name))}. Check with the clinic before booking.`
        : `Check directly with dental clinics in ${area.name} or nearby areas to confirm whether they offer ${service.name.toLowerCase()}.`,
    },
  ];

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} noindex={!indexable} ogImage={`${SITE_URL}${image.src}`} />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs), clinicListSchema(`${service.name} clinics in ${area.name}, Dubai`, data.clinics)]} />

      <GuideHero
        tone={service.tone}
        crumbs={crumbs}
        label={`${area.name} · Dubai`}
        title={`${service.name} in ${area.name}`}
        answer={answer}
        image={image}
        badge={data.priceRange ? { label: `Clinic-listed prices in ${area.name}`, value: `${formatAed(data.priceRange.min)} – ${formatAed(data.priceRange.max)}` } : { label: 'Typical UAE range', value: `${formatAed(service.price.from)} – ${formatAed(service.price.to)}` }}
      >
        <Link prefetch={false} href={clinicSearch} className="btn-ink">Compare clinics <ArrowRight className="h-4 w-4" /></Link>
      </GuideHero>

      <div className="mx-auto max-w-5xl px-5">
        <DubaiGuideNav sections={[
          { id: 'clinics', label: 'Compare clinics' },
          { id: 'cost', label: 'Costs' },
          { id: 'insurance', label: 'Insurance and licensing' },
          { id: 'area', label: 'Getting there' },
          { id: 'faq', label: 'Questions' },
        ]} />
        <Section id="clinics" title={data.clinics.length
          ? `Clinics listing ${service.name.toLowerCase()} in ${area.name}`
          : `Dental clinics in ${area.name}`}>
          {data.clinics.length ? (
            <>
              <ClinicResults clinics={data.clinics} priceLabel={`${service.shortName} from`} defaultReason={reasons[0]?.slug} />
              <p className="mt-3 text-xs text-zinc-500">Sorted by number of Google reviews. Prices are those the clinic lists on AppointPanda and are a starting point, not a quote.</p>
            </>
          ) : data.areaClinics.length ? (
            <>
              <p className="mb-4 rounded-2xl bg-tone-lemon p-4 text-sm leading-relaxed text-ink" role="note">
                These clinics are listed in {area.name}. Ask each clinic whether it offers {service.name.toLowerCase()} before requesting an appointment.
              </p>
              <ClinicResults clinics={data.areaClinics} defaultReason={reasons[0]?.slug} />
            </>
          ) : (
            <p className="rounded-3xl border border-dashed border-black/20 bg-white p-6 text-sm text-zinc-600">
              No clinics in {area.name} are listed yet.{' '}
              <Link prefetch={false} href={`/find-clinics/?specialty=${service.slug}`} className="font-semibold underline">Search all of Dubai</Link>
            </p>
          )}
        </Section>

        <Section id="cost" eyebrow="Cost" title={`What to budget for ${service.name.toLowerCase()}`}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-ink p-7 text-white">
              <Receipt className="h-6 w-6 text-tone-lemon" />
              {data.priceRange ? (
                <>
                  <p className="mt-3 break-words text-3xl font-semibold leading-tight sm:text-4xl">{formatAed(data.priceRange.min)} – {formatAed(data.priceRange.max)}</p>
                  <p className="mt-2 text-sm text-zinc-300">Starting prices listed by {data.priceRange.n} clinics in {area.name}</p>
                </>
              ) : (
                <>
                  <p className="mt-3 break-words text-3xl font-semibold leading-tight sm:text-4xl">{formatAed(service.price.from)} – {formatAed(service.price.to)}</p>
                  <p className="mt-2 text-sm text-zinc-300">Typical private-clinic range in the UAE, {service.price.unit}</p>
                </>
              )}
            </div>
            <div className="rounded-3xl border border-black/10 bg-white p-7">
              <h3 className="mb-4 font-semibold text-ink">What changes the price</h3>
              <BulletList items={service.priceFactors} tone={service.tone} />
            </div>
          </div>
        </Section>

        <Section id="insurance" eyebrow="Insurance" title="Insurance and licensing">
          <div className="grid gap-4 md:grid-cols-2">
            <p className="rounded-3xl border border-black/10 bg-white p-6 text-[15px] leading-relaxed text-zinc-700">{insuranceNote(service, dubai)}</p>
            <p className="flex gap-3 rounded-3xl bg-tone-sky p-6 text-[15px] leading-relaxed text-ink">
              <ShieldCheck className="h-5 w-5 shrink-0" />
              {area.slug === 'healthcare-city'
                ? 'Clinics in Dubai Healthcare City are licensed by the Dubai Healthcare City Authority.'
                : 'Clinics in this area are licensed by the Dubai Health Authority (DHA); you can check a dentist\'s licence on the DHA website.'}
            </p>
          </div>
        </Section>

        <Section id="area" eyebrow={area.name} title="Getting there">
          <div className="prose-guide max-w-3xl">
            <p>{area.gettingThere}</p>
            <p>{area.notes[0]}</p>
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={faqs} />
        </Section>

        <Section eyebrow="Keep reading" title="More guidance">
          <div className="flex flex-wrap gap-2">
            <Link prefetch={false} href={urls.service(service.slug)} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">Full {service.name.toLowerCase()} guide</Link>
            {hasLocalGuide(service.slug, 'dubai') && (
              <Link prefetch={false} href={urls.serviceEmirate('dubai', service.slug)} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink">{service.shortName} in Dubai</Link>
            )}
            {reasons.map((r) => (
              <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink">{r.label}</Link>
            ))}
            {nearby.map((n) => (
              <Link prefetch={false} key={n.slug} href={`/find-clinics/?area=${n.slug}&specialty=${service.slug}`} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink">{service.shortName} in {n.name}</Link>
            ))}
            {related.map((r) => (
              <Link prefetch={false} key={r.slug} href={`/find-clinics/?area=${area.slug}&specialty=${r.slug}`} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink">{r.shortName} in {area.name}</Link>
            ))}
          </div>
        </Section>

        <div className="pb-6">
          <MedicalNote />
          <PageImageCredits images={[image]} />
        </div>
      </div>

      <GuideCta
        title={`Request ${service.shortName.toLowerCase()} in ${area.name}`}
        text="Choose a clinic and a preferred day; the clinic calls you to confirm a time."
        href={clinicSearch}
        cta="Compare clinics"
      />
    </PageLayout>
  );
}
