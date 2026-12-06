import type { GetStaticProps } from 'next';
import { createServerSupabaseAdmin } from '@/lib/supabaseServer';
import BlogPage, { type BlogPageProps } from '@/pages/BlogPage';
import { BLOG_SUMMARY_FIELDS, blogSummary } from '@/lib/blog/publicPosts';

export default BlogPage;

export const getStaticProps: GetStaticProps<BlogPageProps> = async () => {
  const supabase = createServerSupabaseAdmin();
  if (!supabase) return { props: { posts: [], featuredSlugs: [] }, revalidate: 86400 };

  const [posts, featured] = await Promise.all([
    supabase.from('blog_posts')
      .select(BLOG_SUMMARY_FIELDS)
      .eq('status', 'published')
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false }),
    supabase.from('blog_posts')
      .select('slug')
      .eq('status', 'published')
      .filter('is_featured', 'eq', true)
      .order('published_at', { ascending: false, nullsFirst: false })
      .limit(3),
  ]);

  if (posts.error) throw new Error(`Could not load published dental articles: ${posts.error.message}`);

  return {
    props: {
      posts: (posts.data || []).map(blogSummary),
      featuredSlugs: (featured.data || []).map((post) => post.slug),
    },
    revalidate: 86400,
  };
};
