import Link from 'next/link';
import { ArrowUpRight, Calendar, Clock, User } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Crumbs, JsonLd } from '@/components/guide/GuideBlocks';
import { SEOHead } from '@/components/seo/SEOHead';
import { getContentBody, calculateReadingTime } from '@/lib/blogContent';
import { sanitizeCmsHtml } from '@/lib/security/sanitizeCmsHtml';
import { BlogDentistList } from '@/components/blog/BlogDentistList';
import { BlogFAQList } from '@/components/blog/BlogFAQList';
import { ArticleCard } from '@/components/blog/ArticleCard';
import type { BlogSummary } from '@/lib/blog/publicPosts';
import { liveImage, stripBlockedImages } from '@/lib/liveImage';
import { matchService } from '@/lib/searchUrl';
import { hasLocalGuide, SITE_URL, urls } from '@/content';
import { breadcrumbSchema } from '@/content/schema';

type BlogContentBlock = {
  id: string;
  type: "heading" | "image" | "dentist-list" | "faq-list";
  headingLevel?: "h1" | "h2" | "h3";
  headingText?: string;
  content?: string;
  imageUrl?: string;
  imageAlt?: string;
  clinicIds?: string[];
  clinicSlugs?: string[];
  locationLabel?: string;
  faqs?: Array<{ question: string; answer: string }>;
};

export interface BlogPostPageProps {
  post: Omit<BlogSummary, 'id'> & {
    content: unknown;
    tags: string[];
    updated_at: string | null;
    author_name: string | null;
    author_bio: string | null;
    author_avatar_url: string | null;
  };
  metadata: { title: string; description: string };
  relatedPosts: BlogSummary[];
}

export default function BlogPostPage({ post, metadata, relatedPosts }: BlogPostPageProps) {
  const canonical = `/blog/${post.slug}/`;
  const canonicalUrl = `${SITE_URL}${canonical}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dental articles', path: '/blog/' },
    { name: post.title, path: canonical },
  ];
  const byline = post.author_name || 'AppointPanda editorial team';
  const publicationDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dubai',
    })
    : null;

  const extractBlocksFromContent = (content: unknown): BlogContentBlock[] | null => {
    if (!content) return null;
    if (Array.isArray(content)) return content as BlogContentBlock[];
    if (typeof content === "object" && content !== null) {
      const obj = content as any;
      if (Array.isArray(obj.blocks)) return obj.blocks as BlogContentBlock[];
      if (obj.type === "json" && Array.isArray(obj.body)) return obj.body as BlogContentBlock[];
    }
    return null;
  };

  const contentBlocks = extractBlocksFromContent(post.content);
  const contentStringForReading = contentBlocks
    ? contentBlocks
      .map((b) => [b.headingText, b.content, b.imageAlt].filter(Boolean).join(" "))
      .join("\n")
    : getContentBody(post.content);
  const readingTime = calculateReadingTime(contentStringForReading);
  const featuredImage = liveImage(post.featured_image_url);
  const guide = matchService([post.title, ...post.tags].join(' '));
  const localGuide = guide && hasLocalGuide(guide.slug, 'dubai')
    ? urls.serviceEmirate('dubai', guide.slug)
    : null;

  // Check if content contains HTML tags (from n8n) or markdown
  const isHtmlContent = (content: string) => {
    return /<[a-z][\s\S]*>/i.test(content) && !content.includes('<!-- DENTIST_LIST:') && !content.includes('<!-- FAQ_LIST:');
  };

  // Parse special block markers from content
  const parseSpecialBlocks = (content: string): React.ReactNode[] => {
    const elements: React.ReactNode[] = [];
    const lines = content.split('\n');
    let currentTextBlock: string[] = [];
    let elementKey = 0;

    const flushTextBlock = () => {
      if (currentTextBlock.length > 0) {
        const textContent = currentTextBlock.join('\n');
        if (textContent.trim()) {
          elements.push(
            <div key={`text-${elementKey++}`}>
              {renderTextContent(textContent)}
            </div>
          );
        }
        currentTextBlock = [];
      }
    };

    for (const line of lines) {
      // Check for dentist list marker
      const dentistMatch = line.match(/<!-- DENTIST_LIST:(.+?) -->/);
      if (dentistMatch) {
        flushTextBlock();
        try {
          const data = JSON.parse(dentistMatch[1]);
          elements.push(
            <BlogDentistList
              key={`dentist-${elementKey++}`}
              clinicIds={data.clinicIds || []}
              locationLabel={data.locationLabel}
            />
          );
        } catch (e) {
          console.error('Failed to parse dentist list data:', e);
        }
        continue;
      }

      // Check for FAQ list marker
      const faqMatch = line.match(/<!-- FAQ_LIST:(.+?) -->/);
      if (faqMatch) {
        flushTextBlock();
        try {
          const data = JSON.parse(faqMatch[1]);
          elements.push(
            <BlogFAQList
              key={`faq-${elementKey++}`}
              faqs={data.faqs || []}
            />
          );
        } catch (e) {
          console.error('Failed to parse FAQ list data:', e);
        }
        continue;
      }

      currentTextBlock.push(line);
    }

    flushTextBlock();
    return elements;
  };

  // Render text content (markdown-like format with link support)
  const renderTextContent = (content: string): React.ReactNode[] => {
    return content
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('# ')) {
          return <h2 key={i} className="text-3xl font-bold mt-8 mb-4">{renderInlineContent(line.slice(2))}</h2>;
        } else if (line.startsWith('## ')) {
          return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{renderInlineContent(line.slice(3))}</h2>;
        } else if (line.startsWith('### ')) {
          return <h3 key={i} className="text-xl font-bold mt-6 mb-3">{renderInlineContent(line.slice(4))}</h3>;
        } else if (line.startsWith('- **')) {
          const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
          if (match) {
            return (
              <li key={i} className="ml-6 mb-2">
                <strong className="text-foreground">{match[1]}</strong>
                {match[2] && <span>: {renderInlineContent(match[2])}</span>}
              </li>
            );
          }
        } else if (line.startsWith('- ')) {
          return <li key={i} className="ml-6 mb-2">{renderInlineContent(line.slice(2))}</li>;
        } else if (line.match(/^\d+\.\s/)) {
          return <li key={i} className="ml-6 mb-2 list-decimal">{renderInlineContent(line.replace(/^\d+\.\s/, ''))}</li>;
        } else if (line.match(/^!\[.*?\]\(.*?\)$/)) {
          // Image markdown: ![alt](url)
          const imgMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
          if (imgMatch && !liveImage(imgMatch[2])) return null;
          if (imgMatch) {
            return (
              <figure key={i} className="my-6">
                <img
                  src={imgMatch[2]}
                  alt={imgMatch[1]}
                  className="w-full rounded-xl"
                  loading="lazy"
                />
                {imgMatch[1] && (
                  <figcaption className="text-sm text-muted-foreground text-center mt-2">
                    {imgMatch[1]}
                  </figcaption>
                )}
              </figure>
            );
          }
        } else if (line.trim() === '') {
          return <div key={i} className="h-4" />;
        } else {
          return <p key={i} className="mb-4 leading-relaxed">{renderInlineContent(line)}</p>;
        }
        return <p key={i} className="mb-4 leading-relaxed">{line}</p>;
      });
  };

  // Render inline content with links and bold text
  const renderInlineContent = (text: string): React.ReactNode => {
    // Parse markdown links [text](url) and bold **text**
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    const combinedRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*)/g;
    let match;

    while ((match = combinedRegex.exec(text)) !== null) {
      // Add text before match
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      if (match[2] && match[3]) {
        // It's a link [text](url)
        const linkUrl = match[3];
        const isExternal = linkUrl.startsWith('http');
        parts.push(
          isExternal ? (
            <a
              key={`link-${match.index}`}
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {match[2]}
            </a>
          ) : (
            <Link
              key={`link-${match.index}`}
              href={linkUrl}
              className="text-primary hover:underline"
            >
              {match[2]}
            </Link>
          )
        );
      } else if (match[4]) {
        // It's bold text **text**
        parts.push(<strong key={`bold-${match.index}`}>{match[4]}</strong>);
      }

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  // Main render content function
  const renderBlocks = (blocks: BlogContentBlock[]) => {
    return blocks.map((b, i) => {
      if (b.type === "dentist-list") {
        return (
          <BlogDentistList
            key={b.id || `dentist-${i}`}
            clinicIds={b.clinicIds || []}
            clinicSlugs={b.clinicSlugs || []}
            locationLabel={b.locationLabel}
            headingText={b.headingText}
          />
        );
      }

      if (b.type === "faq-list") {
        return <BlogFAQList key={b.id || `faq-${i}`} faqs={b.faqs || []} headingText={b.headingText} />;
      }

      if (b.type === "image" && liveImage(b.imageUrl)) {
        return (
          <figure key={b.id || `img-${i}`} className="my-6 not-prose">
            <img
              src={b.imageUrl}
              alt={b.imageAlt || "Blog image"}
              className="w-full rounded-xl"
              loading="lazy"
            />
            {b.imageAlt && (
              <figcaption className="text-sm text-muted-foreground text-center mt-2">
                {b.imageAlt}
              </figcaption>
            )}
          </figure>
        );
      }

      if (b.type === "heading") {
        // Never use h1 for content headings - only h2 and h3 (main title is already h1)
        const HTag = (b.headingLevel === "h3" ? "h3" : "h2") as "h2" | "h3";
        const headingClass =
          HTag === "h3"
            ? "text-xl font-bold mt-6 mb-3"
            : "text-2xl font-bold mt-8 mb-4";

        return (
          <div key={b.id || `heading-${i}`}>
            {b.headingText ? <HTag className={headingClass}>{renderInlineContent(b.headingText)}</HTag> : null}
            {b.content ? <div>{renderTextContent(b.content)}</div> : null}
          </div>
        );
      }

      return null;
    });
  };

  const renderContent = (rawContent: unknown) => {
    // Prefer structured blocks if present (prevents raw JSON from rendering as text)
    const blocks = extractBlocksFromContent(rawContent);
    if (blocks?.length) {
      return renderBlocks(blocks);
    }

    const content = getContentBody(rawContent);

    // If content contains HTML tags (and no special markers), render as HTML directly
    if (isHtmlContent(content)) {
      // Replace all H1 tags with H2 tags to avoid duplicate H1s (main title is already H1)
      const contentWithoutH1 = stripBlockedImages(sanitizeCmsHtml(
        content.replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>')
      ));
      return (
        <div
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: contentWithoutH1 }}
        />
      );
    }

    // Parse content with special block markers
    return parseSpecialBlocks(content);
  };

  const authorImage = liveImage(post.author_avatar_url);
  const imageUrl = new URL(featuredImage || '/og-image.png', SITE_URL).href;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: metadata.description,
    image: imageUrl,
    author: post.author_name
      ? { '@type': 'Person', name: post.author_name }
      : { '@type': 'Organization', name: byline, url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'AppointPanda', url: SITE_URL, logo: `${SITE_URL}/logo.png` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    ...(post.category && { articleSection: post.category }),
    ...(post.published_at && { datePublished: post.published_at }),
    ...(post.updated_at && { dateModified: post.updated_at }),
  };
  const shareUrl = encodeURIComponent(canonicalUrl);

  return (
    <PageLayout>
      <SEOHead
        title={metadata.title}
        description={metadata.description}
        canonical={canonical}
        ogType="article"
        ogImage={imageUrl}
        author={byline}
        publishedAt={post.published_at || undefined}
        modifiedAt={post.updated_at || undefined}
      />
      <JsonLd data={[articleSchema, breadcrumbSchema(crumbs)]} />

      <article className="mx-auto max-w-6xl px-5 pb-12 pt-5 sm:pt-7">
        <Crumbs items={crumbs} />
        <header className="mt-4 rounded-[2rem] bg-tone-sky px-6 py-8 sm:px-10 sm:py-12">
          {post.category && <p className="mb-3 text-sm font-semibold text-ink/80">{post.category}</p>}
          <h1 className="display max-w-4xl text-[clamp(2.25rem,5.5vw,4.5rem)] text-ink">{post.title}</h1>
          {post.excerpt && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/85">{post.excerpt}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/10 pt-4 text-sm text-ink/85">
            <span className="inline-flex items-center gap-2"><User aria-hidden="true" className="size-4" /> {byline}</span>
            {publicationDate && (
              <span className="inline-flex items-center gap-2">
                <Calendar aria-hidden="true" className="size-4" />
                <time dateTime={post.published_at || undefined}>{publicationDate}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-2"><Clock aria-hidden="true" className="size-4" /> {readingTime} min read</span>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/85">
            For advice about your symptoms or treatment, speak with a licensed dentist.{' '}
            <Link prefetch={false} href="/medical-review-policy/" className="font-semibold underline underline-offset-4">Read our medical review policy</Link>.
          </p>
        </header>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)]">
          <div className="min-w-0">
            {featuredImage && (
              <img src={featuredImage} alt="" decoding="async" className="mb-6 aspect-video w-full rounded-3xl bg-tone-sky object-cover" />
            )}
            <div className="rounded-3xl border border-black/10 bg-white p-5 sm:p-8">
              <div className="prose prose-lg blog-content max-w-none text-ink">
                {post.content ? renderContent(post.content) : <p>This article is currently unavailable.</p>}
              </div>
              {post.author_bio && (
                <div className="mt-8 flex items-start gap-4 border-t border-black/10 pt-6">
                  {authorImage && <img src={authorImage} alt="" loading="lazy" width={48} height={48} className="size-12 shrink-0 rounded-full object-cover" />}
                  <div>
                    <h2 className="font-bold text-ink">About {byline}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-700">{post.author_bio}</p>
                  </div>
                </div>
              )}
              <div className="mt-8 flex flex-wrap gap-4 border-t border-black/10 pt-6 text-sm">
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Share on Facebook</a>
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Share on X</a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Share on LinkedIn</a>
              </div>
            </div>
          </div>

          <aside className="space-y-4" aria-label="Dental care and editorial resources">
            <section className="rounded-3xl bg-tone-sky p-5">
              <h2 className="text-lg font-bold text-ink">Plan a dental visit</h2>
              <div className="mt-3 space-y-3 text-sm font-semibold text-ink">
                <Link prefetch={false} href={guide ? `/find-clinics/?specialty=${guide.slug}` : '/find-clinics/'} className="flex items-center justify-between gap-2 underline underline-offset-4">
                  Find a dentist in Dubai <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
                {localGuide && <Link prefetch={false} href={localGuide} className="block underline underline-offset-4">{guide?.name} in Dubai</Link>}
                <Link prefetch={false} href={guide ? urls.service(guide.slug) : urls.services} className="block underline underline-offset-4">
                  {guide ? `${guide.name} guide` : 'Browse treatment guides'}
                </Link>
                <Link prefetch={false} href="/tools/dental-cost-calculator/" className="block underline underline-offset-4">Estimate dental costs</Link>
              </div>
            </section>
            <section className="rounded-3xl border border-black/10 bg-white p-5">
              <h2 className="text-lg font-bold text-ink">Editorial standards</h2>
              <div className="mt-3 flex flex-col gap-2 text-sm font-semibold">
                <Link prefetch={false} href="/editorial-policy/" className="underline underline-offset-4">How we write our guides</Link>
                <Link prefetch={false} href="/contact/" className="underline underline-offset-4">Suggest a correction</Link>
              </div>
            </section>
          </aside>
        </div>
      </article>

      <section className="mx-auto max-w-6xl px-5 pb-14" aria-labelledby="more-articles">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 id="more-articles" className="display text-3xl text-ink sm:text-4xl">More dental articles</h2>
          <Link prefetch={false} href="/blog/" className="btn-ghost">Browse all articles</Link>
        </div>
        {relatedPosts.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((relatedPost) => <ArticleCard key={relatedPost.id} post={relatedPost} />)}
          </div>
        )}
      </section>
    </PageLayout>
  );
}
