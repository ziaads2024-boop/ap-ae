import Link from "next/link";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/layout/PageLayout";
import { GuideCta } from "@/components/guide/GuideBlocks";
import { Skeleton } from "@/components/ui/skeleton";
import { SEOHead } from "@/components/seo/SEOHead";
import { getContentBody, calculateReadingTime } from "@/lib/blogContent";
import { sanitizeCmsHtml } from "@/lib/security/sanitizeCmsHtml";
import { BlogDentistList } from "@/components/blog/BlogDentistList";
import { BlogFAQList } from "@/components/blog/BlogFAQList";
import {
  Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin,
  MapPin, Search, Phone, ArrowRight, ArrowUpRight, BookOpen, ChevronRight, ListOrdered
} from "lucide-react";
import { format } from "date-fns";
import { liveImage, stripBlockedImages } from '@/lib/liveImage';
import { displayTitle } from '@/lib/displayTitle';
import { matchService } from '@/lib/searchUrl';
import { urls } from '@/content';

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

/** Heading anchor ids, de-duplicated in document order so the TOC and the article agree. */
const headingSlug = (text: string) =>
  text.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, ' ').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60) || 'section';
const makeIdGen = () => {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = headingSlug(text);
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  };
};
const plainText = (text: string) =>
  text
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&[a-z#0-9]+;/gi, '')
    .trim();

/** Adds ids to every <h2> in CMS HTML and returns the table of contents. */
const withHeadingIds = (html: string) => {
  const nextId = makeIdGen();
  const toc: { id: string; text: string }[] = [];
  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (whole, attrs: string | undefined, inner: string) => {
    const text = plainText(inner);
    if (!text) return whole;
    const existing = attrs?.match(/\sid=["']([^"']+)["']/i)?.[1];
    const id = existing || nextId(text);
    toc.push({ id, text });
    return existing ? whole : `<h2${attrs || ''} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
};

const BlogPostPage = ({ postSlugProp, postDataProp, seoDataProp, dehydratedStateProp }: {
    postSlugProp?: string;
    postDataProp?: any;
    seoDataProp?: { title: string; description: string; canonical: string };
    dehydratedStateProp?: any;
}) => {
  const routerQuery = useRouter().query;
  const slug = postSlugProp || routerQuery.postSlug as string || "";

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      return data;
    },
    initialData: postDataProp || undefined,
  });

  const { data: relatedPosts } = useQuery({
    queryKey: ["related-posts", post?.category],
    queryFn: async () => {
      if (!post?.category) return [];
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("status", "published")
        .eq("category", post.category)
        .neq("slug", slug)
        .order("published_at", { ascending: false })
        .limit(3);
      return data || [];
    },
    enabled: !!post?.category,
  });

  // Fetch popular states for sidebar
  const { data: popularStates } = useQuery({
    queryKey: ["popular-states-sidebar"],
    queryFn: async () => {
      const { data } = await supabase
        .from("states")
        .select("name, slug")
        .eq("is_active", true)
        .order("display_order")
        .limit(5);
      return data || [];
    },
  });

  // Fetch popular treatments for sidebar
  const { data: popularTreatments } = useQuery({
    queryKey: ["popular-treatments-sidebar"],
    queryFn: async () => {
      const { data } = await supabase
        .from("treatments")
        .select("name, slug")
        .eq("is_active", true)
        .order("display_order")
        .limit(6);
      return data || [];
    },
  });

  // Signal prerender when data is ready
  const isDataReady = !isLoading && !!post;

  if (isLoading) {
    return (
      <PageLayout>
        <SEOHead
          title="Loading..."
          description="Loading blog post..."
        />
        <div className="mx-auto max-w-6xl px-5 py-8">
          <Skeleton className="h-96 rounded-3xl mb-8" />
          <div className="max-w-3xl mx-auto space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </PageLayout>
    );
  }

  if (!post) {
    return (
      <PageLayout>
        <section className="mx-auto max-w-6xl px-5">
          <div className="text-center py-20">
            <span className="chip-label">Articles</span>
            <h1 className="mt-5 text-[clamp(2.6rem,6.4vw,5rem)] font-light leading-none tracking-[-0.05em] text-ink lg:font-extralight">Post not found</h1>
            <p className="mb-8 mt-5 text-lg text-navy-800">
              The blog post you're looking for doesn't exist.
            </p>
            <Link prefetch={false} href="/blog/" className="btn-ink">Back to articles</Link>
          </div>
        </section>
      </PageLayout>
    );
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog/" },
    { label: displayTitle(post.title) },
  ];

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
  // The treatment guide this post is about, for "read next" links
  const guide = matchService([post.title, ...(post.tags || [])].join(' '));

  // CMS HTML with h1s demoted to h2s (the title is the only h1) and anchor ids added
  const htmlBody = (content: string) => withHeadingIds(stripBlockedImages(sanitizeCmsHtml(
    content.replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>')
  )));
  // Ids used while rendering; the TOC below walks the same headings in the same order
  const renderId = makeIdGen();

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
          return <h2 key={i} id={renderId(plainText(line.slice(2)))}>{renderInlineContent(line.slice(2))}</h2>;
        } else if (line.startsWith('## ')) {
          return <h2 key={i} id={renderId(plainText(line.slice(3)))}>{renderInlineContent(line.slice(3))}</h2>;
        } else if (line.startsWith('### ')) {
          return <h3 key={i}>{renderInlineContent(line.slice(4))}</h3>;
        } else if (line.startsWith('- **')) {
          const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
          if (match) {
            return (
              <li key={i} className="ml-6 list-disc">
                <strong>{match[1]}</strong>
                {match[2] && <span>: {renderInlineContent(match[2])}</span>}
              </li>
            );
          }
        } else if (line.startsWith('- ')) {
          return <li key={i} className="ml-6 list-disc">{renderInlineContent(line.slice(2))}</li>;
        } else if (line.match(/^\d+\.\s/)) {
          return <li key={i} className="ml-6 list-decimal">{renderInlineContent(line.replace(/^\d+\.\s/, ''))}</li>;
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
                  <figcaption className="mt-2 text-center text-sm text-navy-700">
                    {imgMatch[1]}
                  </figcaption>
                )}
              </figure>
            );
          }
        } else if (line.trim() === '') {
          return null;
        } else {
          return <p key={i}>{renderInlineContent(line)}</p>;
        }
        return <p key={i}>{line}</p>;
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
            >
              {match[2]}
            </a>
          ) : (
            <Link
              key={`link-${match.index}`}
              href={linkUrl}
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
              <figcaption className="mt-2 text-center text-sm text-navy-700">
                {b.imageAlt}
              </figcaption>
            )}
          </figure>
        );
      }

      if (b.type === "heading") {
        // Never use h1 for content headings - only h2 and h3 (main title is already h1)
        const HTag = (b.headingLevel === "h3" ? "h3" : "h2") as "h2" | "h3";

        return (
          <div key={b.id || `heading-${i}`}>
            {b.headingText ? <HTag id={HTag === 'h2' ? renderId(plainText(b.headingText)) : undefined}>{renderInlineContent(b.headingText)}</HTag> : null}
            {b.content ? <div>{renderTextContent(b.content)}</div> : null}
          </div>
        );
      }

      return null;
    });
  };

  const buildToc = (rawContent: unknown): { id: string; text: string }[] => {
    const nextId = makeIdGen();
    const blocks = extractBlocksFromContent(rawContent);
    if (blocks?.length) {
      const toc: { id: string; text: string }[] = [];
      for (const b of blocks) {
        if (b.type === 'heading' && b.headingLevel !== 'h3' && b.headingText) {
          const text = plainText(b.headingText);
          toc.push({ id: nextId(text), text });
        }
        for (const line of (b.type === 'heading' && b.content ? b.content.split('\n') : [])) {
          const m = line.match(/^##? (.*)$/);
          if (m) { const text = plainText(m[1]); toc.push({ id: nextId(text), text }); }
        }
      }
      return toc;
    }
    const content = getContentBody(rawContent);
    if (isHtmlContent(content)) return htmlBody(content).toc;
    return content.split('\n').flatMap((line) => {
      if (/<!-- (DENTIST|FAQ)_LIST:/.test(line)) return [];
      const m = line.match(/^##? (.*)$/);
      if (!m) return [];
      const text = plainText(m[1]);
      return [{ id: nextId(text), text }];
    });
  };
  const toc = post.content ? buildToc(post.content).filter((t) => t.text) : [];
  const findHref = guide ? `/find-clinics/?specialty=${guide.slug}` : '/find-clinics/';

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
      return (
        <div
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: htmlBody(content).html }}
        />
      );
    }

    // Parse content with special block markers
    return parseSpecialBlocks(content);
  };

  return (
    <PageLayout>
      <SEOHead
        title={seoDataProp?.title || post.seo_title || post.title}
        description={seoDataProp?.description || post.seo_description || post.excerpt || `Read "${post.title}" on AppointPanda's dental health blog.`}
        canonical={seoDataProp?.canonical || `/blog/${post.slug}/`}
        ogType="article"
        ogImage={featuredImage || undefined}
        author={post.author_name || 'AppointPanda Team'}
        publishedAt={post.published_at || undefined}
        modifiedAt={post.updated_at || undefined}
        keywords={post.tags || ['dental health', 'oral care']}
      />
      {/* Article and breadcrumb schema are rendered once by pages/blog/[postSlug].tsx */}

      {/* Article hero */}
      <section className="px-3 pt-6 lg:px-6 lg:pt-10">
        <div className="mx-auto max-w-[1320px] px-2 lg:px-6">
          {/* Breadcrumb: the current title is truncated so it never wraps to two lines on phones */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex min-w-0 items-center gap-1 text-[13px] font-medium text-navy-800">
              {breadcrumbs.map((b, i) => (
                <li key={`${b.label}-${i}`} className={i === breadcrumbs.length - 1 ? 'flex min-w-0 items-center gap-1' : 'flex shrink-0 items-center gap-1'}>
                  {i > 0 && <ChevronRight className="h-3 w-3 opacity-70" aria-hidden="true" />}
                  {b.href
                    ? <Link prefetch={false} href={b.href} className="inline-flex min-h-6 items-center hover:text-ink hover:underline">{b.label}</Link>
                    : <span aria-current="page" className="truncate text-ink">{b.label}</span>}
                </li>
              ))}
            </ol>
          </nav>

          <header className="max-w-5xl">
            <div className="flex flex-wrap items-center gap-2">
              {post.category && <span className="chip-label">{post.category}</span>}
              <span className="chip-label !pl-3 before:!hidden">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {readingTime} min read
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(2.3rem,5.6vw,4.75rem)] font-light leading-[1.02] tracking-[-0.05em] text-ink lg:font-extralight">
              {displayTitle(post.title)}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex min-w-0 items-center gap-3 rounded-full border border-white/80 bg-white/70 py-1.5 pl-1.5 pr-5 backdrop-blur">
                {post.author_avatar_url ? (
                  <img
                    src={post.author_avatar_url}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-ink" aria-hidden="true">
                    <User className="h-[18px] w-[18px] text-white" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{post.author_name || "AppointPanda Team"}</p>
                  {/* Job title only: no credential line, which could imply a clinical review we have not documented */}
                  {post.author_title && (
                    <p className="text-[13px] text-navy-700">{post.author_title}</p>
                  )}
                  {post.author_bio && (
                    <p className="line-clamp-1 text-xs text-navy-700">{post.author_bio}</p>
                  )}
                </div>
              </div>
              {post.published_at && (
                <p className="flex min-h-11 items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 text-sm text-navy-800 backdrop-blur">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <time dateTime={post.published_at}>{format(new Date(post.published_at), "MMMM d, yyyy")}</time>
                </p>
              )}
            </div>
          </header>

          {featuredImage && (
            <div className="mt-8 overflow-hidden rounded-[28px] border border-white/80 bg-white/60 p-1.5 shadow-portal backdrop-blur">
              <img
                src={featuredImage}
                alt={post.title}
                className="aspect-[21/9] h-full w-full rounded-[22px] object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 pb-6 pt-8 lg:px-9 lg:pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          {/* Main Article */}
          <article className="min-w-0">
            {toc.length > 1 && (
              <details className="block-card-static mb-6 p-5 lg:hidden [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold text-ink">
                  <span className="module-label !text-ink"><ListOrdered className="h-4 w-4" aria-hidden="true" /> On this page</span>
                  <span className="text-[13px] font-normal text-navy-700">{toc.length} sections</span>
                </summary>
                <ol className="mt-3 space-y-0.5 text-[15px]">
                  {toc.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`} className="flex min-h-11 items-center rounded-full px-3 text-navy-800 hover:bg-mist hover:text-ink">{t.text}</a></li>
                  ))}
                </ol>
              </details>
            )}

            <div className="block-card-static p-6 md:p-10">
              <div className="blog-content [&_h2]:scroll-mt-24">
                {post.content ? (
                  renderContent(post.content)
                ) : (
                  <p className="text-navy-700">No content available.</p>
                )}
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-navy-100 pt-6">
                  <span className="mr-1 text-sm font-medium text-navy-700">Tags:</span>
                  {post.tags.map((tag: string) => (
                    <span key={tag} className="rounded-full bg-mist px-3 py-1.5 text-sm text-ink">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {guide && (
              <div className="feature-card mt-3 p-6 md:p-8">
                <span className="chip-label">Treatment guide</span>
                <p className="mt-4 text-[clamp(1.5rem,2.6vw,2.1rem)] font-light leading-tight tracking-[-0.04em]">{guide.name}: cost, steps and what to ask</p>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-navy-800">{guide.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link prefetch={false} href={urls.service(guide.slug)} className="btn-ink">Read the guide</Link>
                  <Link prefetch={false} href={`/find-clinics/?specialty=${guide.slug}`} className="btn-ghost">Find clinics in Dubai</Link>
                </div>
              </div>
            )}

            {/* General references */}
            <div className="block-card-static mt-3 p-6">
              <h2 className="module-label !text-ink">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Sources &amp; references
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-navy-800">
                <li>Dubai Health Authority (DHA). <em>Dental Health Guidelines</em>. Available at: dha.gov.ae</li>
                <li>World Health Organization (WHO). <em>Oral Health</em>. Available at: who.int</li>
                <li>American Dental Association (ADA). <em>Clinical Recommendations</em>. Available at: ada.org</li>
              </ol>
              <p className="mt-4 border-t border-navy-100 pt-3 text-[13px] text-navy-700">
                Last updated: {post.updated_at ? new Date(post.updated_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently'}.{' '}
                <Link prefetch={false} href="/editorial-policy/" className="underline">How we write our articles</Link>
              </p>
            </div>

            {/* Share */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link prefetch={false} href="/blog/" className="btn-ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to articles
              </Link>
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share this article
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Share on Facebook"
                    className="icon-btn !bg-white hover:!bg-mist"
                    onClick={() => window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}
                  >
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Share on X (Twitter)"
                    className="icon-btn !bg-white hover:!bg-mist"
                    onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`, '_blank')}
                  >
                    <Twitter className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Share on LinkedIn"
                    className="icon-btn !bg-white hover:!bg-mist"
                    onClick={() => window.open(`https://linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(post.title)}`, '_blank')}
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar: table of contents and the next step, kept in view while reading */}
          <aside className="min-w-0">
            <div className="space-y-3 lg:sticky lg:top-24">
              {toc.length > 1 && (
                <nav aria-label="On this page" className="block-card-static hidden p-4 lg:block">
                  <p className="module-label px-2"><ListOrdered className="h-4 w-4" aria-hidden="true" /> On this page</p>
                  <ol className="mt-2 max-h-[38vh] space-y-0.5 overflow-y-auto text-sm">
                    {toc.map((t, i) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="flex min-h-10 items-start gap-2.5 rounded-[14px] px-2 py-2 text-navy-800 hover:bg-mist hover:text-ink">
                          <span className="mt-px shrink-0 text-[12px] tabular-nums text-navy-500" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                          <span className="leading-snug">{t.text}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="feature-card p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-ink/80">Find a clinic</span>
                  <span className="grid size-9 place-items-center rounded-full bg-white/60 text-ink" aria-hidden="true"><Search className="h-4 w-4" /></span>
                </div>
                <h2 className="mt-3 text-[1.75rem] font-light leading-[1.1] tracking-[-0.04em] text-ink">Find a dentist</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-800">
                  Looking for a dentist? Compare listed clinics in Dubai and request an appointment.
                </p>
                <div className="mt-5 flex flex-col gap-2">
                  <Link prefetch={false} href="/find-clinics/" className="btn-ink">
                    Browse dentists <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {guide && (
                    <>
                      <Link prefetch={false} href={findHref} className="btn-ghost">{guide.shortName} clinics in Dubai</Link>
                      <Link prefetch={false} href={urls.service(guide.slug)} className="inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-semibold text-ink underline underline-offset-2">
                        Read the {guide.name} guide <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Keep exploring */}
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {popularStates && popularStates.length > 0 && (
            <div className="block-card-static p-5">
              <h2 className="module-label !text-ink">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Browse by location
              </h2>
              <ul className="mt-3 space-y-1">
                {popularStates.map((state) => (
                  <li key={state.slug}>
                    <Link
                      href={`/${state.slug}/`}
                      className="group flex min-h-11 items-center justify-between rounded-full px-3 text-[15px] font-medium text-ink hover:bg-mist"
                    >
                      {state.name}
                      <ArrowUpRight className="h-4 w-4 text-navy-500 group-hover:text-ink" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {popularTreatments && popularTreatments.length > 0 && (
            <div className="block-card-static p-5">
              <h2 className="module-label !text-ink"><span className="dot" aria-hidden="true" />Popular treatments</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {popularTreatments.map((treatment) => (
                  <Link key={treatment.slug} href={`/services/${treatment.slug}/`} className="chip">
                    {treatment.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="block-card-static p-5">
            <h2 className="module-label !text-ink">
              <Phone className="h-4 w-4" aria-hidden="true" /> Need help?
            </h2>
            <p className="mt-2 text-[15px] text-navy-700">
              Our team can help you find the right dentist for your needs.
            </p>
            <Link prefetch={false} href="/contact/" className="btn-ghost mt-4 w-full">Contact us</Link>
          </div>
        </div>
      </div>

      {relatedPosts && relatedPosts.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 py-10 lg:px-9">
          <p className="module-label"><span className="dot" aria-hidden="true" />Keep reading</p>
          <h2 className="heading-section mt-3">Related articles</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.id}
                href={`/blog/${relatedPost.slug}/`}
                className="block-card group overflow-hidden p-1.5"
              >
                <div className="relative h-40 overflow-hidden rounded-[18px] bg-feature">
                  {liveImage(relatedPost.featured_image_url) && (
                    <img
                      src={liveImage(relatedPost.featured_image_url)!}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-4">
                  {relatedPost.category && <p className="inline-flex rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-ink">{relatedPost.category}</p>}
                  <h3 className="mt-2 line-clamp-2 font-semibold text-ink group-hover:underline">
                    {relatedPost.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <GuideCta
        title="Find your dentist"
        text="Browse listed dental clinics in Dubai by area, treatment and insurance."
        href="/find-clinics/"
        cta="Find a dentist"
      />
    </PageLayout>
  );
};

export default BlogPostPage;
