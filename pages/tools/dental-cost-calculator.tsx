import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calculator, Minus, Plus, Search } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { SEOHead } from '@/components/seo/SEOHead';
import { BulletList, FaqList, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { ModuleCard, RailLayout } from '@/components/conversion/GuideLanding';
import { LeadCaptureCard, MobileLeadBar } from '@/components/conversion/LeadCapture';
import { emirateBySlug, formatAed, insuranceNote, services, urls, type Faq } from '@/content';
import { breadcrumbSchema, faqSchema } from '@/content/schema';

// Estimates come from the typical ranges in the treatment guides (src/content),
// multiplied by the number of teeth for per-tooth treatments. They are not quotes.

const perUnit = (unit: string) => /^per (tooth|implant|crown)/.test(unit);

const faqs: Faq[] = [
  {
    q: 'Where do these estimates come from?',
    a: 'From the typical private-clinic price ranges in our treatment guides, which are indicative ranges for the UAE. They are not prices from a particular clinic and are not quotes.',
  },
  {
    q: 'Why is my quote different?',
    a: 'Your quote depends on what the dentist finds when they examine you, the materials and lab used, whether you need extra work such as X-rays, scans or grafts, and the clinic itself. Ask for an itemised quote in writing.',
  },
  {
    q: 'Will insurance pay part of it?',
    a: 'Only if your plan has a dental benefit and the treatment is not excluded. Cosmetic treatment is usually excluded. Ask the clinic to check your cover or request pre-approval before treatment.',
  },
];

export default function DentalCostCalculator() {
  const uid = useId();
  const [slug, setSlug] = useState(services[0].slug);
  const [count, setCount] = useState(1);
  const service = services.find((s) => s.slug === slug)!;
  const dubai = emirateBySlug('dubai')!;
  const multi = perUnit(service.price.unit);
  const n = multi ? Math.min(Math.max(count, 1), 28) : 1;
  const estimate = useMemo(() => ({ from: service.price.from * n, to: service.price.to * n }), [service, n]);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Dental cost calculator', path: '/tools/dental-cost-calculator/' }];
  const field = 'h-12 w-full rounded-2xl border border-navy-100 bg-white px-4 text-[15px] text-ink focus:border-navy-300 focus:outline-none focus:ring-4 focus:ring-navy-300/25';
  const lead = {
    source: 'tool:cost-calculator',
    topic: `${service.name}${multi && n > 1 ? ` x${n}` : ''} (estimate ${formatAed(estimate.from)} – ${formatAed(estimate.to)})`,
    title: 'Get a real quote from a clinic',
    intro: `Only a clinic can price your case after an examination. Leave your details and we connect you with clinics in Dubai offering ${service.name.toLowerCase()}.`,
  };

  return (
    <PageLayout>
      <SEOHead
        title="Dental Cost Calculator: Typical Prices in Dubai (AED)"
        description="Estimate the typical cost of dental implants, veneers, Invisalign, crowns, root canals and more in Dubai and the UAE, in AED, with what changes the price."
        canonical="/tools/dental-cost-calculator/"
      />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero
        kicker="Cost calculator"
        title="What will my treatment cost?"
        subtitle="A quick estimate from the typical private-clinic ranges in our treatment guides. Only a clinic can give you a price, after examining you."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cost calculator' }]}
        tone="lemon"
      />

      <RailLayout sticky={<LeadCaptureCard {...lead} eyebrow="Next step" />}>
        <section aria-label="Calculator" className="glass-card mt-2 grid gap-2.5 p-2.5 md:grid-cols-2 lg:mt-10">
          <div className="space-y-5 rounded-[22px] border border-navy-100 bg-white p-6">
            <p className="module-label"><Calculator className="h-4 w-4 text-ember-600" aria-hidden="true" /> Your plan</p>
            <div>
              <label htmlFor={`${uid}-t`} className="mb-1.5 block text-[13px] font-medium text-navy-800">Treatment</label>
              <select id={`${uid}-t`} value={slug} onChange={(e) => setSlug(e.target.value)} className={field}>
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </div>
            {multi && (
              <div>
                <label htmlFor={`${uid}-n`} className="mb-1.5 block text-[13px] font-medium text-navy-800">Number of teeth</label>
                <div className="flex items-center gap-2">
                  <button type="button" className="icon-btn shrink-0" onClick={() => setCount(Math.max(1, n - 1))} aria-label="One tooth fewer" disabled={n <= 1}><Minus className="h-4 w-4" /></button>
                  <input id={`${uid}-n`} type="number" inputMode="numeric" min={1} max={28} value={count} onChange={(e) => setCount(Number(e.target.value) || 1)} className={`${field} text-center tabular-nums`} />
                  <button type="button" className="icon-btn shrink-0" onClick={() => setCount(Math.min(28, n + 1))} aria-label="One tooth more" disabled={n >= 28}><Plus className="h-4 w-4" /></button>
                </div>
              </div>
            )}
            <p className="text-[13px] leading-relaxed text-navy-700">{service.price.note}</p>
          </div>
          <div className="feature-card flex flex-col p-6" aria-live="polite">
            <p className="module-label !text-navy-800"><span className="dot" aria-hidden="true" />Typical range{multi && n > 1 ? ` for ${n} teeth` : ''}</p>
            <p className="kpi mt-4 text-[clamp(2.25rem,4.4vw,3.25rem)] tabular-nums text-ink">{formatAed(estimate.from)}</p>
            <p className="mt-1 text-lg font-medium tabular-nums text-ink">to {formatAed(estimate.to)}</p>
            <div className="mt-4 h-2 rounded-full bg-gradient-to-r from-ember/30 to-ember" aria-hidden="true" />
            <p className="mt-3 text-sm text-navy-800">{multi && n > 1 ? `${formatAed(service.price.from)} – ${formatAed(service.price.to)} ${service.price.unit}` : service.price.unit}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <Link prefetch={false} href={`/find-clinics/?specialty=${service.slug}`} className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find clinics</Link>
              <Link prefetch={false} href={urls.service(service.slug)} className="btn-ghost">Read the {service.shortName.toLowerCase()} guide <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <Section eyebrow="Price" title="What changes the price">
          <ModuleCard><BulletList items={service.priceFactors} tone={service.tone} /></ModuleCard>
        </Section>

        <Section eyebrow="Insurance" title="Will insurance help?">
          <ModuleCard tone="glass" className="!rounded-[24px]">
            <p className="max-w-3xl text-[15px] leading-relaxed text-navy-800">{insuranceNote(service, dubai)}</p>
            <Link prefetch={false} href="/insurance/" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink underline underline-offset-2">How dental insurance works in the UAE <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </ModuleCard>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="About these estimates">
          <FaqList faqs={faqs} />
        </Section>
        <div className="pb-14" />
      </RailLayout>

      <MobileLeadBar {...lead} label="Get a real quote" sub={`${service.name} · from ${formatAed(service.price.from)}`} />
    </PageLayout>
  );
}
