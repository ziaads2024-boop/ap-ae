import { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Tone } from '@/content/types';

interface PageHeroProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  badge?: string;
  highlight?: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
  size?: string;
  tone?: Tone;
  /** @deprecated The old hero showed fixed rating and patient numbers; it no longer shows any. */
  showTrust?: boolean;
}

// Page header in the portal style: no coloured panel, a huge light title on
// the page wash. It shows no ratings, clinic counts or patient numbers:
// figures like these must come from live data, not copy.
export function PageHero({ kicker, badge, title, subtitle, description, highlight, children, breadcrumbs }: PageHeroProps) {
  const label = kicker || badge;
  const text = subtitle || description;
  return (
    <section className="px-3 pt-6 lg:px-6 lg:pt-10">
      <div className="relative mx-auto max-w-[1320px] px-3 pb-10 lg:px-6 lg:pb-14">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-[13px] font-medium text-navy-800">
              {breadcrumbs.map((b, i) => (
                <li key={`${b.label}-${i}`} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-3 w-3 opacity-70" aria-hidden="true" />}
                  {b.href ? <Link href={b.href} className="inline-flex min-h-6 items-center hover:text-ink hover:underline">{b.label}</Link> : <span aria-current="page" className="text-ink">{b.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {label && <span className="chip-label">{label}</span>}
        <h1 className="mt-5 max-w-5xl text-[clamp(2.6rem,6.4vw,5.5rem)] font-light leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">
          {title}
          {highlight ? ` ${highlight}` : ''}
        </h1>
        {text && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-800 md:text-xl">{text}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
