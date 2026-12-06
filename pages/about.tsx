import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JsonLd } from '@/components/guide/GuideBlocks';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { SEOHead } from '@/components/seo/SEOHead';
import { breadcrumbSchema } from '@/content/schema';

const standards = [
  {
    href: '/editorial-policy/',
    title: 'Editorial policy',
    description: 'How we write treatment and location guides, use sources and handle corrections.',
  },
  {
    href: '/medical-review-policy/',
    title: 'Medical review policy',
    description: 'How we describe clinical review and when to ask a dentist for individual advice.',
  },
  {
    href: '/verification-policy/',
    title: 'Clinic verification policy',
    description: 'Where profile information comes from and what the verification label means.',
  },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <SEOHead
        title="About AppointPanda and the Dubai Dental Directory"
        description="Learn how AppointPanda lists dental clinics in Dubai, reports Google reviews and publishes dental treatment guides for patients in Dubai."
        canonical="/about/"
      />
      <JsonLd data={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }])]} />

      <PageHero
        title="About AppointPanda"
        subtitle="Compare dental clinics in Dubai and read plain-language guides to treatment, costs and insurance for your Dubai visit."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        tone="sky"
      >
        <Link prefetch={false} href="/find-clinics/" className="btn-ink">Find a dentist in Dubai</Link>
      </PageHero>

      <div className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:py-14">
        <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <h2 className="display text-3xl text-ink sm:text-4xl">How the directory works</h2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-zinc-700">
            <p>Browse by area, treatment or insurance. A clinic profile shows the details available for that listing, such as opening hours, location and contact options.</p>
            <p>Clinic ratings and review counts come from Google. The prices in our guides are estimates in AED. Ask the clinic for a written quote and confirm your cover with your insurer before booking.</p>
          </div>
        </section>

        <section aria-labelledby="about-standards">
          <h2 id="about-standards" className="display mb-5 text-3xl text-ink sm:text-4xl">Our publishing standards</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {standards.map((standard) => (
              <Link key={standard.href} href={standard.href} prefetch={false} className="group flex items-start gap-3 rounded-3xl border border-black/10 bg-white p-5 hover:border-primary/50">
                <div className="flex-1">
                  <h3 className="text-base font-bold text-ink group-hover:underline">{standard.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">{standard.description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
