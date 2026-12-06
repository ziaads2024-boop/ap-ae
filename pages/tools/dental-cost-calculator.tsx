import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { SEOHead } from '@/components/seo/SEOHead';
import { BulletList, FaqList, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { emirateBySlug, formatAed, hasLocalGuide, insuranceNote, serviceBySlug, services, urls, type Faq } from '@/content';
import { breadcrumbSchema, faqSchema } from '@/content/schema';

// Estimates come from the typical ranges in the treatment guides (src/content),
// multiplied by the number of teeth for per-tooth treatments. They are not quotes.

const quoteGuides = ['invisalign', 'veneers', 'root-canal', 'teeth-whitening', 'dental-implants', 'braces'];

function priceQuantity(unit: string) {
  if (unit.startsWith('per tooth')) return { singular: 'tooth', plural: 'teeth' };
  if (unit.startsWith('per implant')) return { singular: 'implant', plural: 'implants' };
  if (unit.startsWith('per crown')) return { singular: 'crown', plural: 'crowns' };
  return null;
}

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
  const [slug, setSlug] = useState(services[0].slug);
  const [count, setCount] = useState('1');
  const service = services.find((s) => s.slug === slug)!;
  const dubai = emirateBySlug('dubai')!;
  const quantity = priceQuantity(service.price.unit);
  const units = quantity ? Math.min(Math.max(Math.trunc(Number(count)) || 1, 1), 28) : 1;
  const estimate = { from: service.price.from * units, to: service.price.to * units };
  const guideHref = hasLocalGuide(service.slug, 'dubai') ? urls.serviceEmirate('dubai', service.slug) : urls.service(service.slug);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Dental cost calculator', path: '/tools/dental-cost-calculator/' }];
  const field = 'h-12 w-full rounded-xl border border-black/10 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ink/20';

  return (
    <PageLayout>
      <SEOHead
        title="Dental Cost Calculator: Typical Prices in Dubai (AED)"
        description="Estimate the typical cost of dental implants, veneers, Invisalign, crowns, root canals and more before visiting a Dubai clinic, in AED, with what changes the price."
        canonical="/tools/dental-cost-calculator/"
      />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero
        title="Dental cost calculator for Dubai"
        subtitle="Use indicative UAE private-clinic ranges to budget in AED before your Dubai appointment. Ask the clinic for an itemised quote after your examination."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cost calculator' }]}
        tone="lemon"
      />

      <div className="mx-auto max-w-5xl px-5">
        <section aria-labelledby="estimate-title" className="mt-7 grid gap-4 md:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-5 sm:p-7">
            <h2 id="estimate-title" className="display text-2xl text-ink">Estimate a treatment cost</h2>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-zinc-600">Treatment</span>
              <select value={slug} onChange={(e) => { setSlug(e.target.value); setCount('1'); }} className={field}>
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </label>
            {quantity && (
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-zinc-600">Number of {quantity.plural}</span>
                <input type="number" inputMode="numeric" min={1} max={28} step={1} value={count} onChange={(e) => setCount(e.target.value)} onBlur={() => setCount(String(units))} className={field} />
              </label>
            )}
            <p className="text-xs leading-relaxed text-zinc-500">{service.price.note}</p>
          </div>
          <div className="rounded-3xl bg-ink p-5 text-white sm:p-7">
            <Calculator className="size-6 text-tone-lemon" aria-hidden="true" />
            <div aria-live="polite" aria-atomic="true" className="mt-4">
              <p className="text-sm text-zinc-300">
                {service.name}{quantity && units > 1 ? ` for ${units} ${quantity.plural}` : ''}
              </p>
              <p className="display mt-2 text-[clamp(1.9rem,4.8vw,3.2rem)]">{formatAed(estimate.from)} – {formatAed(estimate.to)}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {quantity && units > 1 ? `${formatAed(service.price.from)} – ${formatAed(service.price.to)} per ${quantity.singular}. ` : `${service.price.unit}. `}
                Indicative range before insurance.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={guideHref} className="btn-ghost bg-white">Treatment guide</Link>
              <Link href={`/find-clinics/?emirate=dubai&specialty=${service.slug}`} className="btn-ghost bg-white">Find Dubai clinics</Link>
            </div>
          </div>
        </section>

        <Section eyebrow="Price" title="What changes the price">
          <BulletList items={service.priceFactors} tone={service.tone} />
        </Section>

        <Section eyebrow="Insurance" title="Will insurance help?">
          <p className="max-w-3xl text-[15px] leading-relaxed text-zinc-700">{insuranceNote(service, dubai)}</p>
        </Section>

        <Section title="Compare treatment prices in Dubai">
          <ul className="grid gap-3 sm:grid-cols-2">
            {quoteGuides.map((guideSlug) => {
              const guide = serviceBySlug(guideSlug);
              if (!guide || !hasLocalGuide(guide.slug, 'dubai')) return null;
              return (
                <li key={guide.slug}>
                  <Link href={urls.serviceEmirate('dubai', guide.slug)} className="block-card flex items-center justify-between gap-4 p-4 font-semibold text-ink hover:text-primary">
                    {guide.name} in Dubai <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="About these estimates">
          <FaqList faqs={faqs} />
        </Section>
        <div className="pb-14" />
      </div>
    </PageLayout>
  );
}
