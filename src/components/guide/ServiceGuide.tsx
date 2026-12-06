import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calculator, Clock, ExternalLink, HeartPulse, Hourglass, LocateFixed, MapPin, Search } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import {
  emirateBySlug, formatAed, hasLocalGuide, insuranceNote, serviceBySlug, urls,
  type ComparisonTable, type CostTable, type GuideSection, type ServiceContent, type Source, SITE_URL,
} from '@/content';
import { answerOf, costQuestionOf, costTableOf, headingOf, phraseOf } from '@/content/services';
import { dubaiAreaBySlug, reasonsForService } from '@/content/dubai';
import { areaServiceNotes } from '@/content/areaService';
import { breadcrumbSchema, faqSchema, servicePageSchema, clinicListSchema } from '@/content/schema';
import {
  BulletList, ClinicList, FaqList, GuideCta, JsonLd, LinkTiles, MedicalNote, Section,
  type ClinicSummary,
} from './GuideBlocks';
import { imageForEmirate, imageForService } from '@/content/images';
import { RelatedArticles, relatedArticlesFor } from './RelatedArticles';
import { JumpTo, LandingHero, ModuleCard, ModuleTitle, RailLayout, RailLinksCard } from '@/components/conversion/GuideLanding';
import { LeadCaptureCard, MobileLeadBar } from '@/components/conversion/LeadCapture';

export const COST_CALCULATOR = '/tools/dental-cost-calculator/';

const range = (from: number, to: number) => `${formatAed(from)} – ${formatAed(to)}`;

/**
 * Indicative price breakdown as a real HTML table (easier for search engines and AI answers to read).
 * Below the sm breakpoint each row becomes a small card; the table semantics stay.
 */
export function CostTableBlock({ table, place = 'Dubai' }: { table: CostTable; place?: string }) {
  return (
    <div className="block-card-static overflow-hidden">
      <table className="w-full border-collapse text-left text-[15px]">
        <caption className="px-5 pb-3 pt-5 text-left md:px-6">
          <span className="module-label"><span className="dot" aria-hidden="true" />Price card</span>
          <span className="mt-1 block text-[17px] font-semibold tracking-[-0.01em] text-ink">{table.caption}</span>
        </caption>
        <thead className="max-sm:sr-only">
          <tr className="border-y border-navy-100 bg-mist/70 text-[12.5px] font-medium text-navy-700">
            <th scope="col" className="px-6 py-2.5 font-medium">Treatment or item</th>
            <th scope="col" className="px-6 py-2.5 font-medium">Indicative range (AED)</th>
            <th scope="col" className="px-6 py-2.5 font-medium">Priced</th>
          </tr>
        </thead>
        <tbody className="max-sm:block max-sm:space-y-2 max-sm:px-3 max-sm:pb-3">
          {table.rows.map((row) => (
            <tr key={row.item} className="align-top max-sm:block max-sm:rounded-2xl max-sm:border max-sm:border-navy-100 max-sm:p-4 sm:border-b sm:border-navy-100/70 sm:last:border-0">
              <th scope="row" className="font-medium text-ink max-sm:block sm:px-6 sm:py-3.5">
                {row.item}
                {row.note && <span className="mt-0.5 block text-[13px] font-normal text-navy-700">{row.note}</span>}
              </th>
              <td className="font-semibold tabular-nums text-ink max-sm:mt-2 max-sm:inline-block max-sm:rounded-full max-sm:bg-tone-sand max-sm:px-3 max-sm:py-1 max-sm:text-sm sm:whitespace-nowrap sm:px-6 sm:py-3.5">
                {range(row.from, row.to)}
              </td>
              <td className="text-navy-700 max-sm:ml-2 max-sm:inline-block max-sm:text-sm sm:px-6 sm:py-3.5">{row.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="flex gap-2.5 border-t border-navy-100 bg-mist/50 px-5 py-4 text-sm leading-relaxed text-navy-700 md:px-6">
        <span className="dot mt-2" aria-hidden="true" />
        <span>
          Indicative ranges for private clinics in {place}, not quotes. Prices depend on your case and the clinic; ask for a written, itemised quote.
          {table.note ? ` ${table.note}` : ''}
        </span>
      </p>
    </div>
  );
}

const hostOf = (url: string) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
};

export function SourceList({ sources }: { sources: Source[] }) {
  const unique = sources.filter((s, i) => sources.findIndex((x) => x.url === s.url) === i);
  if (unique.length === 0) return null;
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {unique.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex h-full items-start justify-between gap-3 rounded-[20px] border border-navy-100 bg-white p-4 text-[15px] leading-snug transition-colors hover:border-navy-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-600">
            <span>
              <span className="font-medium text-ink underline decoration-navy-200 underline-offset-2 group-hover:decoration-ink">{s.label}</span>
              {hostOf(s.url) && <span className="mt-1 block text-[13px] text-navy-700">{hostOf(s.url)}</span>}
            </span>
            <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Side-by-side comparison as an HTML table, in a data card with a sticky first column. */
function ComparisonBlock({ table }: { table: ComparisonTable }) {
  return (
    <>
      {table.intro && <p className="prose-guide mb-5 max-w-3xl">{table.intro}</p>}
      <div className="block-card-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-navy-100 bg-mist/70 text-[12.5px] font-medium text-navy-700">
                {table.columns.map((c, i) => <th key={c} scope="col" className={i === 0 ? 'sticky left-0 z-[1] bg-[#F3F4F7] px-5 py-3 font-medium' : 'px-5 py-3 font-medium'}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.label} className="border-b border-navy-100/70 align-top last:border-0">
                  <th scope="row" className="sticky left-0 z-[1] bg-white px-5 py-3.5 font-semibold text-ink">
                    {row.slug && serviceBySlug(row.slug)
                      ? <Link prefetch={false} href={urls.service(row.slug)} className="underline decoration-navy-200 underline-offset-2 hover:decoration-ink">{row.label}</Link>
                      : row.label}
                  </th>
                  {row.cells.map((c, i) => <td key={i} className="px-5 py-3.5 leading-relaxed text-navy-800">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {table.note && <p className="border-t border-navy-100 bg-mist/50 px-5 py-4 text-sm leading-relaxed text-navy-700">{table.note}</p>}
      </div>
    </>
  );
}

function ExtraSection({ section }: { section: GuideSection }) {
  return (
    <Section id={section.id} title={section.title}>
      <div className="prose-guide max-w-3xl">
        {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
      {section.bullets && section.bullets.length > 0 && (
        <ModuleCard className="mt-5">
          <BulletList items={section.bullets} tone="sky" />
        </ModuleCard>
      )}
    </Section>
  );
}

/** Shorten a heading for the "jump to" list. */
const short = (s: string, max = 46) => (s.length > max ? `${s.slice(0, max - 1).replace(/[\s,:;]+\S*$/, '')}…` : s);

export function ServiceGuide({ service, clinics }: { service: ServiceContent; clinics: ClinicSummary[] }) {
  const path = urls.service(service.slug);
  const heading = headingOf(service);
  const phrase = phraseOf(service);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: urls.services },
    { name: heading, path },
  ];
  const related = service.related.map(serviceBySlug).filter(Boolean) as ServiceContent[];
  const heroImage = imageForService(service.slug);
  const dubai = emirateBySlug('dubai')!;
  // Only Dubai is live; coming-soon emirates are noindex, so they are not linked from here.
  // When a Dubai guide exists it owns the Dubai price, clinic and "near me" intent: this
  // page keeps a short AED summary and links across. Otherwise this page carries both.
  const dubaiGuide = hasLocalGuide(service.slug, 'dubai') ? urls.serviceEmirate('dubai', service.slug) : null;
  const dubaiLabel = service.dubaiLinkLabel ?? `${heading} prices and clinics in Dubai`;
  const reasons = reasonsForService(service.slug);
  const table = costTableOf(service);
  const costTitle = dubaiGuide ? costQuestionOf(service).replace(/ in Dubai\?$/, '?') : costQuestionOf(service);
  const sectionsAfterOverview = (service.sections ?? []).filter((s) => s.after === 'overview');
  const sectionsAfterCost = (service.sections ?? []).filter((s) => s.after !== 'overview');
  const finder = `/find-clinics/?specialty=${service.slug}`;
  const areaPages = areaServiceNotes
    .filter((n) => n.service === service.slug && dubaiAreaBySlug(n.area))
    .map((n) => ({ href: urls.dubaiAreaService(n.area, service.slug), label: dubaiAreaBySlug(n.area)!.name }));
  const hasArticles = relatedArticlesFor(service.slug).length > 0;
  const showDubai = !!dubaiGuide || reasons.length > 0;

  const toc = [
    { id: 'overview', label: 'Overview' },
    ...sectionsAfterOverview.map((s) => ({ id: s.id, label: short(s.title) })),
    { id: 'suitability', label: 'Who it suits' },
    { id: 'process', label: 'Step by step' },
    { id: 'recovery', label: 'Time and recovery' },
    ...(service.lifespan ? [{ id: 'lifespan', label: 'Lifespan' }] : []),
    { id: 'cost', label: 'Cost' },
    ...(service.comparison ? [{ id: 'compare', label: 'Compare your options' }] : []),
    ...sectionsAfterCost.map((s) => ({ id: s.id, label: short(s.title) })),
    { id: 'insurance', label: 'Insurance' },
    { id: 'risks', label: 'Risks and alternatives' },
    { id: 'questions', label: 'Questions to ask' },
    ...(showDubai ? [{ id: 'dubai', label: 'In Dubai' }] : []),
    { id: 'clinics', label: 'Clinics' },
    ...(hasArticles ? [{ id: 'articles', label: 'Articles' }] : []),
    { id: 'faq', label: 'FAQ' },
    ...(service.sources && service.sources.length > 0 ? [{ id: 'sources', label: 'Sources' }] : []),
  ];

  const lead = {
    source: `guide:${service.slug}`,
    topic: heading,
    title: 'Get matched with a clinic',
    intro: `Tell us where you are in Dubai and we will connect you with clinics offering ${phrase}.`,
  };

  return (
    <PageLayout>
      <SEOHead title={service.metaTitle} description={service.metaDescription} canonical={path} ogImage={`${SITE_URL}${heroImage.src}`} />
      <JsonLd
        data={[
          servicePageSchema(service, heroImage),
          breadcrumbSchema(crumbs),
          faqSchema(service.faqs),
          clinicListSchema(`${heading} clinics in Dubai`, clinics),
        ]}
      />

      <LandingHero
        crumbs={crumbs}
        label="Treatment guide"
        title={service.h1 ?? heading}
        answer={answerOf(service)}
        price={{ label: 'Indicative cost in Dubai', from: service.price.from, to: service.price.to, unit: service.price.unit, note: service.price.note }}
        facts={[
          { label: 'Treatment time', value: service.duration, href: '#recovery', icon: <Clock className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> },
          { label: 'Recovery', value: service.recovery, href: '#recovery', icon: <HeartPulse className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> },
          ...(service.lifespan ? [{ label: 'Lifespan', value: service.lifespan.title, href: '#lifespan', icon: <Hourglass className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> }] : []),
        ]}
        actions={(
          <>
            <Link prefetch={false} href={finder} className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a clinic for {phrase} in Dubai</Link>
            <Link prefetch={false} href={dubaiGuide ?? '#cost'} className="btn-ghost">Get prices <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </>
        )}
        links={(
          <>
            {dubaiGuide && (
              <Link prefetch={false} href={dubaiGuide} className="inline-flex min-h-11 items-center gap-1.5 underline decoration-navy-200 underline-offset-4 hover:decoration-ink"><MapPin className="h-4 w-4" aria-hidden="true" /> {dubaiLabel}</Link>
            )}
            <Link prefetch={false} href={`${finder}&near=me`} className="inline-flex min-h-11 items-center gap-1.5 underline decoration-navy-200 underline-offset-4 hover:decoration-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Near me</Link>
          </>
        )}
      />

      <RailLayout
        sticky={<><JumpTo items={toc} /><LeadCaptureCard {...lead} /></>}
        rail={(
          <>
            <RailLinksCard
              title={`Clinics for ${phrase} by area`}
              links={areaPages}
              more={dubaiGuide ? { href: dubaiGuide, label: dubaiLabel } : { href: finder, label: 'Search all Dubai clinics' }}
            />
          </>
        )}
      >
        <Section id="overview" eyebrow="Overview" title={service.overviewTitle ?? `What is ${phrase}?`} className="!pt-6">
          <div className="prose-guide max-w-3xl">
            {service.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Section>

        {sectionsAfterOverview.map((s) => <ExtraSection key={s.id} section={s} />)}

        <Section id="suitability" eyebrow="Is it right for you?" title="Who it suits, and who may need another option">
          <div className="grid gap-3 md:grid-cols-2">
            <ModuleCard tone="glass" className="!rounded-[24px]">
              <ModuleTitle className="mb-4 text-ink">Often a good fit</ModuleTitle>
              <BulletList items={service.goodFor} tone="lime" />
            </ModuleCard>
            {service.notIdealFor.length > 0 && (
              <ModuleCard>
                <ModuleTitle className="mb-4 text-ink">May need another option first</ModuleTitle>
                <BulletList items={service.notIdealFor} tone="blush" />
              </ModuleCard>
            )}
          </div>
        </Section>

        <Section id="process" eyebrow="Step by step" title="What happens during treatment?">
          <ol className="relative grid gap-3 md:grid-cols-2">
            {service.steps.map((step, i) => (
              <li key={step.title} className="block-card-static flex gap-4 p-5 md:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold tabular-nums text-white" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="pt-2 font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-navy-800">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="recovery" eyebrow="Time and recovery" title="How long it takes, recovery and aftercare">
          <div className="grid gap-3 md:grid-cols-2">
            <ModuleCard>
              <h3 className="flex items-center gap-2 font-semibold text-ink"><Clock className="h-4 w-4 text-ember-600" aria-hidden="true" /> How long it takes</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-800">{service.duration}.</p>
              <div className="my-5 h-px bg-navy-100" aria-hidden="true" />
              <h3 className="flex items-center gap-2 font-semibold text-ink"><HeartPulse className="h-4 w-4 text-ember-600" aria-hidden="true" /> Recovery</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-800">{service.recovery}</p>
            </ModuleCard>
            {service.aftercare && service.aftercare.length > 0 && (
              <ModuleCard tone="glass" className="!rounded-[24px]">
                <ModuleTitle className="mb-4 text-ink">Aftercare</ModuleTitle>
                <BulletList items={service.aftercare} tone="sky" />
              </ModuleCard>
            )}
          </div>
        </Section>

        {service.lifespan && (
          <Section id="lifespan" eyebrow="Lifespan" title={service.lifespan.title}>
            <div className="prose-guide max-w-3xl">
              {service.lifespan.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Section>
        )}

        <Section id="cost" eyebrow="Cost" title={costTitle}>
          {dubaiGuide ? (
            <div className="grid items-start gap-3 xl:grid-cols-[1.3fr_1fr]">
              <ModuleCard>
                <p className="text-ink">
                  <span className="kpi block whitespace-nowrap text-[2.5rem] tabular-nums">{formatAed(service.price.from)}</span>
                  <span className="mt-2 block text-sm text-navy-700">to {formatAed(service.price.to)} · {service.price.unit}</span>
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-navy-800">
                  {service.costSummary ?? `At private clinics in Dubai, ${phrase} typically costs ${range(service.price.from, service.price.to)} ${service.price.unit}. ${service.price.note}`}
                </p>
                <p className="mt-3 text-sm text-navy-700">Indicative ranges, not quotes. Ask any clinic for a written, itemised quote.</p>
                <h3 className="mb-4 mt-6 font-semibold text-ink">What changes the price</h3>
                <BulletList items={service.priceFactors} tone="lemon" />
              </ModuleCard>
              <div className="bg-ink flex flex-col justify-between gap-8 rounded-[24px] p-7 text-white">
                <div>
                  <p className="text-lg font-semibold leading-snug">{dubaiLabel}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    The Dubai guide has the full itemised AED price table, what quotes usually leave out, insurance, {dubai.regulator.short} and DHCC licensing and the areas where clinics are.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link prefetch={false} href={dubaiGuide} className="btn-ink">See Dubai prices <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link prefetch={false} href={COST_CALCULATOR} className="btn-ghost"><Calculator className="h-4 w-4" aria-hidden="true" /> Cost calculator</Link>
                </div>
              </div>
            </div>
          ) : (
            <>
              <CostTableBlock table={table} />
              <div className="mt-3 grid gap-3 xl:grid-cols-[1.1fr_1fr]">
                <ModuleCard>
                  <h3 className="mb-4 font-semibold text-ink">What changes the price</h3>
                  <BulletList items={service.priceFactors} tone="lemon" />
                </ModuleCard>
                <div className="bg-ink flex flex-col justify-between gap-4 rounded-[24px] p-7 text-white">
                  <span className="grid size-11 place-items-center rounded-full bg-white/10" aria-hidden="true"><Calculator className="h-5 w-5" /></span>
                  <p className="text-[15px] leading-relaxed text-white/80">
                    Estimate a total for your own plan, including scans, extras and insurance, with the cost calculator.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link prefetch={false} href={COST_CALCULATOR} className="btn-ink"><Calculator className="h-4 w-4" aria-hidden="true" /> Dental cost calculator</Link>
                    <Link prefetch={false} href={urls.services} className="btn-ghost">All treatment prices in Dubai</Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </Section>

        {service.comparison && (
          <Section id="compare" eyebrow="Compare your options" title={service.comparison.title}>
            <ComparisonBlock table={service.comparison} />
          </Section>
        )}

        {sectionsAfterCost.map((s) => <ExtraSection key={s.id} section={s} />)}

        <Section id="insurance" eyebrow="Insurance" title={dubaiGuide ? `Does insurance cover ${phrase}?` : `Does insurance in Dubai cover ${phrase}?`}>
          <ModuleCard tone="glass" className="!rounded-[24px]">
            <div className="prose-guide max-w-3xl">
              <p>{insuranceNote(service, dubai)}</p>
              <p>
                Ask the clinic to request pre-approval from your insurer before treatment, and keep the written answer.{' '}
                <Link prefetch={false} href="/insurance/" className="font-semibold text-ink underline">How dental insurance works in the UAE</Link>
              </p>
            </div>
          </ModuleCard>
        </Section>

        <Section id="risks" eyebrow="Know before you go" title="What are the risks, and what are the alternatives?">
          <div className="grid gap-3 md:grid-cols-2">
            <ModuleCard>
              <ModuleTitle className="mb-4 text-ink">Possible risks</ModuleTitle>
              <BulletList items={service.risks} tone="blush" />
            </ModuleCard>
            <ModuleCard>
              <ModuleTitle className="mb-4 text-ink">Alternatives to discuss</ModuleTitle>
              {service.alternatives.length ? (
                <ul className="divide-y divide-navy-100">
                  {service.alternatives.map((a) => (
                    <li key={a.name} className="py-3 text-[15px] leading-relaxed text-navy-800 first:pt-0 last:pb-0">
                      {a.slug && serviceBySlug(a.slug) ? <Link prefetch={false} href={urls.service(a.slug)} className="font-semibold text-ink underline decoration-navy-200 underline-offset-2 hover:decoration-ink">{a.name}</Link> : <strong className="text-ink">{a.name}</strong>}
                      {': '}{a.note}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[15px] text-navy-800">Your dentist will discuss whether another approach suits your situation.</p>
              )}
            </ModuleCard>
          </div>
        </Section>

        <Section id="questions" eyebrow="Your consultation" title="Questions to ask your dentist">
          <ol className="grid gap-2.5 md:grid-cols-2">
            {service.questionsToAsk.map((q, i) => (
              <li key={q} className="flex gap-3 rounded-[20px] border border-white/80 bg-white/70 p-4 text-[15px] font-medium leading-snug text-ink backdrop-blur">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-xs font-semibold tabular-nums text-navy-800" aria-hidden="true">{i + 1}</span>
                <span className="pt-0.5">“{q}”</span>
              </li>
            ))}
          </ol>
        </Section>

        {showDubai && (
          <Section id="dubai" eyebrow="Local guide" title={`${heading} in Dubai`}>
            {dubaiGuide && (
              <LinkTiles
                columns={2}
                links={[{
                  href: dubaiGuide,
                  title: dubaiLabel,
                  text: `Itemised AED prices, ${dubai.regulator.short} and DHCC licensing, insurance in Dubai and the areas where clinics are`,
                  tone: dubai.tone,
                  image: imageForEmirate('dubai'),
                }]}
              />
            )}
            {reasons.length > 0 && (
              <div className={dubaiGuide ? 'mt-6' : ''}>
                <h3 className="mb-3 font-semibold text-ink">Common reasons people book this</h3>
                <div className="flex flex-wrap gap-2">
                  {reasons.map((r) => (
                    <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="chip">
                      {r.label} in Dubai <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </Section>
        )}

        <Section id="clinics" eyebrow="Clinics" title={`Clinics in Dubai offering ${phrase}`}>
          <ClinicList
            clinics={clinics}
            emptyText="Clinics have not yet confirmed on AppointPanda which treatments they offer, so we do not list clinics for this treatment yet."
            moreHref={finder}
          />
        </Section>

        <RelatedArticles service={service.slug} title={`Articles about ${phrase}`} />

        <Section id="faq" eyebrow="FAQ" title={`Common questions about ${phrase}`}>
          <FaqList faqs={service.faqs} />
        </Section>

        {service.sources && service.sources.length > 0 && (
          <Section id="sources" eyebrow="References" title="Sources and how we wrote this guide">
            <SourceList sources={service.sources} />
            <p className="mt-4 text-sm leading-relaxed text-navy-700">
              Written by the AppointPanda editorial team. Clinical descriptions follow these public sources; this guide is general information, not a diagnosis. Prices are AppointPanda&apos;s indicative ranges for private clinics in Dubai, not quotes from any clinic.
            </p>
          </Section>
        )}

        {related.length > 0 && (
          <Section eyebrow="Keep reading" title="Related treatments">
            <LinkTiles columns={2} links={related.map((r) => ({ href: urls.service(r.slug), title: headingOf(r), text: r.summary, tone: r.tone, image: imageForService(r.slug) }))} />
          </Section>
        )}

        <div className="pb-6">
          <MedicalNote />
        </div>
      </RailLayout>

      <GuideCta
        title={`Get itemised quotes for ${phrase}`}
        text="Shortlist two or three DHA-licensed clinics in Dubai and send each a request. The clinic contacts you to confirm a time; ask for a written quote that lists every item, so you can compare like for like."
        href={dubaiGuide ?? finder}
        cta={dubaiGuide ? 'Compare Dubai clinics' : 'Find a clinic'}
      />

      <MobileLeadBar {...lead} label={`From ${formatAed(service.price.from)} in Dubai`} sub={heading} />
    </PageLayout>
  );
}
