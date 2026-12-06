import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { liveImage } from '@/lib/liveImage';
import type { BlogSummary } from '@/lib/blog/publicPosts';

export function ArticleCard({ post, lead = false }: { post: BlogSummary; lead?: boolean }) {
  const image = liveImage(post.featured_image_url);

  return (
    <article className="group h-full overflow-hidden rounded-[1.75rem] border border-black/10 bg-white transition hover:border-primary/50">
      <Link href={`/blog/${post.slug}/`} prefetch={false} className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary">
        {image && (
          <img
            src={image}
            alt=""
            loading={lead ? 'eager' : 'lazy'}
            decoding="async"
            className="aspect-[16/9] w-full bg-tone-sky object-cover"
          />
        )}
        <div className="flex flex-1 items-start gap-3 p-5 sm:p-6">
          <div className="min-w-0 flex-1">
            {post.category && <p className="text-xs font-semibold text-zinc-600">{post.category}</p>}
            <h3 className="mt-1 text-xl font-bold leading-tight text-ink group-hover:underline group-hover:decoration-primary group-hover:underline-offset-4">
              {post.title}
            </h3>
            {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-700">{post.excerpt}</p>}
          </div>
          <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
        </div>
      </Link>
    </article>
  );
}
