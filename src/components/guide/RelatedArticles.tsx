import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { blogRewrites } from '@/content/blog';
import { Section } from './GuideBlocks';

/** Edited blog articles that support a treatment guide (from their relatedGuides). */
export function RelatedArticles({ service, title }: { service: string; title: string }) {
  const posts = Object.values(blogRewrites).filter((p) => p.relatedGuides.includes(service));
  if (posts.length === 0) return null;
  return (
    <Section id="articles" eyebrow="Articles" title={title}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link prefetch={false} href={`/blog/${p.slug}/`} className="block-card flex h-full items-start justify-between gap-3 p-5">
              <span>
                <span className="block font-semibold leading-snug text-ink">{p.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-zinc-600">{p.excerpt}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
