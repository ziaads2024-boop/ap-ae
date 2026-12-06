import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { formatAed, type ServiceContent } from '@/content';
import { BulletList, Section } from './GuideBlocks';

export function ServiceGuideNavigation({ sections }: { sections: readonly (readonly [string, string])[] }) {
  return (
    <nav aria-label="On this page" className="border-b border-ink/10 py-5">
      <ul className="flex flex-wrap gap-2">
        {sections.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 text-sm font-semibold text-ink hover:border-primary hover:text-primary focus-visible:outline-primary">
              {label} <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ServiceGuideCosts({ service }: { service: ServiceContent }) {
  return (
    <Section id="cost" title={`${service.name} costs in AED`}>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
          <p className="text-sm font-semibold text-tone-lemon">Indicative UAE private-clinic range</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums sm:text-4xl">
            {formatAed(service.price.from)} to {formatAed(service.price.to)}
          </p>
          <p className="mt-2 text-sm text-zinc-200">{service.price.unit}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-200">{service.price.note}</p>
        </div>
        <div className="rounded-3xl border border-ink/10 bg-white p-6 sm:p-8">
          <h3 className="mb-4 text-lg font-semibold text-ink">What affects your quote</h3>
          <BulletList items={service.priceFactors} tone="lemon" />
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">
            Ask for a written, itemised quote after your assessment. Check which follow-up visits and any additional work it includes.
          </p>
          <Link prefetch={false} href="/tools/dental-cost-calculator/" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4">
            Explore the dental cost calculator <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
