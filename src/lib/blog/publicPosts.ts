import { getContentBody } from '@/lib/blogContent';
import { displayTitle } from '@/lib/displayTitle';

export const BLOG_SUMMARY_FIELDS = 'id, slug, title, category, excerpt, featured_image_url, published_at';

export interface BlogSummary {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  excerpt: string | null;
  featured_image_url: string | null;
  published_at: string | null;
}

// Correct misleading promises in legacy headlines without changing published URLs.
const legacyHeadlines: Record<string, { title: string; description: string }> = {
  'how-pull-out-tooth': {
    title: 'Loose tooth or toothache? When to see a dentist',
    description: 'Learn how loose baby teeth differ from loose adult teeth and when pain, injury or swelling needs dental care.',
  },
  'how-stop-toothache-immediately-home-remedies-work': {
    title: 'Toothache relief while waiting to see a dentist',
    description: 'Read about short-term steps for tooth pain, warning signs that need urgent attention and how to seek dental care in Dubai.',
  },
  'how-stop-tooth-pain-fast': {
    title: 'Tooth pain in Dubai: relief and when to get help',
    description: 'Learn about common causes of tooth pain, when to seek urgent dental care and what to expect at a Dubai clinic.',
  },
  'how-much-time-tighten-up-after-root-canal': {
    title: 'When does tenderness improve after a root canal?',
    description: 'Learn about tenderness after a root canal, what to ask at your follow-up and when to call your dentist.',
  },
};

function plainText(text: string) {
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function blogSummary<T extends BlogSummary>(post: T): T {
  const revision = legacyHeadlines[post.slug];
  return {
    ...post,
    title: revision?.title || displayTitle(plainText(post.title)),
    excerpt: revision?.description || plainText(post.excerpt || '') || null,
  };
}

export function blogMetadata(post: BlogSummary & {
  content: unknown;
  meta_title: string | null;
  meta_description: string | null;
  seo_title: string | null;
  seo_description: string | null;
}) {
  const revision = legacyHeadlines[post.slug];
  const title = revision?.title || plainText(post.meta_title || post.seo_title || '') || post.title;
  const description = revision?.description || plainText(post.meta_description || post.seo_description || '') ||
    post.excerpt || plainText(getContentBody(post.content));
  const boundary = description.lastIndexOf(' ', 157);
  const shortened = description.length > 158
    ? description.slice(0, boundary > 80 ? boundary : 157).trimEnd() + '…'
    : description;

  return { title, description: shortened || `Read about ${post.title} on AppointPanda.` };
}
