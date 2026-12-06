import type { ComponentType, ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronRight, FileCheck2, Search, ShieldCheck, Stethoscope } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { JsonLd } from '@/components/guide/GuideBlocks';
import { CONTENT_REVIEWED } from '@/content';
import { breadcrumbSchema } from '@/content/schema';
import { cn } from '@/lib/utils';

/**
 * Landing-page hero in the portal style, shared by the static pages:
 * breadcrumbs, eyebrow chip, a very large light H1, a lead, primary actions
 * and an optional side module (feature card, quick links or live figures).
 */
export function PortalHero({ crumbs, kicker, title, subtitle, actions, aside, children, live = false }: {
  crumbs?: { label: string; href?: string }[];
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  /** Shows the small dark "Live in Dubai" pill next to the eyebrow */
  live?: boolean;
}) {
  return (
    <section className="px-3 pt-6 lg:px-6 lg:pt-10">
      <div className="mx-auto max-w-[1320px] px-2 pb-10 lg:px-6 lg:pb-14">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-[13px] font-medium text-navy-800">
              {crumbs.map((b, i) => (
                <li key={`${b.label}-${i}`} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-3 w-3 opacity-70" aria-hidden="true" />}
                  {b.href ? (
                    <Link href={b.href} className="inline-flex min-h-6 items-center hover:text-ink hover:underline">{b.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-ink">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={cn('grid gap-8', aside && 'items-end lg:grid-cols-[1.3fr_0.7fr] lg:gap-12')}>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {kicker && <span className="chip-label">{kicker}</span>}
              {live && (
                <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-white">
                  <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" /> Live in Dubai
                </span>
              )}
            </div>
            <h1 className="mt-5 max-w-[18ch] text-[clamp(2.6rem,6.4vw,5.5rem)] font-light leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">
              {title}
            </h1>
            {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-800 md:text-xl">{subtitle}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside && <div className="min-w-0">{aside}</div>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** Round icon + text tile used in hero side modules and trust strips. */
export function IconTile({ icon: Icon, title, text, className }: { icon: ComponentType<{ className?: string }>; title: string; text?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex gap-4 rounded-[22px] border border-navy-100 bg-white p-5', className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Icon className="h-[18px] w-[18px]" /></span>
      <div className="min-w-0">
        <p className="font-semibold text-ink">{title}</p>
        {text && <div className="mt-1 text-[15px] leading-relaxed text-navy-700">{text}</div>}
      </div>
    </div>
  );
}

/** Sticky side card that turns a reading page into a next step. */
export function ConversionCard({ title = 'Looking for a dentist?', text = 'Compare licensed clinics in Dubai by area, treatment and insurance, then send an appointment request.', className }: { title?: string; text?: string; className?: string }) {
  return (
    <div className={cn('feature-card p-6', className)}>
      <span className="chip-label">Next step</span>
      <p className="mt-4 text-[1.75rem] font-light leading-[1.1] tracking-[-0.04em] text-ink">{title}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-navy-800">{text}</p>
      <div className="mt-5 flex flex-col gap-2">
        <Link href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a dentist</Link>
        <Link href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
      </div>
    </div>
  );
}

const POLICY_LINKS = [
  { href: '/editorial-policy/', label: 'Editorial policy', icon: FileCheck2 },
  { href: '/medical-review-policy/', label: 'Medical review policy', icon: Stethoscope },
  { href: '/verification-policy/', label: 'Verification policy', icon: ShieldCheck },
];

export interface PolicySection {
  title: string;
  body: ReactNode;
}

const sectionId = (t: string, i: number) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `section-${i + 1}`;

/** Plain policy page: what we do, stated as it actually happens. */
export function PolicyPage({ path, title, metaTitle, description, intro, sections }: {
  path: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  sections: PolicySection[];
}) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: title, path }];
  const items = sections.map((s, i) => ({ ...s, id: sectionId(s.title, i) }));
  const updated = new Date(CONTENT_REVIEWED).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <PageLayout>
      <SEOHead title={metaTitle} description={description} canonical={path} />
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PortalHero
        kicker="Policy"
        title={title}
        subtitle={intro}
        crumbs={[{ label: 'Home', href: '/' }, { label: title }]}
        actions={<Link href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a dentist</Link>}
        aside={
          <div className="glass-card p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              <p className="module-label"><span className="dot" aria-hidden="true" />Our policies</p>
              <ul className="mt-3 space-y-1">
                {POLICY_LINKS.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={href === path ? 'page' : undefined}
                      className="group flex min-h-11 items-center justify-between gap-3 rounded-full px-2 py-1.5 text-[15px] font-medium text-ink hover:bg-mist aria-[current=page]:bg-ink aria-[current=page]:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="grid size-8 place-items-center rounded-full bg-mist text-ink group-aria-[current=page]:bg-white/15 group-aria-[current=page]:text-white" aria-hidden="true"><Icon className="h-4 w-4" /></span>
                        {label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-2 border-t border-navy-100 pt-4 text-[13px] text-navy-700">
                <span className="dot" aria-hidden="true" /> Last updated <time dateTime={CONTENT_REVIEWED}>{updated}</time>
              </p>
            </div>
          </div>
        }
      />
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 pb-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-9">
        <div className="space-y-3">
          {items.map((s, i) => (
            <section key={s.title} id={s.id} aria-labelledby={`${s.id}-h`} className="block-card-static scroll-mt-24 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-8 min-w-12 shrink-0 place-items-center rounded-full bg-ink px-3 text-sm font-medium text-white" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h2 id={`${s.id}-h`} className="text-[clamp(1.5rem,2.4vw,2rem)] font-light leading-tight tracking-[-0.035em] text-ink">{s.title}</h2>
                  <div className="prose-guide mt-4 text-[15px] [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-2">{s.body}</div>
                </div>
              </div>
            </section>
          ))}
          <p className="px-2 pt-3 text-[13px] text-navy-700">
            Last updated <time dateTime={CONTENT_REVIEWED}>{updated}</time>.
          </p>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page" className="block-card-static hidden p-5 lg:block">
            <p className="module-label"><span className="dot" aria-hidden="true" />On this page</p>
            <ol className="mt-3 space-y-0.5 text-sm">
              {items.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex min-h-10 items-center rounded-full px-3 text-navy-800 hover:bg-mist hover:text-ink">{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <ConversionCard className="mt-3" />
        </aside>
      </div>
    </PageLayout>
  );
}

export interface LegalSection {
  title: string;
  content: string;
}

/** Plain-text legal copy: blank lines split paragraphs, and blocks of "•" lines become real lists. */
function LegalText({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.every((l) => /^[•\-*]\s/.test(l))) {
          return <ul key={i}>{lines.map((l) => <li key={l}>{l.replace(/^[•\-*]\s*/, '')}</li>)}</ul>;
        }
        return <p key={i} className="whitespace-pre-line">{block}</p>;
      })}
    </>
  );
}

const slugify = (t: string) => t.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/**
 * Long legal document (privacy, terms) in the portal style: landing hero,
 * a sticky table of contents on desktop, and article typography from `.blog-content`.
 */
export function LegalDocument({ kicker, title, intro, highlights, preamble, sections, lastUpdated, lastUpdatedNote, contactPrompt }: {
  kicker: string;
  title: string;
  intro: string;
  highlights?: { icon?: ComponentType<{ className?: string }>; title: string; description?: string }[];
  preamble?: string;
  sections: LegalSection[];
  lastUpdated: string;
  lastUpdatedNote?: string;
  contactPrompt: string;
}) {
  const items = sections.map((sec, i) => ({ ...sec, id: slugify(sec.title) || `section-${i + 1}`, label: sec.title.replace(/^\d+\.\s*/, '') }));
  return (
    <>
      <PortalHero
        kicker={kicker}
        title={title}
        subtitle={intro}
        crumbs={[{ label: 'Home', href: '/' }, { label: title }]}
        actions={
          <>
            <Link href="/contact/" className="btn-ink">Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/find-clinics/" className="btn-ghost">Find a dentist</Link>
          </>
        }
        aside={
          <div className="glass-card p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              <p className="module-label"><span className="dot" aria-hidden="true" />Last updated</p>
              <p className="mt-3 text-[1.75rem] font-light leading-tight tracking-[-0.04em] text-ink">{lastUpdated}</p>
              {lastUpdatedNote && <p className="mt-1 text-[13px] text-navy-700">{lastUpdatedNote}</p>}
              <p className="mt-4 border-t border-navy-100 pt-4 text-[13px] text-navy-700">{items.length} sections</p>
            </div>
          </div>
        }
      >
        {highlights && highlights.length > 0 && (
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <li key={h.title} className="flex gap-3 rounded-[22px] border border-navy-100 bg-white p-4 sm:p-5">
                {h.icon && (
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><h.icon className="h-[18px] w-[18px]" /></span>
                )}
                <div>
                  <p className="text-sm font-semibold text-ink">{h.title}</p>
                  {h.description && <p className="mt-0.5 text-[13px] leading-relaxed text-navy-700">{h.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </PortalHero>
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-5 pb-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-9">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="block-card-static sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto p-4">
            <p className="module-label px-2"><span className="dot" aria-hidden="true" />On this page</p>
            <ol className="mt-3 space-y-0.5 text-sm">
              {items.map((it) => (
                <li key={it.id}>
                  <a href={`#${it.id}`} className="flex min-h-10 items-center rounded-full px-3 text-navy-800 hover:bg-mist hover:text-ink">{it.label}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <article className="block-card-static min-w-0 p-6 md:p-10">
          <p className="text-[13px] text-navy-700">
            <strong className="font-semibold text-ink">Last updated:</strong> {lastUpdated}
            {lastUpdatedNote ? ` · ${lastUpdatedNote}` : ''}
          </p>
          <div className="blog-content mt-6">
            {preamble && <p className="rounded-[20px] bg-mist p-5">{preamble}</p>}
            {items.map((it) => (
              <section key={it.id} id={it.id} aria-labelledby={`${it.id}-h`} className="scroll-mt-24">
                <h2 id={`${it.id}-h`}>{it.title}</h2>
                <LegalText text={it.content} />
              </section>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[22px] bg-mist p-6 sm:flex-row sm:items-center">
            <p className="text-navy-800">{contactPrompt}</p>
            <Link href="/contact/" className="btn-ink shrink-0">
              Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
