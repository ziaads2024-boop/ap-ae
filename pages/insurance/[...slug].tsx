import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { SEOHead } from '@/components/seo/SEOHead';
import { BulletList, ClinicList, FaqList, JsonLd, Section } from '@/components/guide/GuideBlocks';
import type { ClinicSummary } from '@/components/guide/GuideBlocks';
import { insuranceQuestions, insurerFaqs } from '@/content/insurance';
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
  const searchHref = `/find-clinics/?emirate=dubai&insurance=${insurer.slug}`;
  return (
    <PageLayout>
      <SEOHead
        title={`${insurer.name} Dental Insurance in Dubai | AppointPanda`}
        description={`Check ${insurer.name} dental cover in Dubai. Review available clinic listings and confirm your network, pre-approval and co-payment with your insurer.`}
        canonical={path}
        noindex={!indexable}
      />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero
        kicker="Insurance"
        title={`${insurer.name} dental cover in Dubai`}
        subtitle={`Whether ${insurer.name} pays for dental treatment depends on your plan. Check your dental benefit and network, then confirm with the clinic before treatment.`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Insurance', href: '/insurance/' }, { label: insurer.name }]}
        tone="lime"
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#clinics" className="btn-ink">See clinic listings</Link>
          <Link href={searchHref} className="btn-ghost">Search Dubai clinics</Link>
        </div>
      </PageHero>

      <div className="mx-auto max-w-5xl px-5">
        <Section id="clinics" title={`Clinics listing ${insurer.name}`}>
          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-slate-700">
            Listings show the insurer recorded by the clinic. Confirm that the branch and treating dentist are in your plan’s network before requesting treatment.
          </p>
          <ClinicList
            clinics={insurer.clinics}
            emptyText={`No clinic has confirmed ${insurer.name} on AppointPanda yet. Your insurer's provider list is the most reliable source; you can also ask any clinic when you request an appointment.`}
            moreHref={searchHref}
          />
        </Section>

        <Section eyebrow="Before treatment" title={`Check your ${insurer.name} dental cover`}>
          <BulletList items={insuranceQuestions} tone="lime" />
        </Section>

        <p className="rounded-2xl bg-tone-lime p-5 text-sm text-ink">
          <Link href="/insurance/#check-cover" className="font-semibold underline">Read the Dubai dental insurance checklist</Link>{' '}
          for help with direct billing, exclusions and annual limits.
        </p>

        <Section id="faq" eyebrow="FAQ" title="Common questions">
          <FaqList faqs={faqs} />
        </Section>

        {others.length > 0 && (
          <Section eyebrow="Other insurers" title="Other plans">
            <div className="flex flex-wrap gap-2">
              {others.map((o) => (
                <Link key={o.slug} href={`/insurance/${o.slug}/`} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink">{o.name}</Link>
              ))}
            </div>
          </Section>
        )}
        <p className="pb-14 text-xs text-zinc-500">
          AppointPanda is not an insurer or broker and is not affiliated with {insurer.name}. Plan names are used only to help you find clinics.
        </p>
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
  const insurer = await fetchInsurer(segs[0]);
  if (!insurer) return { notFound: true, revalidate: 86400 };
  if (segs.length > 1) {
    if (segs.length !== 2 || !['dubai', 'dxb'].includes(segs[1])) return { notFound: true };
    return { redirect: { destination: `/insurance/${insurer.slug}/`, permanent: true } };
  }
  const others = (await fetchInsurers().catch(() => [])).filter((i) => i.slug !== insurer.slug).slice(0, 12).map((i) => ({ name: i.name, slug: i.slug }));
  return { props: { insurer, others }, revalidate: 86400 };
};
