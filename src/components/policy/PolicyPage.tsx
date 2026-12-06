import type { ReactNode } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { SEOHead } from '@/components/seo/SEOHead';
import { JsonLd } from '@/components/guide/GuideBlocks';
import { CONTENT_REVIEWED } from '@/content';
import { breadcrumbSchema } from '@/content/schema';

export interface PolicySection {
  title: string;
  body: ReactNode;
}

/** Plain policy page: what we do, stated as it actually happens. */
export function PolicyPage({ path, title, metaTitle, description, intro, sections }: {
  path: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  sections: PolicySection[];
}) {
  const headings = sections.map((section) => ({
    ...section,
    id: section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  }));
  const crumbs = [{ name: 'Home', path: '/' }, { name: title, path }];
  return (
    <PageLayout>
      <SEOHead title={metaTitle} description={description} canonical={path} />
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero kicker="Policy" title={title} subtitle={intro} breadcrumbs={[{ label: 'Home', href: '/' }, { label: title }]} tone="sand" />
      <div className="mx-auto grid max-w-5xl gap-7 px-5 py-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="self-start rounded-3xl border border-black/10 bg-white p-5 lg:sticky lg:top-28">
          <p className="text-sm font-bold text-ink">On this page</p>
          <ul className="mt-3 space-y-2">
            {headings.map((section) => (
              <li key={section.id}><a href={`#${section.id}`} className="inline-block py-1 text-sm text-zinc-700 underline underline-offset-4 hover:text-primary">{section.title}</a></li>
            ))}
          </ul>
        </nav>
        <article className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          {headings.map((section) => (
            <section key={section.id} aria-labelledby={section.id} className="mb-8">
              <h2 id={section.id} className="display scroll-mt-28 text-3xl text-ink">{section.title}</h2>
              <div className="prose-guide mt-4 text-[15px]">{section.body}</div>
            </section>
          ))}
          <p className="border-t border-black/10 pt-5 text-xs text-zinc-600">
            Last updated <time dateTime={CONTENT_REVIEWED}>{new Date(CONTENT_REVIEWED).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dubai' })}</time>.
          </p>
        </article>
      </div>
    </PageLayout>
  );
}
