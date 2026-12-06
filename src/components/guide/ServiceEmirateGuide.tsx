import Link from 'next/link';
import { ArrowRight, LocateFixed } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import {
  emirates, hasLocalGuide, insuranceNote, services, urls,
  type EmirateContent, type ServiceContent, type ServiceEmirateContent, SITE_URL,
} from '@/content';
import { breadcrumbSchema, clinicListSchema, faqSchema, serviceEmiratePageSchema } from '@/content/schema';
import {
  BulletList, ClinicList, FactGrid, FaqList, GuideCta, GuideHero, JsonLd, LinkTiles, MedicalNote, PageImageCredits, Section,
  type ClinicSummary,
} from './GuideBlocks';
import { CreditedImage } from './CreditedImage';
import { ServiceGuideCosts, ServiceGuideNavigation } from './ServiceGuideDetails';
import { imageForEmirate, imageForService } from '@/content/images';
import { dubaiAreaBySlug } from '@/content/dubai';

const dubaiAreaSlugs = ['dubai-marina', 'downtown-dubai', 'jumeirah', 'mirdif', 'healthcare-city'];

export function serviceEmirateMeta(service: ServiceContent, emirate: EmirateContent) {
  return {
    title: `${service.name} in ${emirate.name}: Costs & Clinics`,
    description: `Explore ${service.name.toLowerCase()} in ${emirate.name}. See indicative AED costs, what to check with your insurer, and how to compare local clinics.`,
  };
}

export function ServiceEmirateGuide({
  service, emirate, local, clinics,
}: { service: ServiceContent; emirate: EmirateContent; local: ServiceEmirateContent; clinics: ClinicSummary[] }) {
  const path = urls.serviceEmirate(emirate.slug, service.slug);
  const { title, description } = serviceEmirateMeta(service, emirate);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: emirate.name, path: urls.emirate(emirate.slug) },
    { name: service.name, path },
  ];
  const faqs = [...local.faqs, emirate.faqs[0]].filter(Boolean);
  const otherEmirates = emirates.filter((e) => e.slug !== emirate.slug && hasLocalGuide(service.slug, e.slug));
  const otherServices = services.filter((s) => s.slug !== service.slug && hasLocalGuide(s.slug, emirate.slug));
  const heroImage = imageForEmirate(emirate.slug);
  const treatmentImage = imageForService(service.slug);
  const clinicSearch = `/find-clinics/?emirate=${emirate.slug}&specialty=${service.slug}`;

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} ogImage={`${SITE_URL}${heroImage.src}`} />
      <JsonLd
        data={[
          serviceEmiratePageSchema(service, emirate, title, description, heroImage),
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          clinicListSchema(`${service.name} clinics in ${emirate.name}`, clinics),
        ]}
      />

      <GuideHero
        tone={service.tone}
        crumbs={crumbs}
        label={`Local guide · ${emirate.name}`}
        title={<>{service.name} in{' '}<br />{emirate.name}</>}
        answer={local.localNote[0]}
        image={heroImage}
      >
        <Link prefetch={false} href="#clinics" className="btn-ink">
          Compare clinics <ArrowRight className="h-4 w-4" />
        </Link>
        <Link prefetch={false} href={`${clinicSearch}&near=me`} className="btn-ghost"><LocateFixed className="h-4 w-4" /> Near me</Link>
      </GuideHero>

      <div className="mx-auto max-w-5xl px-5">
        <ServiceGuideNavigation sections={[['clinics', 'Clinics'], ['cost', 'Costs'], ['insurance', 'Insurance'], ['process', 'What to expect'], ['faq', 'FAQs']]} />
        <Section id="clinics" title={`Find clinics in ${emirate.name}`}>
          <ClinicList
            clinics={clinics}
            emptyText={`This guide has no confirmed listings for ${service.name.toLowerCase()} in ${emirate.name}. Confirm availability directly with the clinic.`}
            moreHref={clinicSearch}
          />
        </Section>

        <ServiceGuideCosts service={service} />

        <section aria-label="Planning your visit">
          <FactGrid
            facts={[
              { label: `Licensing in ${emirate.name}`, value: emirate.regulator.name, note: emirate.regulator.note },
              { label: 'Typical treatment timeline', value: service.duration },
              { label: 'Recovery', value: service.recovery },
            ]}
          />
        </section>

        <Section id="local" eyebrow={`${emirate.name} specifics`} title={`What to know about ${service.name.toLowerCase()} in ${emirate.name}`}>
          <div className="prose-guide max-w-3xl">
            {local.localNote.slice(1).map((p) => <p key={p}>{p}</p>)}
            <p>{emirate.gettingThere}</p>
          </div>
        </Section>

        <Section id="insurance" eyebrow="Insurance" title={`Will insurance pay in ${emirate.name}?`}>
          <div className="rounded-3xl bg-ink p-7 text-[15px] leading-relaxed text-zinc-200">
            <p>{insuranceNote(service, emirate)}</p>
            <p className="mt-3 text-sm text-zinc-400">This is general guidance. Your policy wording and your insurer&apos;s pre-approval decide what is paid.</p>
          </div>
        </Section>

        <Section id="process" eyebrow="The treatment" title="What to expect">
          <CreditedImage image={treatmentImage} sizes="(min-width: 1024px) 960px, 92vw" className="mb-6 aspect-[21/9] rounded-3xl" />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-black/10 bg-white p-5">
                <span className="display text-3xl text-primary">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-1 font-semibold text-ink">{step.title}</p>
              </li>
            ))}
          </ol>
          <Link prefetch={false} href={urls.service(service.slug)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink underline">
            Read the full {service.name.toLowerCase()} guide: risks, alternatives and recovery
          </Link>
        </Section>

        <Section id="questions" eyebrow="Your consultation" title="Questions to ask the clinic">
          <BulletList items={service.questionsToAsk} tone={emirate.tone} />
        </Section>

        <Section id="areas" title={`Browse dentists by area in ${emirate.name}`}>
          {emirate.slug === 'dubai' ? (
            <>
              <p className="mb-4 text-sm leading-relaxed text-zinc-600">Choose a neighbourhood, then ask the clinic whether it offers {service.name.toLowerCase()}.</p>
              <ul className="flex flex-wrap gap-2">
                {dubaiAreaSlugs.map(dubaiAreaBySlug).filter((area) => area !== undefined).map((area) => (
                  <li key={area.slug}>
                    <Link prefetch={false} href={urls.dubaiArea(area.slug)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 text-sm font-semibold text-ink hover:border-primary">
                      {area.name} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {emirate.areas.slice(0, 4).map((area) => (
                <div key={area.name} className="rounded-2xl border border-ink/10 bg-white p-5">
                  <h3 className="font-semibold text-ink">{area.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">{area.note}</p>
                </div>
              ))}
            </div>
          )}
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={faqs} />
        </Section>

        {otherServices.length > 0 && (
          <Section eyebrow={`More in ${emirate.name}`} title="Other treatments">
            <LinkTiles columns={4} links={otherServices.map((s) => ({ href: urls.serviceEmirate(emirate.slug, s.slug), title: `${s.shortName} in ${emirate.name}`, tone: s.tone, image: imageForService(s.slug) }))} />
          </Section>
        )}

        {otherEmirates.length > 0 && (
          <Section eyebrow="Other emirates" title={`${service.shortName} elsewhere in the UAE`}>
            <div className="flex flex-wrap gap-2">
              {otherEmirates.map((e) => (
                <Link prefetch={false} key={e.slug} href={urls.serviceEmirate(e.slug, service.slug)} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink hover:border-ink">
                  {service.shortName} in {e.name}
                </Link>
              ))}
              <Link prefetch={false} href={urls.emirate(emirate.slug)} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">
                All dentists in {emirate.name}
              </Link>
            </div>
          </Section>
        )}

        <div className="pb-6">
          <MedicalNote />
          <PageImageCredits images={[heroImage, treatmentImage, ...otherServices.map((s) => imageForService(s.slug))]} />
        </div>
      </div>

      <GuideCta
        title={`Compare ${service.shortName.toLowerCase()} clinics in ${emirate.name}`}
        text="Shortlist two or three clinics, ask each for an itemised quote and compare what is included."
        href={clinicSearch}
        cta="Find a clinic"
      />
    </PageLayout>
  );
}
