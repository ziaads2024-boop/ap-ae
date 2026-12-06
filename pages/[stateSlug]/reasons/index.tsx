import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { AlertTriangle, ArrowUpRight, CalendarCheck, CalendarClock, Phone, Siren } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { GuideCta, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { LandingHero } from '@/components/conversion/GuideLanding';
import { LeadCaptureCard, MobileLeadBar } from '@/components/conversion/LeadCapture';
import { SITE_URL, toneClass, urls } from '@/content';
import { visitReasons } from '@/content/dubai';
import { breadcrumbSchema } from '@/content/schema';
import { cn } from '@/lib/utils';

const GROUPS = [
  { key: 'emergency', title: 'Today', id: 'today' },
  { key: 'soon', title: 'Within a few days', id: 'within-a-few-days' },
  { key: 'routine', title: 'Routine care', id: 'routine-care' },
] as const;
const TONE = { emergency: 'blush', soon: 'lemon', routine: 'lime' } as const;
const ICON = { emergency: Siren, soon: CalendarClock, routine: CalendarCheck } as const;

export default function DubaiReasonsIndex() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dubai', path: urls.emirate('dubai') },
    { name: 'Reasons for visit', path: urls.dubaiReasons },
  ];
  const count = (k: string) => visitReasons.filter((r) => r.urgency === k).length;
  return (
    <PageLayout>
      <SEOHead
        title="Dental Problems in Dubai: What to Do and Where to Go"
        description="Toothache, a swollen face, a broken or missing tooth, bleeding gums or a check-up: how urgent it is, what to do now, typical Dubai costs and where to find a dentist."
        canonical={urls.dubaiReasons}
      />
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Reasons for a dental visit in Dubai',
            url: `${SITE_URL}${urls.dubaiReasons}`,
            hasPart: visitReasons.map((r) => ({ '@type': 'MedicalWebPage', name: r.label, url: `${SITE_URL}${urls.dubaiReason(r.slug)}` })),
          },
        ]}
      />
      <LandingHero
        crumbs={crumbs}
        label="Dubai · start here"
        title={<>Dental problems in Dubai:{' '}<br />what to do and where to go</>}
        answer="Swelling from a tooth needs a dentist today; toothache, a broken tooth or a painful wisdom tooth within a few days; most other problems can wait for a routine visit. Pick the reason that fits best: each page explains what to do now, what it usually costs in Dubai and what to tell the clinic, then links to dentists by area."
        notice={(
          <aside role="note" className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[22px] border border-white/80 bg-white/75 p-4 backdrop-blur">
            <AlertTriangle className="h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-ink">Swelling near the eye or neck, or trouble breathing or swallowing? Call <strong>998</strong> or go to a hospital emergency department.</p>
            <a href="tel:998" className="btn-ink shrink-0"><Phone className="h-4 w-4" aria-hidden="true" /> Call 998</a>
          </aside>
        )}
        facts={GROUPS.filter((g) => count(g.key) > 0).map((g) => {
          const Icon = ICON[g.key];
          return { label: g.title, value: `${count(g.key)} reasons`, href: `#${g.id}`, icon: <Icon className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> };
        })}
        actions={(
          <>
            <a href="#today" className="btn-ink">Pick your reason</a>
            <Link prefetch={false} href="/find-clinics/?reason=checkup-and-cleaning" className="btn-ghost">Find a dentist</Link>
          </>
        )}
      />
      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_368px] lg:gap-12">
          <div className="min-w-0">
            {GROUPS.map((g) => {
              const items = visitReasons.filter((r) => r.urgency === g.key);
              if (!items.length) return null;
              const Icon = ICON[g.key];
              return (
                <Section key={g.key} id={g.id} title={g.title} className="first:!pt-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {items.map((r) => (
                      <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="block-card group flex flex-col justify-between p-6">
                        <span>
                          <span className="flex items-center justify-between gap-3">
                            <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-ink', toneClass[TONE[r.urgency]])}>
                              <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {g.title}
                            </span>
                            <span className="grid size-9 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                          </span>
                          <span className="mt-4 block text-[22px] font-medium leading-snug tracking-[-0.02em] text-ink">{r.label}</span>
                          <span className="mt-2 block text-sm leading-relaxed text-navy-800">{r.advice}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </Section>
              );
            })}
          </div>
          <aside aria-label="Get matched" className="hidden lg:block">
            <div className="sticky top-28 pb-10 pt-4">
              <LeadCaptureCard source="reason:index" topic="Dental problem (reasons hub)" intro="Not sure which fits? Leave your number and a clinic in your area or the AppointPanda team will call." />
            </div>
          </aside>
        </div>
      </div>
      <GuideCta title="Not sure? Start with a check-up" text="A dentist can assess the problem and explain your options." href="/find-clinics/?reason=checkup-and-cleaning" cta="Find a dentist" />
      <MobileLeadBar source="reason:index" topic="Dental problem (reasons hub)" label="Not sure what you need?" sub="Get matched with a Dubai clinic" secondary={{ href: 'tel:998', label: 'Call 998' }} />
    </PageLayout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({ paths: [{ params: { stateSlug: 'dubai' } }], fallback: false });
export const getStaticProps: GetStaticProps = async ({ params }) => (params?.stateSlug === 'dubai' ? { props: {} } : { notFound: true });
