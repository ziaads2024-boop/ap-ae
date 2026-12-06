import type { GetStaticPaths, GetStaticProps } from 'next';
import BlogPostPage, { type BlogPostPageProps } from '@/pages/BlogPostPage';
import { BLOG_SUMMARY_FIELDS, blogMetadata, blogSummary } from '@/lib/blog/publicPosts';
import { editorialBody } from '@/lib/blog/editorialRevisions';
import { createServerSupabaseAdmin } from '@/lib/supabaseServer';

export default BlogPostPage;

export const getStaticPaths: GetStaticPaths = async () => {
  const supabase = createServerSupabaseAdmin();
  if (!supabase) return { paths: [], fallback: 'blocking' };

  const posts = await supabase.from('blog_posts').select('slug').eq('status', 'published');
  return {
    paths: (posts.data || []).map(({ slug }) => ({ params: { postSlug: slug } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<BlogPostPageProps> = async ({ params }) => {
  const slug = params?.postSlug;
  if (typeof slug !== 'string' || !/^[a-z0-9-]{1,160}$/i.test(slug)) return { notFound: true };

  const supabase = createServerSupabaseAdmin();
  if (!supabase) return { notFound: true, revalidate: 86400 };

  const result = await supabase.from('blog_posts')
    // Some deployments have meta_* columns and others use seo_*. Only public fields are serialized below.
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  // Throw on an upstream outage so ISR can keep serving a previously generated article.
  if (result.error) throw new Error(`Could not load a published dental article: ${result.error.message}`);
  if (!result.data) return { notFound: true, revalidate: 86400 };

  const row = result.data;
  const replacement = editorialBody(row.slug);
  const [authorResult, relatedResult] = await Promise.all([
    row.author_id && !replacement
      ? supabase.from('blog_authors')
        .select('name, bio, avatar_url')
        .eq('id', row.author_id)
        .eq('is_active', true)
        .maybeSingle()
      : null,
    row.category
      ? supabase.from('blog_posts')
        .select(BLOG_SUMMARY_FIELDS)
        .eq('status', 'published')
        .eq('category', row.category)
        .neq('slug', row.slug)
        .order('published_at', { ascending: false, nullsFirst: false })
        .limit(3)
      : null,
  ]);

  const post = blogSummary(row);
  const author = authorResult?.data;
  return {
    props: {
      post: {
        title: post.title,
        slug: post.slug,
        category: post.category,
        excerpt: post.excerpt,
        featured_image_url: post.featured_image_url,
        published_at: post.published_at,
        updated_at: post.updated_at,
        author_name: replacement ? null : author?.name || post.author_name,
        author_bio: author?.bio || null,
        author_avatar_url: author?.avatar_url || null,
        content: replacement || post.content,
        tags: post.tags || [],
      },
      metadata: blogMetadata(post),
      relatedPosts: (relatedResult?.data || []).map(blogSummary),
    },
    revalidate: 86400,
  };
};
