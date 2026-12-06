'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { CONTENT_REVIEWED, CONTENT_REVIEWED_LABEL, formatAed } from '@/content';
import { Crumbs } from '@/components/guide/GuideBlocks';
import { cn } from '@/lib/utils';

/**
 * Landing-page building blocks for treatment guides, reason pages and tools:
 * a hero with a price stat card and fact tiles, a two-column layout with a
 * sticky rail, a "jump to" table of contents and link cards for the rail.
 */

export interface HeroFact { label: string; value: string; note?: string; href?: string; icon?: ReactNode }

export function LandingHero({
  crumbs, label, title, answer, price, facts, actions, links, notice, byline = true,
}: {
  crumbs: { name: string; path: string }[];
  label: string;
  title: ReactNode;
  answer: string;
  /** Indicative price, shown as the stat card */
  price?: { label: string; from: number; to: number; unit: string; note?: string };
  facts: HeroFact[];
  /** Primary and secondary buttons */
  actions: ReactNode;
  /** Small text links under the buttons */
  links?: ReactNode;
  /** Prominent notice under the answer (e.g. emergency guidance) */
  notice?: ReactNode;
  byline?: boolean;
}) {
  return (
    <section className="px-3 pt-6 lg:px-6 lg:pt-10">
      <div className="mx-auto max-w-[1320px] px-3 pb-8 lg:px-6 lg:pb-12">
        <Crumbs items={crumbs} />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
          <div>
            <span className="chip-label">{label}</span>
            <h1 className="mt-5 text-[clamp(2.4rem,5.6vw,4.75rem)] font-light leading-[1.02] tracking-[-0.05em] text-ink lg:font-extralight">{title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-800 md:text-xl">{answer}</p>
            {notice && <div className="mt-6 max-w-2xl">{notice}</div>}
            {byline && (
              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-navy-800">
                <span className="dot" aria-hidden="true" />
                <span>
                  Written by the AppointPanda editorial team · Last reviewed{' '}
                  <time dateTime={CONTENT_REVIEWED}>{CONTENT_REVIEWED_LABEL}</time> ·{' '}
                  <Link prefetch={false} href="/editorial-policy/" className="underline underline-offset-2">How we write our guides</Link>
                </span>
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
            {links && <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-ink">{links}</div>}
          </div>

          <div>
            <div className="glass-card p-2.5">
              {price && (
                <div className="feature-card p-6">
                  <p className="module-label !text-navy-800"><span className="dot" aria-hidden="true" />{price.label}</p>
                  <p className="mt-4 flex items-baseline gap-2 text-ink">
                    <span className="text-sm font-medium text-navy-800">from</span>
                    <span className="kpi text-[clamp(2.75rem,5vw,3.75rem)]">{formatAed(price.from)}</span>
                  </p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/60" aria-hidden="true">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-ember/30 to-ember" />
                  </div>
                  <p className="mt-3 flex flex-wrap justify-between gap-x-3 text-sm text-navy-800">
                    <span>Range {formatAed(price.from)} – {formatAed(price.to)}</span>
                    <span>{price.unit}</span>
                  </p>
                  {price.note && <p className="mt-2 text-[13px] leading-relaxed text-navy-800">{price.note}</p>}
                </div>
              )}
              {facts.length > 0 && (
                <dl className={cn('grid gap-2.5', price && 'mt-2.5', facts.length > 1 && 'sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2')}>
                  {facts.map((f) => {
                    const body = (
                      <>
                        <dt className="flex items-center justify-between gap-2 text-[13px] font-medium text-navy-700">
                          <span className="flex items-center gap-2">{f.icon ?? <span className="dot" aria-hidden="true" />}{f.label}</span>
                          {f.href && <ArrowUpRight className="h-4 w-4 text-ink" aria-hidden="true" />}
                        </dt>
                        <dd className="mt-2 text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink">{f.value}</dd>
                        {f.note && <dd className="mt-1.5 text-[13px] leading-relaxed text-navy-700">{f.note}</dd>}
                      </>
                    );
                    return f.href ? (
                      <a key={f.label} href={f.href} className="block rounded-[20px] border border-navy-100 bg-white p-4 transition-colors hover:border-navy-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-600">{body}</a>
                    ) : (
                      <div key={f.label} className="rounded-[20px] border border-navy-100 bg-white p-4">{body}</div>
                    );
                  })}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Two columns from lg: content and a rail. `rail` scrolls with the page (link
 * cards); `sticky` (lead form and jump-to menu) then stays in view. On
 * small screens the rail is hidden and the mobile bar carries the form.
 */
export function RailLayout({ children, rail, sticky, className }: { children: ReactNode; rail?: ReactNode; sticky?: ReactNode; className?: string }) {
  return (
    <div className={cn('mx-auto max-w-[1320px] px-5 lg:px-9', className)}>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_368px] xl:gap-14">
        <div className="min-w-0">{children}</div>
        <aside aria-label="Get matched and page navigation" className="hidden lg:block">
          <div className="flex h-full flex-col gap-3 pb-10 pt-10">
            {rail}
            {sticky && <div className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-3 overflow-y-auto overscroll-contain rounded-[28px]">{sticky}</div>}
          </div>
        </aside>
      </div>
    </div>
  );
}

/** "Jump to" table of contents with the current section highlighted. */
export function JumpTo({ items, title = 'On this page' }: { items: { id: string; label: string }[]; title?: string }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);
  if (items.length === 0) return null;
  const current = items.find((i) => i.id === active);
  return (
    <nav aria-label={title} className="block-card-static">
      <details className="group [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-2 text-sm">
          <span className="flex min-w-0 items-center gap-2">
            <span className="dot" aria-hidden="true" />
            <span className="shrink-0 font-medium text-navy-700">{title}</span>
            {current && <span className="truncate font-medium text-ink">· {current.label}</span>}
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-ink transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </summary>
        <ol className="max-h-[40vh] space-y-0.5 overflow-y-auto px-3 pb-3">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? 'true' : undefined}
                className={cn(
                  'flex min-h-11 items-center rounded-xl px-2.5 py-1.5 text-[13.5px] leading-snug transition-colors',
                  active === i.id ? 'bg-ink font-medium text-white' : 'text-navy-800 hover:bg-mist hover:text-ink',
                )}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}

/** Compact list of links for the rail, e.g. "Clinics for implants by area". */
export function RailLinksCard({ title, links, more, limit = 8 }: { title: string; links: { href: string; label: string }[]; more?: { href: string; label: string }; limit?: number }) {
  if (links.length === 0 && !more) return null;
  const chip = (l: { href: string; label: string }) => (
    <li key={l.href}>
      <Link prefetch={false} href={l.href} className="inline-flex min-h-11 items-center rounded-full bg-mist px-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-white">{l.label}</Link>
    </li>
  );
  const rest = links.slice(limit);
  return (
    <div className="block-card-static p-4">
      <p className="module-label px-2 pb-2"><MapPin className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" />{title}</p>
      <ul className="flex flex-wrap gap-1.5 px-1">{links.slice(0, limit).map(chip)}</ul>
      {rest.length > 0 && (
        <details className="group mt-1.5 px-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full px-2 text-[13px] font-medium text-navy-800 hover:text-ink">
            <span className="group-open:hidden">+ {rest.length} more areas</span><span className="hidden group-open:inline">Fewer areas</span>
          </summary>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">{rest.map(chip)}</ul>
        </details>
      )}
      {more && (
        <Link prefetch={false} href={more.href} className="mt-3 flex min-h-10 items-center justify-between rounded-xl px-2 text-[13.5px] font-medium text-ink hover:bg-mist">
          {more.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

/** Card wrapper for module content (white, hairline, large radius). */
export function ModuleCard({ children, className, tone = 'white' }: { children: ReactNode; className?: string; tone?: 'white' | 'glass' | 'ink' | 'feature' }) {
  return (
    <div className={cn(
      tone === 'white' && 'block-card-static',
      tone === 'glass' && 'glass-card',
      tone === 'ink' && 'bg-ink rounded-[24px] text-white',
      tone === 'feature' && 'feature-card',
      'p-6 md:p-7',
      className,
    )}>
      {children}
    </div>
  );
}

/** Small card title inside a module (H3). */
export function ModuleTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn('flex items-center gap-2 text-[17px] font-semibold tracking-[-0.01em]', className)}><span className="dot" aria-hidden="true" />{children}</h3>;
}
