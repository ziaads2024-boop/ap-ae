import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import { createServerSupabaseAdmin } from '@/lib/supabaseServer';
import BlogPostPageComponent from '@/pages/BlogPostPage';
import { liveImage } from '@/lib/liveImage';
import { displayTitle } from '@/lib/displayTitle';
import { blogRewriteBySlug } from '@/content/blog';

const BASE_URL = 'https://www.appointpanda.ae';

const BlogPostPageWithSEO = ({ postSlug, postData, seoData, authorData }: {
    postSlug: string;
    postData: any;
    seoData: { title: string; description: string; canonical: string; ogImage?: string | null; author?: string; publishedAt?: string | null; modifiedAt?: string | null };
    authorData?: { name: string; slug: string; bio?: string; avatar_url?: string } | null;
}) => {
    // Title, description, canonical and Open Graph tags come from SEOHead in the
    // page component; this wrapper adds the Article and breadcrumb schema once.
    const headline = displayTitle(postData?.title) || seoData.title;
    const image = liveImage(seoData.ogImage) || `${BASE_URL}/og-image.png`;
    const articleSchema: Record<string, any> = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": headline,
        "description": seoData.description,
        "image": image,
        "author": authorData
            ? { "@type": "Person", "name": authorData.name, ...(authorData.bio ? { "description": authorData.bio } : {}) }
            : { "@type": "Organization", "name": "AppointPanda", "url": BASE_URL },
        "publisher": {
            "@type": "Organization",
            "name": "AppointPanda",
            "logo": { "@type": "ImageObject", "url": `${BASE_URL}/logo.png`, "width": 512, "height": 512 },
        },
        "mainEntityOfPage": { "@type": "WebPage", "@id": `${BASE_URL}${seoData.canonical}` },
        "articleSection": postData?.category || 'Dental Health',
    };
    if (seoData.publishedAt) articleSchema.datePublished = seoData.publishedAt;
    if (seoData.modifiedAt || seoData.publishedAt) articleSchema.dateModified = seoData.modifiedAt || seoData.publishedAt;

    return (
        <>
            <Head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        itemListElement: [
                            { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
                            { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog/` },
                            { "@type": "ListItem", position: 3, name: headline || postSlug, item: `${BASE_URL}${seoData.canonical}` },
                        ]
                    }) }}
                />
                {Array.isArray(postData?.faqs) && postData.faqs.length > 0 && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: postData.faqs.map((f: { q: string; a: string }) => ({
                                "@type": "Question",
                                name: f.q,
                                acceptedAnswer: { "@type": "Answer", text: f.a },
                            })),
                        }) }}
                    />
                )}
            </Head>
            <BlogPostPageComponent
                postSlugProp={postSlug}
                postDataProp={postData}
                seoDataProp={seoData}
            />
        </>
    );
};

export default BlogPostPageWithSEO;

// Generate static paths - use fallback blocking to avoid build timeouts
export const getStaticPaths: GetStaticPaths = async () => {
    try {
const supabase = createServerSupabaseAdmin();
        
        if (!supabase) {
            return { paths: [], fallback: 'blocking' };
        }
        
        const { data: posts } = await supabase
            .from('blog_posts')
            .select('slug');
        
        const paths = (posts || []).map((post) => ({
            params: { postSlug: post.slug }
        }));
        
        return { paths, fallback: 'blocking' };
    } catch (error) {
        console.error('Error generating blog paths:', error);
        return { paths: [], fallback: 'blocking' };
    }
};

// Convert to Static Site Generation
export const getStaticProps: GetStaticProps = async (ctx) => {
    const supabase = createServerSupabaseAdmin();
    const postSlug = ctx.params?.postSlug as string;

    if (!postSlug || !/^[a-z0-9-]{1,160}$/i.test(postSlug)) {
        return { notFound: true, revalidate: 86400 };
    }

    if (!supabase) {
        return {
            props: {
                postSlug,
                postData: null,
                seoData: {
                    title: 'Blog Post',
                    description: 'Read dental health articles from AppointPanda',
                    canonical: `/blog/${postSlug}/`,
                },
            },
            revalidate: 86400,
        };
    }

    // Direct query instead of React Query for faster build
    const postData = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", postSlug)
        .eq("status", "published")
        .maybeSingle()
        .then(r => r.data);
    
    if (!postData) {
        return { notFound: true };
    }

    // Edited rewrite (src/content/blog) replaces the generated database copy
    const rewrite = blogRewriteBySlug(postSlug);
    if (rewrite) {
        const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const faqHtml = rewrite.faqs.length
            ? `<h2>Frequently asked questions</h2>${rewrite.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
            : '';
        const sourcesHtml = rewrite.sources.length
            ? `<h2>Sources</h2><ul>${rewrite.sources.map((x) => `<li><a href="${x.url}" rel="noopener noreferrer nofollow" target="_blank">${esc(x.title)}</a></li>`).join('')}</ul>`
            : '';
        Object.assign(postData, {
            title: rewrite.title,
            meta_title: rewrite.metaTitle,
            meta_description: rewrite.metaDescription,
            seo_title: rewrite.metaTitle,
            seo_description: rewrite.metaDescription,
            excerpt: rewrite.excerpt,
            content: `${rewrite.html}${faqHtml}${sourcesHtml}`,
            updated_at: rewrite.dateModified,
            // Generated hero images are not used with rewrites
            featured_image_url: null,
            tags: rewrite.relatedGuides,
            faqs: rewrite.faqs,
            // Rewrites are by the editorial team, not the imported author profile
            author_id: null,
            author_name: 'AppointPanda editorial team',
        });
    }

    const metaTitle = postData.meta_title || postData.title || 'Blog Post';
    const metaDescription = postData.meta_description || postData.excerpt || postData.content?.slice(0, 160) || 'Read our blog post';
    const canonical = `/blog/${postSlug}/`;
    const ogImage = postData.featured_image_url || null;

    // Fetch author data if author_id exists
    let authorData = null;
    if (postData.author_id) {
        authorData = await supabase
            .from('blog_authors')
            .select('name, slug, bio, avatar_url')
            .eq('id', postData.author_id)
            .eq('is_active', true)
            .maybeSingle()
            .then(r => r.data);
        
        // Merge author data into postData for the component
        if (authorData) {
            (postData as any).author_name = authorData.name;
            (postData as any).author_bio = authorData.bio;
            (postData as any).author_avatar_url = authorData.avatar_url;
        }
    }

    return { 
        props: {
            postSlug,
            postData,
            seoData: {
                title: metaTitle,
                description: metaDescription,
                canonical,
                ogImage,
                author: postData.author_name || 'AppointPanda Team',
                // published_at was never filled for imported posts; fall back to when the row was created
                publishedAt: postData.published_at || postData.created_at || null,
                modifiedAt: postData.updated_at || null,
            },
            authorData,
        },
        revalidate: 86400
    };
};
