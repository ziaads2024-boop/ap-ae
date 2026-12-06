import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { AlertTriangle, ArrowRight, ArrowUpRight, Clock, MapPin, MessageSquareText, Phone, SlidersHorizontal, Stethoscope } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { FaqList, GuideCta, JsonLd, LinkTiles, MedicalNote, Section } from '@/components/guide/GuideBlocks';
import { JumpTo, LandingHero, RailLayout, RailLinksCard } from '@/components/conversion/GuideLanding';
import { LeadCaptureCard, MobileLeadBar } from '@/components/conversion/LeadCapture';
import { CONTENT_REVIEWED, formatAed, hasLocalGuide, serviceBySlug, SITE_URL, urls, type ServiceContent } from '@/content';
import { clip, fitTitle } from '@/lib/metaText';
import { DUBAI_BIGGEST_AREAS, dubaiAreaBySlug, visitReasons, visitReasonBySlug, type DubaiArea, type VisitReason } from '@/content/dubai';
import { breadcrumbSchema, faqSchema } from '@/content/schema';
import { imageForService } from '@/content/images';
import { cn } from '@/lib/utils';

// "Why are you visiting?" pages for Dubai, organised the way patients describe
// the problem (toothache, swelling, missing tooth...).

const URGENCY_LABEL = { emergency: 'See a dentist today', soon: 'See a dentist within a few days', routine: 'Book a routine visit' } as const;
// The six Dubai areas with the most listed dental clinics, then other busy districts
const POPULAR_AREAS = [...DUBAI_BIGGEST_AREAS, 'business-bay', 'dubai-marina', 'mirdif', 'karama', 'bur-dubai', 'jvc'];

export default function DubaiReasonPage({ reasonSlug }: { reasonSlug: string }) {
  const reason = visitReasonBySlug(reasonSlug) as VisitReason;
  const path = urls.dubaiReason(reason.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dubai', path: urls.emirate('dubai') },
    { name: 'Reasons for visit', path: urls.dubaiReasons },
    { name: reason.label, path },
  ];
  const treatments = reason.services.map(serviceBySlug).filter(Boolean) as ServiceContent[];
  const image = imageForService(treatments[0]?.slug || 'teeth-cleaning');
  const title = reason.title || fitTitle(`${reason.label} in Dubai`, ': When to See a Dentist', 50);
  const description = clip(`${reason.advice} What to do now, typical Dubai costs and where to find a dentist.`);
  const areas = POPULAR_AREAS.map(dubaiAreaBySlug).filter(Boolean) as DubaiArea[];
  const treatmentHref = (slug: string) => (hasLocalGuide(slug, 'dubai') ? urls.serviceEmirate('dubai', slug) : urls.service(slug));
  const emergency = reason.urgency === 'emergency';
  const first = treatments[0];
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    url: `${SITE_URL}${path}`,
    name: title,
    description,
    lastReviewed: CONTENT_REVIEWED,
    about: { '@type': 'MedicalSignOrSymptom', name: reason.label },
    mainContentOfPage: { '@type': 'WebPageElement', cssSelector: '#steps' },
  };

  const toc = [
    { id: 'steps', label: 'What to do now' },
    { id: 'tell', label: 'What to tell the clinic' },
    ...(reason.detail && reason.detail.length > 0 ? [{ id: 'explained', label: 'What it usually means' }] : []),
    ...(treatments.length > 0 ? [{ id: 'treatments', label: 'Likely treatments' }] : []),
    { id: 'areas', label: 'Find a dentist by area' },
    { id: 'faq', label: 'FAQ' },
  ];

  const lead = {
    source: `reason:${reason.slug}`,
    topic: reason.label,
    title: emergency ? 'Get a call back from a clinic' : 'Get matched with a clinic',
    intro: emergency
      ? 'For pain or swelling today, leave your number and we pass it to clinics in your area. If symptoms are severe, do not wait: call 998.'
      : 'Tell us your area and when suits you; we connect you with a dentist nearby.',
  };

  const emergencyNotice = emergency ? (
    <aside role="note" className="bg-ink rounded-[24px] p-5 text-white shadow-elevated">
      <p className="flex items-center gap-2 text-[13px] font-medium text-white/80">
        <AlertTriangle className="h-4 w-4 text-tone-lemon" aria-hidden="true" /> Emergency guidance
      </p>
      <p className="mt-2 text-[15px] leading-relaxed">If swelling spreads towards your eye or neck, or you have difficulty breathing or swallowing, call <strong>998</strong> or go to a hospital emergency department now.</p>
      <a href="tel:998" className="btn-ink mt-4 w-full"><Phone className="h-4 w-4" aria-hidden="true" /> Call 998 (ambulance)</a>
    </aside>
  ) : null;

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} ogImage={`${SITE_URL}${image.src}`} />
      <JsonLd data={[howTo, breadcrumbSchema(crumbs), faqSchema(reason.faqs)]} />

      <LandingHero
        crumbs={crumbs}
        label={URGENCY_LABEL[reason.urgency]}
        title={reason.h1 || <>{reason.label} in Dubai:{' '}<br />what to do and when to see a dentist</>}
        answer={reason.advice}
        notice={emergencyNotice}
        price={first ? { label: `Typical cost: ${first.name}`, from: first.price.from, to: first.price.to, unit: first.price.unit } : undefined}
        facts={[
          { label: 'Urgency', value: URGENCY_LABEL[reason.urgency], href: '#steps', icon: <Clock className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> },
          ...(treatments.length > 0 ? [{ label: 'What the dentist may suggest', value: treatments.map((t) => t.name).join(', '), href: '#treatments', icon: <Stethoscope className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> }] : []),
        ]}
        actions={(
          <>
            <a href="#areas" className="btn-ink">Find a dentist by area <ArrowRight className="h-4 w-4" /></a>
            <Link prefetch={false} href={`/find-clinics/?reason=${reason.slug}`} className="btn-ghost"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Search with filters</Link>
          </>
        )}
      />

      <RailLayout
        sticky={<><JumpTo items={toc} /><LeadCaptureCard {...lead} eyebrow={emergency ? 'Fast call back' : 'Free, no obligation'} /></>}
        rail={(
          <>
            <RailLinksCard
              title="Dentists by area"
              limit={6}
              links={areas.map((a) => ({ href: urls.dubaiArea(a.slug), label: a.name }))}
              more={{ href: urls.emirate('dubai'), label: 'All Dubai areas' }}
            />
          </>
        )}
      >
        <Section id="steps" eyebrow="What to do now" title="Practical steps" className="!pt-6">
          <ol className="grid gap-3 md:grid-cols-2">
            {reason.steps.map((step, i) => (
              <li key={step} className={cn('flex gap-4 p-5 md:p-6', i === 0 && emergency ? 'feature-card' : 'block-card-static')}>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold tabular-nums text-white" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <p className="pt-2 text-[15px] leading-relaxed text-navy-800">{step}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="tell" eyebrow="When you book" title="What to tell the clinic">
          <p className="glass-card flex gap-4 !rounded-[24px] p-6 text-[15px] leading-relaxed text-ink">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist" aria-hidden="true"><MessageSquareText className="h-5 w-5" /></span>
            <span className="pt-2">{reason.whatToSay}</span>
          </p>
        </Section>

        {reason.detail && reason.detail.length > 0 && (
          <Section id="explained" eyebrow="What is going on" title={`${reason.label}: what it usually means`}>
            <div className="prose-guide max-w-3xl">{reason.detail.map((p) => <p key={p}>{p}</p>)}</div>
          </Section>
        )}

        {treatments.length > 0 && (
          <Section id="treatments" eyebrow="Likely treatments" title="What the dentist may suggest">
            <LinkTiles
              columns={2}
              links={treatments.map((t) => ({ href: treatmentHref(t.slug), title: hasLocalGuide(t.slug, 'dubai') ? `${t.name} in Dubai` : t.name, text: `${t.summary} Typically ${formatAed(t.price.from)}–${formatAed(t.price.to)} ${t.price.unit}.`, tone: t.tone, image: imageForService(t.slug) }))}
            />
          </Section>
        )}

        <Section id="areas" eyebrow="Where in Dubai?" title="Find a dentist by area">
          <div className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <Link prefetch={false} key={a.slug} href={urls.dubaiArea(a.slug)} className="chip bg-white">
                <MapPin className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> Dentists in {a.name}
              </Link>
            ))}
            <Link prefetch={false} href={urls.emirate('dubai')} className="chip chip-active">All Dubai areas <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-navy-800">
            {areas.slice(0, DUBAI_BIGGEST_AREAS.length - 1).map((a) => a.name).join(', ')} and {areas[DUBAI_BIGGEST_AREAS.length - 1]?.name} have the most listed dental clinics in Dubai. Each area page shows how many clinics there open on Friday or after 9 pm.
          </p>
          <p className="mt-2 text-sm text-navy-800">
            Or <Link prefetch={false} href={`/find-clinics/?reason=${reason.slug}&near=me`} className="font-semibold text-ink underline">search with filters near you</Link>.
          </p>
        </Section>

        <Section id="faq" eyebrow="FAQ" title={`${reason.label} in Dubai: common questions`}>
          <FaqList faqs={reason.faqs} />
        </Section>

        <Section eyebrow="Other reasons" title="Something else?">
          <div className="flex flex-wrap gap-2">
            {visitReasons.filter((r) => r.slug !== reason.slug).map((r) => (
              <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="chip">
                {r.urgency === 'emergency' && <span className="dot" aria-hidden="true" />}{r.label}
              </Link>
            ))}
          </div>
        </Section>

        <div className="pb-6">
          <MedicalNote />
        </div>
      </RailLayout>

      <GuideCta title="Request a dentist in Dubai" text="Choose a clinic, tell it why you are visiting, and it will call to confirm a time." href={`/find-clinics/?reason=${reason.slug}`} cta="Search with filters" />

      <MobileLeadBar
        {...lead}
        label={emergency ? 'Dentist today?' : 'Get matched with a clinic'}
        sub={URGENCY_LABEL[reason.urgency]}
        secondary={emergency ? { href: 'tel:998', label: 'Call 998' } : undefined}
      />
    </PageLayout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: visitReasons.map((r) => ({ params: { stateSlug: 'dubai', reasonSlug: r.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  if (params?.stateSlug !== 'dubai' || !visitReasonBySlug(params.reasonSlug as string)) return { notFound: true };
  return { props: { reasonSlug: params.reasonSlug } };
};
