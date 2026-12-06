import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { PageLayout } from '@/components/layout/PageLayout';
import { Search, ShieldCheck } from 'lucide-react';
import { PortalHero } from '@/components/policy/PolicyPage';
import { SEOHead } from '@/components/seo/SEOHead';
import { BulletList, ClinicList, FaqList, JsonLd, Section } from '@/components/guide/GuideBlocks';
import type { ClinicSummary } from '@/components/guide/GuideBlocks';
import { insuranceBasics, insuranceQuestions, insurerFaqs } from '@/content/insurance';
import { breadcrumbSchema, faqSchema } from '@/content/schema';
import { fetchInsurer, fetchInsurers, MIN_CLINICS_FOR_INSURER_INDEX } from '@/lib/insuranceData';

interface Props {
  insurer: { name: string; slug: string; clinicCount: number; clinics: ClinicSummary[] };
  others: { name: string; slug: string }[];
}

export default function InsurerPage({ insurer, others }: Props) {
  const path = `/insurance/${insurer.slug}/`;
  const indexable = insurer.clinicCount >= MIN_CLINICS_FOR_INSURER_INDEX;
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Insurance', path: '/insurance/' }, { name: insurer.name, path }];
  const faqs = insurerFaqs(insurer.name);
  const searchHref = `/find-clinics/?insurance=${insurer.slug}`;
  return (
    <PageLayout>
      <SEOHead
        title={`Dentists Accepting ${insurer.name} in Dubai`}
        description={`${insurer.clinicCount ? `${insurer.clinicCount} clinics have confirmed they accept ${insurer.name}. ` : ''}How to check your ${insurer.name} dental cover, pre-approval and co-payments before treatment in the UAE.`}
        canonical={path}
        noindex={!indexable}
      />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PortalHero
        kicker="Insurance"
        title={<>Dentists accepting <span className="text-navy-700">{insurer.name}</span></>}
        subtitle={`Whether ${insurer.name} pays for dental treatment depends on your plan. Check your dental benefit and network, then confirm with the clinic before treatment.`}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insurance', href: '/insurance/' }, { label: insurer.name }]}
        actions={
          <>
            <Link href={searchHref} className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Search clinics</Link>
            <a href="#clinics" className="btn-ghost">See confirmed clinics</a>
          </>
        }
        aside={
          <div className="glass-card p-2.5">
            <div className="feature-card !rounded-[22px] p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink/80">{insurer.name}</span>
                <span className="grid size-9 place-items-center rounded-full bg-white/60 text-ink" aria-hidden="true"><ShieldCheck className="h-4 w-4" /></span>
              </div>
              <p className="kpi mt-5 text-[3.5rem] text-ink">{insurer.clinicCount}</p>
              <p className="mt-2 text-sm text-ink/80">clinic{insurer.clinicCount === 1 ? '' : 's'} confirmed on AppointPanda</p>
            </div>
            <p className="px-3 pb-1.5 pt-3 text-[13px] text-navy-700">Confirm your plan and network with the clinic before treatment.</p>
          </div>
        }
      />

      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
        <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
        <Section id="clinics" eyebrow="Clinics" title={`Clinics that confirmed ${insurer.name}`} className="!pt-0">
          <ClinicList
            clinics={insurer.clinics}
            emptyText={`No clinic has confirmed ${insurer.name} on AppointPanda yet. Your insurer's provider list is the most reliable source; you can also ask any clinic when you request an appointment.`}
            moreHref={searchHref}
          />
        </Section>

        <Section eyebrow="Before treatment" title={`Check your ${insurer.name} dental cover`}>
          <div className="block-card-static p-6 md:p-8"><BulletList items={insuranceQuestions} tone="lime" /></div>
        </Section>

        <Section eyebrow="The basics" title="How dental insurance usually works">
          <div className="grid gap-3 md:grid-cols-2">
            {insuranceBasics.map((b) => (
              <div key={b.title} className="block-card-static p-6">
                <h3 className="font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{b.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={faqs} />
        </Section>

        {others.length > 0 && (
          <Section eyebrow="Other insurers" title="Other plans">
            <div className="flex flex-wrap gap-2">
              {others.map((o) => (
                <Link key={o.slug} href={`/insurance/${o.slug}/`} className="chip !bg-white hover:!bg-mist">{o.name}</Link>
              ))}
            </div>
          </Section>
        )}
        <p className="pb-14 text-[13px] text-navy-700">
          AppointPanda is not an insurer or broker and is not affiliated with {insurer.name}. Plan names are used only to help you find clinics.
        </p>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-3">
            <div className="feature-card p-6">
              <span className="chip-label">Next step</span>
              <p className="mt-4 text-[1.75rem] font-light leading-[1.1] tracking-[-0.04em] text-ink">Search clinics that take {insurer.name}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-800">Filter by area and treatment, then send an appointment request. The clinic confirms your cover.</p>
              <Link href={searchHref} className="btn-ink mt-5 w-full"><Search className="h-4 w-4" aria-hidden="true" /> Search clinics</Link>
            </div>
            <Link href="/insurance/" className="btn-ghost w-full">How dental insurance works</Link>
          </div>
        </aside>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy-100 bg-white/90 p-3 backdrop-blur lg:hidden">
        <Link href={searchHref} className="btn-ink w-full"><Search className="h-4 w-4" aria-hidden="true" /> Search clinics accepting {insurer.name}</Link>
      </div>
    </PageLayout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const insurers = await fetchInsurers().catch(() => []);
  return { paths: insurers.map((i) => ({ params: { slug: [i.slug] } })), fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const segs = (ctx.params?.slug as string[]) || [];
  if (!segs[0]) return { notFound: true };
  // Old /insurance/{insurer}/{emirate}/{city}/ pages are consolidated into one page per insurer
  if (segs.length > 1) return { redirect: { destination: `/insurance/${segs[0]}/`, permanent: true } };
  const insurer = await fetchInsurer(segs[0]);
  if (!insurer) return { notFound: true, revalidate: 86400 };
  const others = (await fetchInsurers().catch(() => [])).filter((i) => i.slug !== insurer.slug).slice(0, 12).map((i) => ({ name: i.name, slug: i.slug }));
  return { props: { insurer, others }, revalidate: 86400 };
};
