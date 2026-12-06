import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight, ShieldCheck } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { ConversionCard, PortalHero } from '@/components/policy/PolicyPage';
import { SEOHead } from '@/components/seo/SEOHead';
import { BulletList, FaqList, GuideCta, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { insuranceBasics, insuranceFaqs, insuranceQuestions } from '@/content/insurance';
import { breadcrumbSchema, faqSchema } from '@/content/schema';
import { fetchInsurers, type InsurerSummary } from '@/lib/insuranceData';

interface Props {
  insurers: InsurerSummary[];
}

export default function InsuranceHub({ insurers }: Props) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Insurance', path: '/insurance/' }];
  const withClinics = insurers.filter((i) => i.clinicCount > 0).length;
  return (
    <PageLayout>
      <SEOHead
        title="Dental Insurance in Dubai and the UAE: What Is Covered"
        description="How dental cover works on UAE health insurance: annual limits, direct billing, pre-approval and cosmetic exclusions, plus the questions to ask your insurer and clinic."
        canonical="/insurance/"
      />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(insuranceFaqs)]} />
      <PortalHero
        kicker="Insurance"
        title={<>Using your insurance <span className="text-navy-700">at the dentist</span></>}
        subtitle="Most dental cover in the UAE comes with an enhanced or employer plan, with an annual limit and a co-payment. Here is what to check before treatment, and how to find a clinic in your network."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insurance' }]}
        actions={
          <>
            <a href="#insurers" className="btn-ink">Find clinics by insurer <ChevronRight className="h-4 w-4" aria-hidden="true" /></a>
            <Link href="/find-clinics/" className="btn-ghost">Search all clinics</Link>
          </>
        }
        aside={insurers.length > 0 ? (
          <div className="glass-card p-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[22px] border border-navy-100 bg-white p-5">
                <p className="module-label"><span className="dot" aria-hidden="true" />Insurers</p>
                <p className="kpi mt-4 text-[3.25rem] text-ink">{insurers.length}</p>
                <p className="mt-2 text-[13px] text-navy-700">plans listed</p>
              </div>
              <div className="feature-card !rounded-[22px] p-5">
                <p className="text-sm font-medium text-ink/80">With clinics</p>
                <p className="kpi mt-4 text-[3.25rem] text-ink">{withClinics}</p>
                <p className="mt-2 text-[13px] text-ink/80">confirmed by a clinic</p>
              </div>
            </div>
            <p className="px-3 pb-1.5 pt-3 text-[13px] text-navy-700">Networks change; always confirm with the clinic before treatment.</p>
          </div>
        ) : undefined}
      />

      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
        <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
        <Section eyebrow="The basics" title="How dental insurance works here" className="!pt-0">
          <div className="grid gap-3 md:grid-cols-2">
            {insuranceBasics.map((b, i) => (
              <div key={b.title} className="block-card-static p-6">
                <span className="grid h-8 w-12 place-items-center rounded-full bg-mist text-sm font-medium text-ink" aria-hidden="true">0{i + 1}</span>
                <h3 className="mt-4 font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{b.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Before you book" title="Questions to ask your insurer">
          <div className="block-card-static p-6 md:p-8"><BulletList items={insuranceQuestions} tone="lime" /></div>
        </Section>

        <Section id="insurers" eyebrow="Insurers" title="Find clinics by insurer">
          <p className="mb-5 max-w-3xl text-[15px] leading-relaxed text-navy-700">
            Each page shows clinics that have confirmed on AppointPanda that they accept the plan. Networks change and differ between plans
            from the same insurer, so always confirm with the clinic before treatment.
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {[...insurers].sort((a, b) => b.clinicCount - a.clinicCount).map((ins) => (
              <li key={ins.slug}>
                <Link href={`/insurance/${ins.slug}/`} className="block-card flex items-center gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><ShieldCheck className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink">{ins.name}</span>
                    <span className="mt-1 inline-flex rounded-full bg-mist px-2.5 py-0.5 text-[13px] text-navy-700">
                      {ins.clinicCount > 0 ? `${ins.clinicCount} clinic${ins.clinicCount === 1 ? '' : 's'} confirmed` : 'No clinics confirmed yet'}
                    </span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={insuranceFaqs} />
        </Section>
        <div className="pb-6" />
        </div>
        <aside className="hidden lg:block">
          <ConversionCard className="sticky top-24" title="Find a clinic in your network" text="Search Dubai clinics by insurer, area and treatment, then request an appointment. Confirm your cover with the clinic." />
        </aside>
        </div>
      </div>
      <GuideCta title="Find a dentist who takes your plan" text="Filter Dubai clinics by insurer, area and treatment, and send an appointment request." href="/find-clinics/" cta="Find a dentist" />
    </PageLayout>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { insurers: await fetchInsurers().catch(() => []) },
  revalidate: 86400,
});
