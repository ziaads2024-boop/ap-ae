import { useState } from 'react';
import Link from 'next/link';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { JsonLd } from '@/components/guide/GuideBlocks';
import { SEOHead } from '@/components/seo/SEOHead';
import { breadcrumbSchema } from '@/content/schema';
import { urls } from '@/content';
import type { BlogSummary } from '@/lib/blog/publicPosts';
import { cn } from '@/lib/utils';

export interface BlogPageProps {
  posts: BlogSummary[];
  featuredSlugs: string[];
}

export default function BlogPage({ posts, featuredSlugs }: BlogPageProps) {
  const [category, setCategory] = useState('');
  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))].sort();
  const featured = new Set(featuredSlugs);
  const featuredPosts = posts.filter((post) => featured.has(post.slug));
  const shownPosts = posts.filter((post) => category ? post.category === category : !featured.has(post.slug));

  return (
    <PageLayout>
      <SEOHead
        title="Dental Health Articles and Patient Guides"
        description="Read about dental symptoms, treatment, recovery and costs for Dubai patients. Find patient guides and links to dental clinics in Dubai."
        canonical="/blog/"
      />
      <JsonLd data={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Dental articles', path: '/blog/' }])]} />
      <PageHero
        title="Dental health articles"
        subtitle="Understand dental symptoms, compare treatment options and know what to ask at your next visit."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dental articles' }]}
        tone="sky"
      >
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <Link prefetch={false} href={urls.services} className="btn-ink">Browse treatment guides</Link>
          <Link prefetch={false} href="/editorial-policy/" className="btn-ghost">How we write our guides</Link>
        </div>
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:py-14">
        {!category && featuredPosts.length > 0 && (
          <section aria-labelledby="featured-articles">
            <h2 id="featured-articles" className="display mb-5 text-3xl text-ink sm:text-4xl">Featured articles</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post, index) => <ArticleCard key={post.id} post={post} lead={index === 0} />)}
            </div>
          </section>
        )}

        <section aria-labelledby="all-articles">
          <h2 id="all-articles" className="display mb-5 text-3xl text-ink sm:text-4xl">Browse articles</h2>
          {categories.length > 0 && (
            <div role="group" aria-label="Filter by topic" className="mb-6 flex flex-wrap gap-2">
              {['', ...categories].map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item || '')}
                  className={cn('min-h-11 rounded-full border border-black/15 px-4 text-sm font-semibold', category === item ? 'bg-ink text-white' : 'bg-white text-ink hover:border-primary')}
                >
                  {item || 'All topics'}
                </button>
              ))}
            </div>
          )}
          <p role="status" className="sr-only">{(category ? shownPosts.length : posts.length)} articles</p>
          {shownPosts.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shownPosts.map((post) => <ArticleCard key={post.id} post={post} />)}
            </div>
          ) : posts.length === 0 && (
            <p className="rounded-2xl border border-black/10 bg-white p-5 text-zinc-700">
              The article library is unavailable at the moment. You can still browse our <Link href={urls.services} className="font-semibold underline">treatment guides</Link>.
            </p>
          )}
        </section>
      </div>
    </PageLayout>
  );
}
