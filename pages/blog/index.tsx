import { GetStaticProps } from 'next';
import { createServerSupabaseAdmin } from '@/lib/supabaseServer';
import BlogPageComponent from '@/pages/BlogPage';
import retiredPosts from '@/lib/retiredPosts.json';
import { canonicalTreatment, serviceBySlug } from '@/content';
import { blogRewriteBySlug } from '@/content/blog';

// Edited rewrites (src/content/blog) replace the database title, excerpt and image
const withRewrite = (p: any) => {
  const r = blogRewriteBySlug(p.slug);
  return r ? { ...p, title: r.title, excerpt: r.excerpt, featured_image_url: null, author_name: 'AppointPanda editorial team', updated_at: r.dateModified } : p;
};

const BASE_URL = 'https://www.appointpanda.ae';

interface BlogIndexPageProps {
  posts: any[];
  featuredPosts: any[];
  popularStates: { name: string; slug: string }[];
  popularTreatments: { name: string; slug: string }[];
}

export default function BlogIndexPage(props: BlogIndexPageProps) {
  return (
    <>
      {/* Title, description, canonical and Open Graph come from SEOHead in BlogPage */}
      <BlogPageComponent {...props} />
    </>
  );
}

export const getStaticProps: GetStaticProps<BlogIndexPageProps> = async () => {
  const supabase = createServerSupabaseAdmin();

  if (!supabase) {
    return {
      props: {
        posts: [],
        featuredPosts: [],
        popularStates: [],
        popularTreatments: [],
      },
      revalidate: 86400,
    };
  }

  const [postsResult, featuredResult, statesResult, treatmentsResult] = await Promise.all([
    supabase
      .from('blog_posts')
      .select('id, slug, title, excerpt, tags, author_name, featured_image_url, published_at, created_at, is_featured')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .order('created_at', { ascending: false }),
    (supabase as any)
      .from('blog_posts')
      .select('id, slug, title, excerpt, tags, author_name, featured_image_url, published_at, created_at, is_featured')
      .eq('status', 'published')
      .eq('is_featured', true)
      .order('published_at', { ascending: false })
      .limit(3),
    supabase
      .from('states')
      .select('name, slug')
      .eq('is_active', true)
      .order('display_order')
      .limit(5),
    supabase
      .from('treatments')
      .select('name, slug')
      .eq('is_active', true)
      .order('display_order')
      .limit(8),
  ]);

  return {
    props: {
      posts: (postsResult.data || []).filter((p: any) => !(p.slug in retiredPosts)).map(withRewrite),
      featuredPosts: (featuredResult.data || []).filter((p: any) => !(p.slug in retiredPosts)).map(withRewrite),
      popularStates: statesResult.data || [],
      // Link only to live guides, under their current slugs (old database slugs redirect)
      popularTreatments: Array.from(new Map((treatmentsResult.data || [])
        .map((t: any) => serviceBySlug(canonicalTreatment(t.slug)))
        .filter(Boolean)
        .map((g: any) => [g.slug, { name: g.name, slug: g.slug }])).values()),
    },
    revalidate: 86400,
  };
};
