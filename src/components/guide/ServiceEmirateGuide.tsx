import Link from 'next/link';
import { AlertTriangle, ArrowRight, ArrowUpRight, Calculator, Check, Clock, LocateFixed, MapPin, Search, ShieldCheck } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import {
  emirates, formatAed, hasLocalGuide, insuranceNote, isLiveEmirate, services, urls,
  type EmirateContent, type ServiceContent, type ServiceEmirateContent, SITE_URL,
} from '@/content';
import { answerOf, costQuestionOf, costTableOf, headingOf, phraseOf } from '@/content/services';
import { dubaiAreaBySlug, reasonsForService } from '@/content/dubai';
import { breadcrumbSchema, clinicListSchema, faqSchema, serviceEmiratePageSchema } from '@/content/schema';
import {
  BulletList, ClinicList, FaqList, GuideCta, JsonLd, LinkTiles, MedicalNote, Section,
  type ClinicSummary,
} from './GuideBlocks';
import { CreditedImage } from './CreditedImage';
import { COST_CALCULATOR, CostTableBlock, SourceList } from './ServiceGuide';
import { imageForEmirate, imageForService } from '@/content/images';
import { areaServiceNote, areaServiceNotes } from '@/content/areaService';
import type { DubaiServiceEmirateContent } from '@/content/serviceEmirates';
import { RelatedArticles, relatedArticlesFor } from './RelatedArticles';
import { JumpTo, LandingHero, ModuleCard, ModuleTitle, RailLayout, RailLinksCard } from '@/components/conversion/GuideLanding';
import { LeadCaptureCard, MobileLeadBar } from '@/components/conversion/LeadCapture';

export function serviceEmirateMeta(service: ServiceContent, emirate: EmirateContent, local?: ServiceEmirateContent) {
  const heading = headingOf(service);
  return {
    title: local?.metaTitle ?? `${heading} in ${emirate.name}: Prices, Clinics & Areas`,
    description: local?.metaDescription
      ?? `${heading} in ${emirate.name}: ${emirate.regulator.short} licensing, insurance, indicative prices from ${formatAed(service.price.from)} and where to find licensed clinics.`,
  };
}

function CheckList({ items, tone = 'ok' }: { items: string[]; tone?: 'ok' | 'warn' }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-navy-800">
          <span className={tone === 'ok' ? 'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-white' : 'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-coral-light text-ember-600'} aria-hidden="true">
            {tone === 'ok' ? <Check className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ServiceEmirateGuide({
  service, emirate, local, clinics,
}: { service: ServiceContent; emirate: EmirateContent; local: ServiceEmirateContent; clinics: ClinicSummary[] }) {
  const path = urls.serviceEmirate(emirate.slug, service.slug);
  // Dubai guides carry extra, optional fields (H1, tiered price table, quote checklist,
  // "how to choose" and treatment-specific sections). Other emirates leave them unset.
  const extra = local as DubaiServiceEmirateContent;
  const heading = extra.heading ?? headingOf(service);
  const phrase = phraseOf(service);
  const { title, description } = serviceEmirateMeta(service, emirate, local);
  const isDubai = emirate.slug === 'dubai';
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: emirate.name, path: urls.emirate(emirate.slug) },
    { name: `${heading} in ${emirate.name}`, path },
  ];
  // Treatment-specific FAQs only (no sitewide question repeated on every page).
  // These same FAQs feed the FAQPage schema below.
  const faqs = local.faqs;
  const otherEmirates = emirates.filter((e) => e.slug !== emirate.slug && isLiveEmirate(e.slug) && hasLocalGuide(service.slug, e.slug));
  const otherServices = services.filter((s) => s.slug !== service.slug && hasLocalGuide(s.slug, emirate.slug));
  // Every Dubai area with a written page for this treatment (src/content/areaService)
  const areaPages = areaServiceNotes.filter((n) => n.service === service.slug && dubaiAreaBySlug(n.area));
  const areas = isDubai
    ? (local.areas ?? []).map((a) => ({ ...a, area: dubaiAreaBySlug(a.slug) })).filter((a) => a.area)
    : [];
  const reasons = isDubai ? reasonsForService(service.slug) : [];
  const heroImage = imageForEmirate(emirate.slug);
  const treatmentImage = imageForService(service.slug);
  const table = extra.costTable ?? costTableOf(service);
  const finder = isDubai ? `/find-clinics/?specialty=${service.slug}` : `/find-clinics/?emirate=${emirate.slug}&specialty=${service.slug}`;
  const regulation = local.regulation ?? [emirate.regulator.note, emirate.regulator.checkLicence];
  const insurance = local.insurance ?? [insuranceNote(service, emirate)];
  const sources = [...(local.sources ?? []), ...(service.sources ?? [])];
  // Only the live emirate takes requests; coming-soon emirates show the guide without the form.
  const takesLeads = isLiveEmirate(emirate.slug);
  const hasArticles = relatedArticlesFor(service.slug).length > 0;

  const toc = [
    { id: 'local', label: `Before you book in ${emirate.name}` },
    { id: 'cost', label: 'Cost' },
    ...(extra.quote ? [{ id: 'quote', label: 'What a quote should include' }] : []),
    { id: 'insurance', label: 'Insurance' },
    { id: 'licensing', label: 'Licensing' },
    ...(extra.choose ? [{ id: 'how-to-choose', label: 'How to choose' }] : []),
    ...(extra.sections ?? []).map((s) => ({ id: s.id, label: s.eyebrow ?? s.title })),
    ...(areas.length > 0 ? [{ id: 'areas', label: 'Where to look' }] : []),
    ...(isDubai && areaPages.length > 0 ? [{ id: 'by-area', label: 'By area' }] : []),
    ...(reasons.length > 0 ? [{ id: 'reasons', label: 'Reasons people book' }] : []),
    { id: 'process', label: 'What to expect' },
    ...(!extra.choose ? [{ id: 'questions', label: 'Questions to ask' }] : []),
    { id: 'clinics', label: 'Clinics' },
    ...(hasArticles ? [{ id: 'articles', label: 'Further reading' }] : []),
    { id: 'faq', label: 'FAQ' },
    ...(sources.length > 0 ? [{ id: 'sources', label: 'Sources' }] : []),
  ];

  const lead = {
    source: `guide:${service.slug}`,
    topic: `${heading} (${emirate.name} guide)`,
    title: 'Get matched with a clinic',
    intro: `Tell us your area and when suits you; we connect you with clinics in ${emirate.name} offering ${phrase}.`,
  };

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} ogImage={`${SITE_URL}${heroImage.src}`} />
      <JsonLd
        data={[
          serviceEmiratePageSchema(service, emirate, title, description, heroImage),
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          clinicListSchema(`${heading} clinics in ${emirate.name}`, clinics),
        ]}
      />

      <LandingHero
        crumbs={crumbs}
        label={`Local guide · ${emirate.name}`}
        title={extra.h1 ?? <>{heading} in{' '}<br />{emirate.name}</>}
        answer={local.answer ?? answerOf(service)}
        price={{ label: `Indicative cost in ${emirate.name}`, from: service.price.from, to: service.price.to, unit: service.price.unit, note: 'A guide only; ask for a written quote.' }}
        facts={[
          {
            label: `Licensing in ${emirate.name}`,
            value: isDubai ? 'DHA, or DHCC in Healthcare City' : emirate.regulator.name,
            note: emirate.regulator.checkLicence,
            href: '#licensing',
            icon: <ShieldCheck className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" />,
          },
          { label: 'Typical timeline', value: service.duration, href: '#process', icon: <Clock className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> },
        ]}
        actions={(
          <>
            <Link prefetch={false} href={finder} className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a clinic for {phrase} in {emirate.name}</Link>
            <a href="#cost" className="btn-ghost">Get prices <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </>
        )}
        links={(
          <>
            <Link prefetch={false} href={finder} className="inline-flex min-h-11 items-center gap-1.5 underline decoration-navy-200 underline-offset-4 hover:decoration-ink">Compare clinics in {emirate.name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link prefetch={false} href={`${finder}&near=me`} className="inline-flex min-h-11 items-center gap-1.5 underline decoration-navy-200 underline-offset-4 hover:decoration-ink"><LocateFixed className="h-4 w-4" aria-hidden="true" /> Near me</Link>
          </>
        )}
      />

      <RailLayout
        sticky={<><JumpTo items={toc} />{takesLeads && <LeadCaptureCard {...lead} />}</>}
        rail={(
          <>
            {isDubai && (
              <RailLinksCard
                title={`Clinics for ${phrase} by area`}
                links={areaPages.map((n) => ({ href: urls.dubaiAreaService(n.area, service.slug), label: dubaiAreaBySlug(n.area)!.name }))}
                more={{ href: finder, label: `All clinics in ${emirate.name}` }}
              />
            )}
          </>
        )}
      >
        <Section id="local" eyebrow={`${emirate.name} specifics`} title={`What to know before you book in ${emirate.name}`} className="!pt-6">
          <div className="prose-guide max-w-3xl">
            {(local.answer ? local.localNote : local.localNote.slice(1)).map((p) => <p key={p}>{p}</p>)}
            <p>{emirate.gettingThere}</p>
          </div>
        </Section>

        <Section id="cost" eyebrow="Cost" title={extra.costTitle ?? (isDubai ? costQuestionOf(service) : `${heading} prices in ${emirate.name}`)}>
          <CostTableBlock table={table} place={emirate.name} />
          {local.costNote && (
            <ModuleCard tone="glass" className="mt-3 !rounded-[24px]">
              <p className="max-w-3xl text-[15px] leading-relaxed text-navy-800">{local.costNote}</p>
            </ModuleCard>
          )}
          <Link prefetch={false} href={COST_CALCULATOR} className="btn-ghost mt-4">
            <Calculator className="h-4 w-4" aria-hidden="true" /> Estimate your total with the dental cost calculator
          </Link>
        </Section>

        {extra.quote && (
          <Section id="quote" eyebrow="Quotes" title={extra.quote.title}>
            <p className="mb-5 max-w-3xl text-[15px] leading-relaxed text-navy-800">{extra.quote.intro}</p>
            <div className="grid gap-3 xl:grid-cols-[1.2fr_1fr]">
              <ModuleCard>
                <CheckList items={extra.quote.include} />
              </ModuleCard>
              <ModuleCard tone="glass" className="!rounded-[24px]">
                <h3 className="text-lg font-semibold text-ink">{extra.quote.redFlagsTitle}</h3>
                <div className="mt-4"><CheckList items={extra.quote.redFlags} tone="warn" /></div>
              </ModuleCard>
            </div>
          </Section>
        )}

        <Section id="insurance" eyebrow="Insurance" title={`Does insurance cover ${phrase} in ${emirate.name}?`}>
          <div className="bg-ink rounded-[24px] p-7 text-[15px] leading-relaxed text-white/85">
            <span className="mb-4 grid size-11 place-items-center rounded-full bg-white/10" aria-hidden="true"><ShieldCheck className="h-5 w-5 text-white" /></span>
            {insurance.map((p) => <p key={p} className="mt-3 first:mt-0">{p}</p>)}
            <p className="mt-3 text-sm text-white/70">This is general guidance. Your policy wording and your insurer&apos;s pre-approval decide what is paid.</p>
          </div>
        </Section>

        <Section id="licensing" eyebrow="Regulation" title={extra.regulationTitle ?? `Who licenses dentists for ${phrase} in ${emirate.name}?`}>
          <div className="prose-guide max-w-3xl">
            {regulation.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Section>

        {extra.choose && (
          <Section id="how-to-choose" eyebrow="How to choose" title={extra.choose.title}>
            <div className="prose-guide max-w-3xl">
              {extra.choose.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-6 grid gap-3 xl:grid-cols-2">
              <ModuleCard>
                <ModuleTitle className="text-ink">Questions to ask at the consultation</ModuleTitle>
                <div className="mt-4"><BulletList items={extra.choose.questions} tone={emirate.tone} /></div>
              </ModuleCard>
              {extra.choose.redFlags && extra.choose.redFlags.length > 0 && (
                <ModuleCard tone="glass" className="!rounded-[24px]">
                  <h3 className="text-[17px] font-semibold text-ink">Red flags</h3>
                  <div className="mt-4"><CheckList items={extra.choose.redFlags} tone="warn" /></div>
                </ModuleCard>
              )}
            </div>
          </Section>
        )}

        {(extra.sections ?? []).map((s) => (
          <Section key={s.id} id={s.id} eyebrow={s.eyebrow} title={s.title}>
            {s.paragraphs && (
              <div className="prose-guide mb-6 max-w-3xl">
                {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            )}
            {s.table && <div className="mb-6"><CostTableBlock table={s.table} place={emirate.name} /></div>}
            {s.bullets && <ModuleCard><BulletList items={s.bullets} tone={emirate.tone} /></ModuleCard>}
            {s.after && (
              <div className="prose-guide mt-6 max-w-3xl">
                {s.after.map((p) => <p key={p}>{p}</p>)}
              </div>
            )}
          </Section>
        ))}

        {areas.length > 0 && (
          <Section id="areas" eyebrow="Where to look" title={`Where to look in ${emirate.name}`}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {areas.map(({ slug, note, area }) => (
                <li key={slug} className="block-card-static flex flex-col p-5">
                  <Link prefetch={false} href={urls.dubaiArea(slug)} className="group flex items-start justify-between gap-3 font-semibold text-ink">
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-ember-600" aria-hidden="true" /><span className="underline decoration-navy-200 underline-offset-2 group-hover:decoration-ink">Dentists in {area!.name}</span></span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-800">{note}</p>
                  {areaServiceNote(slug, service.slug) && (
                    <Link prefetch={false} href={urls.dubaiAreaService(slug, service.slug)} className="chip mt-3 self-start !text-[13px]">
                      {heading} in {area!.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {isDubai && areaPages.length > 0 && (
          <Section id="by-area" eyebrow="By area" title={`${heading} by area in Dubai`}>
            <div className="flex flex-wrap gap-2">
              {areaPages.map((n) => (
                <Link prefetch={false} key={n.area} href={urls.dubaiAreaService(n.area, service.slug)} className="chip bg-white">
                  <MapPin className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> {heading} in {dubaiAreaBySlug(n.area)?.name}
                </Link>
              ))}
            </div>
          </Section>
        )}

        {reasons.length > 0 && (
          <Section id="reasons" eyebrow="Not sure what you need?" title="Common reasons people book this">
            <div className="flex flex-wrap gap-2">
              {reasons.map((r) => (
                <Link prefetch={false} key={r.slug} href={urls.dubaiReason(r.slug)} className="chip">
                  {r.label}
                </Link>
              ))}
              <Link prefetch={false} href={urls.dubaiReasons} className="chip chip-active">All reasons for a visit <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
          </Section>
        )}

        <Section id="process" eyebrow="The treatment" title="What to expect at each stage">
          <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/60 p-1.5 shadow-card">
            <CreditedImage image={treatmentImage} sizes="(min-width: 1024px) 860px, 92vw" className="aspect-[21/9] rounded-[22px]" />
          </div>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {service.steps.map((step, i) => (
              <li key={step.title} className="block-card-static flex items-center gap-4 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold tabular-nums text-white" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <p className="font-semibold leading-snug text-ink">{step.title}</p>
              </li>
            ))}
          </ol>
          <Link prefetch={false} href={urls.service(service.slug)} className="btn-ghost mt-5">
            Read the full {phrase} guide: risks, alternatives and recovery <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Section>

        {!extra.choose && (
          <Section id="questions" eyebrow="Your consultation" title="Questions to ask the clinic">
            <ModuleCard><BulletList items={service.questionsToAsk} tone={emirate.tone} /></ModuleCard>
          </Section>
        )}

        <Section id="clinics" eyebrow="Clinics" title={`Clinics offering ${phrase} in ${emirate.name}`}>
          <ClinicList
            clinics={clinics}
            emptyText={`Clinics in ${emirate.name} have not yet confirmed on AppointPanda which treatments they offer.`}
            moreHref={finder}
          />
        </Section>

        <RelatedArticles service={service.slug} title={`Further reading on ${heading.toLowerCase()}`} />

        <Section id="faq" eyebrow="FAQ" title={`${heading} in ${emirate.name}: common questions`}>
          <FaqList faqs={faqs} />
        </Section>

        {sources.length > 0 && (
          <Section id="sources" eyebrow="References" title="Sources">
            <SourceList sources={sources} />
          </Section>
        )}

        {otherServices.length > 0 && (
          <Section eyebrow={`More in ${emirate.name}`} title={`Other treatment guides for ${emirate.name}`}>
            <LinkTiles columns={3} links={otherServices.map((s) => ({ href: urls.serviceEmirate(emirate.slug, s.slug), title: `${headingOf(s)} in ${emirate.name}`, tone: s.tone, image: imageForService(s.slug) }))} />
          </Section>
        )}

        {otherEmirates.length > 0 && (
          <Section eyebrow="Other emirates" title={`${heading} elsewhere in the UAE`}>
            <div className="flex flex-wrap gap-2">
              {otherEmirates.map((e) => (
                <Link prefetch={false} key={e.slug} href={urls.serviceEmirate(e.slug, service.slug)} className="chip">
                  {heading} in {e.name}
                </Link>
              ))}
            </div>
          </Section>
        )}

        <div className="pb-6">
          <MedicalNote />
        </div>
      </RailLayout>

      <GuideCta
        title={`Compare quotes for ${phrase} in ${emirate.name}`}
        text={`Shortlist two or three ${isDubai ? 'DHA- or DHCC-licensed' : 'licensed'} clinics, ask each for an itemised quote and compare what is included.`}
        href={finder}
        cta="Find a clinic"
      />

      {takesLeads && <MobileLeadBar {...lead} label={`From ${formatAed(service.price.from)} in ${emirate.name}`} sub={heading} />}
    </PageLayout>
  );
}
