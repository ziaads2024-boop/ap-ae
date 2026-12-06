import Head from 'next/head';
import { useRouter } from 'next/router';
import { classifyPath } from '@/config/pageRegistry';
import { INDEX_COMING_SOON, isComingSoonPath, SITE_URL } from '@/content';

export interface SEOHeadProps {
  title: string | null;
  description: string | null;
  canonical?: string;
  skipCanonical?: boolean;
  noindex?: boolean;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  keywords?: string[];
  author?: string;
  publishedAt?: string;
  modifiedAt?: string;
  currentPath?: string;
}

const SITE_NAME = 'AppointPanda';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

function canonicalPath(value: string): string | null {
  try {
    const url = new URL(value, SITE_URL);
    if (!['http:', 'https:'].includes(url.protocol) ||
        !['www.appointpanda.ae', 'appointpanda.ae'].includes(url.hostname) ||
        url.username || url.password) return null;

    const path = url.pathname.replace(/\/+/g, '/');
    // Next.js redirects extensionless directory paths to the slash-terminated URL.
    return /\/[^/]+\.[^/]+$/.test(path) ? path : `${path.replace(/\/$/, '')}/`;
  } catch {
    return null;
  }
}

export const SEOHead = ({
  title = '',
  description = '',
  canonical,
  skipCanonical = false,
  noindex = false,
  ogType = 'website',
  ogImage,
  author,
  publishedAt,
  modifiedAt,
  currentPath: currentPathProp,
}: SEOHeadProps) => {
  const router = useRouter();
  const currentPath = currentPathProp ?? router.asPath ?? '/';

  const pathWithoutQuery = canonicalPath(currentPath) || '/';
  const safeTitle = title?.trim() || 'Dental Clinics in Dubai';
  const fullTitle = /\bAppointPanda\b/i.test(safeTitle) ? safeTitle : `${safeTitle} | ${SITE_NAME}`;
  const safeDescription = description?.trim() || 'Find a dentist in Dubai. Compare clinics by area, treatment and insurance, and request an appointment.';
  const normalizedCanonical = `${SITE_URL}${(canonical?.trim() && canonicalPath(canonical)) || pathWithoutQuery}`;

  const imageUrl = ogImage || DEFAULT_OG_IMAGE;

  // Respect explicit noindex prop; only override if classification says non-indexable
  const classification = classifyPath(currentPath);
  // Emirates that are not live yet stay out of search indexes (see LIVE_EMIRATES).
  const comingSoon = !INDEX_COMING_SOON && isComingSoonPath(pathWithoutQuery);
  const effectiveNoindex = noindex || !classification.indexable || comingSoon;

  return (
    <Head>
      {/* Primary Meta Tags - These are CRITICAL for SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={safeDescription} />
      <meta name="robots" content={effectiveNoindex ? 'noindex, follow' : 'index, follow'} />

      {/* Canonical URL - Prevents duplicate content */}
      {!skipCanonical && <link rel="canonical" href={normalizedCanonical} />}

      {/* Author */}
      {author && <meta name="author" content={author} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={normalizedCanonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={safeDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_AE" />

      {/* English UAE URL and default fallback */}
      <link rel="alternate" hrefLang="en-AE" href={normalizedCanonical} />
      <link rel="alternate" hrefLang="x-default" href={normalizedCanonical} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={normalizedCanonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={safeDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Article specific (for blog posts) */}
      {ogType === 'article' && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {ogType === 'article' && modifiedAt && (
        <meta property="article:modified_time" content={modifiedAt} />
      )}
    </Head>
  );
};

export default SEOHead;
