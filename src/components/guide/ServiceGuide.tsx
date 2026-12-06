import Link from 'next/link';
import { ArrowRight, LocateFixed } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import {
  emirates, hasLocalGuide, isLiveEmirate, serviceBySlug, urls,
  type ServiceContent, SITE_URL,
} from '@/content';
import { breadcrumbSchema, faqSchema, servicePageSchema, clinicListSchema } from '@/content/schema';
import {
  BulletList, ClinicList, FaqList, GuideCta, GuideHero, JsonLd, LinkTiles, MedicalNote, PageImageCredits, Section,
  type ClinicSummary,
} from './GuideBlocks';
import { imageForEmirate, imageForService } from '@/content/images';
import { ServiceGuideCosts, ServiceGuideNavigation } from './ServiceGuideDetails';

export function ServiceGuide({ service, clinics }: { service: ServiceContent; clinics: ClinicSummary[] }) {
  const path = urls.service(service.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: urls.services },
    { name: service.name, path },
  ];
  const related = service.related.map(serviceBySlug).filter(Boolean) as ServiceContent[];
  const heroImage = imageForService(service.slug);
  const clinicSearch = `/find-clinics/?specialty=${service.slug}`;

  return (
    <PageLayout>
      <SEOHead title={service.metaTitle} description={service.metaDescription} canonical={path} ogImage={`${SITE_URL}${heroImage.src}`} />
      <JsonLd
        data={[
          servicePageSchema(service, heroImage),
          breadcrumbSchema(crumbs),
          faqSchema(service.faqs),
          clinicListSchema(`${service.name} clinics in the UAE`, clinics),
        ]}
      />

      <GuideHero
        tone={service.tone}
        crumbs={crumbs}
        label="Treatment guide"
        title={`${service.name} in the UAE`}
        answer={service.summary}
        image={heroImage}
      >
        <Link prefetch={false} href="#clinics" className="btn-ink">Find a clinic <ArrowRight className="h-4 w-4" /></Link>
        <Link prefetch={false} href={`${clinicSearch}&near=me`} className="btn-ghost"><LocateFixed className="h-4 w-4" /> Near me</Link>
      </GuideHero>

      <div className="mx-auto max-w-5xl px-5">
        <ServiceGuideNavigation sections={[['clinics', 'Clinics'], ['cost', 'Costs'], ['overview', 'Overview'], ['process', 'Treatment steps'], ['risks', 'Risks'], ['faq', 'FAQs']]} />
        <Section id="clinics" title={`Clinics offering ${service.name.toLowerCase()}`}>
          <ClinicList
            clinics={clinics}
            emptyText="This guide has no confirmed listings for this treatment. Confirm availability directly with the clinic."
            moreHref={clinicSearch}
          />
        </Section>

        <ServiceGuideCosts service={service} />

        <Section id="overview" eyebrow="Overview" title={`What to know about ${service.name}`}>
          <div className="prose-guide max-w-3xl">
            {service.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Section>

        <Section id="suitability" eyebrow="Is it right for you?" title="Who it suits">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-tone-lime p-6">
              <h3 className="mb-4 font-semibold text-ink">Often a good fit</h3>
              <BulletList items={service.goodFor} tone="lime" />
            </div>
            {service.notIdealFor.length > 0 && (
              <div className="rounded-3xl bg-white p-6 ring-1 ring-black/10">
                <h3 className="mb-4 font-semibold text-ink">May need another option first</h3>
                <BulletList items={service.notIdealFor} tone="blush" />
              </div>
            )}
          </div>
        </Section>

        <Section id="process" eyebrow="Step by step" title="What happens during treatment">
          <dl className="mb-5 grid gap-3 rounded-3xl border border-ink/10 bg-white p-5 sm:grid-cols-2">
            <div><dt className="font-semibold text-ink">Typical timeline</dt><dd className="text-sm text-zinc-600">{service.duration}</dd></div>
            <div><dt className="font-semibold text-ink">Recovery</dt><dd className="text-sm text-zinc-600">{service.recovery}</dd></div>
          </dl>
          <ol className="grid gap-3 md:grid-cols-2">
            {service.steps.map((step, i) => (
              <li key={step.title} className="rounded-3xl border border-black/10 bg-white p-6">
                <span className="display text-4xl text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-600">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="risks" eyebrow="Know before you go" title="Risks and alternatives">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-black/10 bg-white p-6">
              <h3 className="mb-4 font-semibold text-ink">Possible risks</h3>
              <BulletList items={service.risks} tone="blush" />
            </div>
            <div className="rounded-3xl border border-black/10 bg-white p-6">
              <h3 className="mb-4 font-semibold text-ink">Alternatives to discuss</h3>
              {service.alternatives.length ? (
                <ul className="space-y-3">
                  {service.alternatives.map((a) => (
                    <li key={a.name} className="text-[15px] leading-relaxed text-zinc-700">
                      {a.slug ? <Link prefetch={false} href={urls.service(a.slug)} className="font-semibold text-ink underline">{a.name}</Link> : <strong className="text-ink">{a.name}</strong>}
                      {' '}— {a.note}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[15px] text-zinc-600">Your dentist will discuss whether another approach suits your situation.</p>
              )}
            </div>
          </div>
        </Section>

        <Section id="questions" eyebrow="Your consultation" title="Questions to ask your dentist">
          <ol className="grid gap-3 md:grid-cols-2">
            {service.questionsToAsk.map((q) => (
              <li key={q} className="rounded-2xl bg-tone-sky p-5 text-[15px] font-medium leading-snug text-ink">“{q}”</li>
            ))}
          </ol>
        </Section>

        <Section id="by-emirate" eyebrow="Local guides" title="Where to find care">
          <LinkTiles
            columns={4}
            links={emirates.map((e) =>
              hasLocalGuide(service.slug, e.slug)
                ? { href: urls.serviceEmirate(e.slug, service.slug), title: `${service.shortName} in ${e.name}`, text: isLiveEmirate(e.slug) ? `Local guide · ${e.regulator.short}-licensed clinics` : 'Coming soon · guide for information', tone: isLiveEmirate(e.slug) ? e.tone : undefined, image: imageForEmirate(e.slug) }
                : { href: urls.emirate(e.slug), title: `Dentists in ${e.name}`, text: isLiveEmirate(e.slug) ? 'Emirate guide' : 'Coming soon', image: imageForEmirate(e.slug) }
            )}
          />
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={service.faqs} />
        </Section>

        <Section eyebrow="Keep reading" title="Related treatments">
          <LinkTiles links={related.map((r) => ({ href: urls.service(r.slug), title: r.name, text: r.summary, tone: r.tone, image: imageForService(r.slug) }))} />
        </Section>

        <div className="pb-6">
          <MedicalNote />
          <PageImageCredits images={[heroImage, ...emirates.map((e) => imageForEmirate(e.slug)), ...related.map((r) => imageForService(r.slug))]} />
        </div>
      </div>

      <GuideCta
        title="Ready to compare clinics?"
        text={`Filter licensed clinics by emirate and insurance, then ask for a written quote for ${service.shortName.toLowerCase()}.`}
        href={clinicSearch}
        cta="Find a clinic"
      />
    </PageLayout>
  );
}
