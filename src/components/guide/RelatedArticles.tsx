import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { blogRewrites } from '@/content/blog';
import { Section } from './GuideBlocks';

/** Edited blog articles that support a treatment guide (from their relatedGuides). */
export const relatedArticlesFor = (service: string) => Object.values(blogRewrites).filter((p) => p.relatedGuides.includes(service));

export function RelatedArticles({ service, title }: { service: string; title: string }) {
  const posts = relatedArticlesFor(service);
  if (posts.length === 0) return null;
  return (
    <Section id="articles" eyebrow="Articles" title={title}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {posts.map((p, i) => (
          <li key={p.slug}>
            <Link prefetch={false} href={`/blog/${p.slug}/`} className={i === 0 && posts.length > 2 ? 'feature-card group flex h-full flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-600 motion-reduce:hover:translate-y-0' : 'block-card group flex h-full flex-col justify-between gap-6 p-6'}>
              <span>
                <span className="flex items-center gap-2 text-[13px] font-medium text-navy-700">
                  <BookOpen className="h-3.5 w-3.5 text-ember-600" aria-hidden="true" /> Article
                </span>
                <span className="mt-3 block text-[19px] font-medium leading-snug tracking-[-0.02em] text-ink">{p.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-navy-800">{p.excerpt}</span>
              </span>
              <span className="flex items-center justify-between text-sm font-medium text-ink">
                Read the article
                <span className="grid size-9 place-items-center rounded-full bg-mist transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
