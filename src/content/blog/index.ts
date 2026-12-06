import type { BlogRewrite } from './types';
import { postsA } from './posts-a';
import { postsB } from './posts-b';

export type { BlogRewrite, BlogFaq } from './types';

export const blogRewrites: Record<string, BlogRewrite> = Object.fromEntries(
  [...postsA, ...postsB].map((p) => [p.slug, p]),
);

export const blogRewriteBySlug = (slug: string): BlogRewrite | undefined => blogRewrites[slug];
