// Hand-edited rewrites of blog posts. When a post has an entry here, the blog
// page uses it instead of the database copy (which was largely generated text).

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogRewrite {
  /** Must match the database slug */
  slug: string;
  /** Sentence-case H1 */
  title: string;
  /** <= 60 characters; SEOHead appends " | AppointPanda" */
  metaTitle: string;
  /** <= 155 characters */
  metaDescription: string;
  /** One or two sentences shown on the blog index */
  excerpt: string;
  /** ISO date of this rewrite */
  dateModified: string;
  /** Article body as semantic HTML: <p>, <h2>, <h3>, <ul>, <ol>, <table>, <a>. No <h1>, no inline styles, no images. */
  html: string;
  faqs: BlogFaq[];
  /** Real, authoritative sources (title + URL) */
  sources: { title: string; url: string }[];
  /** Treatment guide slugs this post supports (links are added in the page) */
  relatedGuides: string[];
  /** Dubai area slugs mentioned, if any */
  relatedAreas?: string[];
}
