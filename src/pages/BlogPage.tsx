import { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/layout/PageLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { PortalHero } from "@/components/policy/PolicyPage";
import { GuideCta } from "@/components/guide/GuideBlocks";
import { SEOHead } from "@/components/seo/SEOHead";
import { StructuredData } from "@/components/seo/StructuredData";
import { useRealCounts } from "@/hooks/useRealCounts";
import { Calendar, User, ArrowRight, ArrowUpRight, Clock, MapPin, Search, BookOpen } from "lucide-react";
import { format } from "date-fns";
import { liveImage } from '@/lib/liveImage';
import { displayTitle } from '@/lib/displayTitle';

interface BlogPageProps {
  posts?: any[];
  featuredPosts?: any[];
  popularStates?: { name: string; slug: string }[];
  popularTreatments?: { name: string; slug: string }[];
}

const PAGE_SIZE = 10;

const BlogPage = ({
  posts: postsProp = [],
  featuredPosts: featuredPostsProp = [],
  popularStates: popularStatesProp = [],
  popularTreatments: popularTreatmentsProp = [],
}: BlogPageProps) => {
  const { data: counts } = useRealCounts();

  const { data: posts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .order("created_at", { ascending: false });
      return data || [];
    },
    initialData: postsProp,
    // The server list already applies edited titles and drops retired posts; don't replace it in the browser
    enabled: false,
  });

  const { data: featuredPosts } = useQuery({
    queryKey: ["featured-posts"],
    queryFn: async () => {
      const { data } = await (supabase as any)
        .from("blog_posts")
        .select("*")
        .eq("status", "published")
        .eq("is_featured", true)
        .order("published_at", { ascending: false })
        .limit(3);
      return data || [];
    },
    initialData: featuredPostsProp,
    enabled: false,
  });

  const { data: popularStates } = useQuery({
    queryKey: ["popular-states-blog"],
    queryFn: async () => {
      const { data } = await supabase
        .from("states")
        .select("name, slug")
        .eq("is_active", true)
        .order("display_order")
        .limit(5);
      return data || [];
    },
    initialData: popularStatesProp,
  });

  const { data: popularTreatments } = useQuery({
    queryKey: ["popular-treatments-blog"],
    queryFn: async () => {
      const { data } = await supabase
        .from("treatments")
        .select("name, slug")
        .eq("is_active", true)
        .order("display_order")
        .limit(8);
      return data || [];
    },
    initialData: popularTreatmentsProp,
  });

  // Category filters come from the published posts, so every filter returns results
  const categories = useMemo(
    () => Array.from(new Set((posts || []).map((p: any) => p.category).filter(Boolean))) as string[],
    [posts]
  );
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const filteredPosts = (posts || []).filter((p: any) => !activeCategory || p.category === activeCategory);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Articles" },
  ];

  return (
    <PageLayout>
      <SEOHead
        title="Dental Health Blog - Tips, Advice & News"
        description="Articles on dental care in the UAE: treatment costs in AED, insurance, oral hygiene and how to choose a dentist in Dubai."
        canonical="/blog/"
        keywords={['dental health blog', 'oral hygiene tips', 'dental advice', 'dentist blog', 'dental care tips']}
      />
      <StructuredData
        data={{
          type: 'breadcrumb',
          items: breadcrumbs.map(b => ({ name: b.label, url: b.href })),
        }}
      />

      <PortalHero
        kicker="Articles"
        title={<>Dental health <span className="text-navy-700">guides &amp; articles</span></>}
        subtitle="Articles on dental care, treatment costs, oral hygiene and finding a dentist in Dubai and the UAE."
        crumbs={breadcrumbs}
        actions={
          <>
            <Link prefetch={false} href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a dentist</Link>
            <a href="#all-articles" className="btn-ghost">All articles</a>
          </>
        }
        aside={(posts || []).length > 0 ? (
          <div className="glass-card grid grid-cols-2 gap-2.5 p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              <p className="module-label"><span className="dot" aria-hidden="true" />Published</p>
              <p className="kpi mt-4 text-[3.25rem] text-ink">{(posts || []).length}</p>
              <p className="mt-2 text-[13px] text-navy-700">articles</p>
            </div>
            <div className="feature-card flex flex-col justify-between !rounded-[22px] p-5">
              <p className="text-sm font-medium text-ink/80">Treatment guides</p>
              <Link prefetch={false} href="/services/" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline underline-offset-2">
                Costs in AED <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : undefined}
      />

      {/* Featured Posts */}
      {featuredPosts && featuredPosts.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 lg:px-9">
          <p className="module-label"><span className="dot" aria-hidden="true" />Editor&apos;s picks</p>
          <h2 className="heading-section mt-3">Featured</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}/`}
                className={`block-card group flex flex-col overflow-hidden p-1.5 ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden rounded-[18px] bg-feature ${i === 0 ? "aspect-[16/9] md:aspect-auto md:min-h-[18rem] md:flex-1" : "aspect-[16/9]"}`}>
                  {liveImage(post.featured_image_url) ? (
                    <img
                      src={liveImage(post.featured_image_url)!}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-ink/30" aria-hidden="true"><BookOpen className="h-10 w-10" /></span>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-ink">{post.category || "Dental Health"}</span>
                </div>
                <div className="flex items-end justify-between gap-4 p-4 md:p-5">
                  <div className="min-w-0">
                    <h3 className={`font-semibold leading-snug tracking-[-0.01em] text-ink group-hover:underline group-hover:underline-offset-2 ${i === 0 ? "text-xl md:text-[1.75rem] md:font-normal md:tracking-[-0.03em]" : "text-lg"}`}>
                      {displayTitle(post.title)}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-navy-700">
                      {post.author_name && (
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.author_name}
                        </span>
                      )}
                      {post.published_at && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {format(new Date(post.published_at), "MMM d, yyyy")}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Main Content Grid */}
      <section className="mx-auto max-w-[1320px] px-5 py-12 lg:px-9 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Posts Grid */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="module-label"><span className="dot" aria-hidden="true" />Newest first</p>
                <h2 className="heading-section mt-3">Latest articles</h2>
              </div>
            </div>

            {categories.length > 1 && (
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
                <button type="button" className="chip" aria-pressed={activeCategory === null} onClick={() => { setActiveCategory(null); setVisible(PAGE_SIZE); }}>
                  All articles
                </button>
                {categories.map((cat) => (
                  <button key={cat} type="button" className="chip" aria-pressed={activeCategory === cat} onClick={() => { setActiveCategory(cat); setVisible(PAGE_SIZE); }}>
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6">
            {isLoading ? (
              <div className="grid gap-3 md:grid-cols-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="block-card-static overflow-hidden p-1.5">
                    <Skeleton className="h-48 rounded-[18px]" />
                    <div className="space-y-3 p-4">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPosts.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2">
                {filteredPosts.slice(0, visible).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}/`}
                    className="block-card group flex flex-col overflow-hidden p-1.5"
                  >
                    <div className="relative h-44 overflow-hidden rounded-[18px] bg-mist">
                      {liveImage(post.featured_image_url) ? (
                        <img
                          src={liveImage(post.featured_image_url)!}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center bg-feature">
                          <BookOpen className="h-10 w-10 text-ink/30" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-navy-700">
                        {post.category && (
                          <span className="rounded-full bg-mist px-2.5 py-1 font-medium text-ink">{post.category}</span>
                        )}
                        {post.published_at && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {format(new Date(post.published_at), "MMM d, yyyy")}
                          </span>
                        )}
                      </div>
                      <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink group-hover:underline group-hover:underline-offset-2">
                        {displayTitle(post.title)}
                      </h3>
                      <span className="mt-auto flex items-center justify-between pt-4 text-sm font-semibold text-ink">
                        Read article
                        <span className="grid size-9 place-items-center rounded-full bg-mist transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="block-card-static py-12 text-center">
                <BookOpen className="mx-auto mb-4 h-12 w-12 text-ink/30" aria-hidden="true" />
                <h3 className="mb-2 text-xl font-semibold text-ink">No posts yet</h3>
                <p className="text-navy-700">
                  We're working on bringing you great dental content. Check back soon!
                </p>
              </div>
            )}

            {filteredPosts.length > visible && (
              <div className="mt-8 text-center">
                <button type="button" className="btn-ghost" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Load more articles
                </button>
              </div>
            )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="feature-card p-6">
              <span className="grid size-10 place-items-center rounded-full bg-white/60 text-ink" aria-hidden="true"><Search className="h-[18px] w-[18px]" /></span>
              <h2 className="mt-4 text-[1.75rem] font-light leading-tight tracking-[-0.04em] text-ink">Find a dentist</h2>
              <p className="mt-2 text-[15px] text-navy-800">
                Compare {counts?.clinics ? `${counts.clinics.toLocaleString()} ` : ''}listed dental clinics and request an appointment.
              </p>
              <Link prefetch={false} href="/find-clinics/" className="btn-ink mt-5 w-full">
                Search now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="block-card-static p-5">
              <h2 className="module-label !text-ink">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Find by location
              </h2>
              <ul className="mt-3 space-y-1">
                {popularStates?.map((state) => (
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
              <Link prefetch={false} href="/find-clinics/" className="btn-ghost mt-3 w-full">
                View all locations
              </Link>
            </div>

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
              <h2 className="text-lg font-semibold text-ink">Stay updated</h2>
              <p className="mt-1 text-sm text-navy-700">
                Get the latest dental health tips and news delivered to your inbox.
              </p>
              <Link prefetch={false} href="/contact/" className="btn-ghost mt-4 w-full">Subscribe</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Every published article as a plain link, so none depends on "Load more" to be found */}
      {(posts || []).length > 0 && (
        <section id="all-articles" aria-labelledby="all-articles-h" className="mx-auto max-w-[1320px] scroll-mt-24 px-5 pb-6 lg:px-9">
          <div className="glass-card p-5 md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="module-label"><span className="dot" aria-hidden="true" />Index</p>
                <h2 id="all-articles-h" className="heading-section mt-3">All articles</h2>
              </div>
              <span className="rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-white">{(posts || []).length} articles</span>
            </div>
            <ul className="mt-6 grid gap-x-8 rounded-[22px] border border-navy-100 bg-white px-5 md:grid-cols-2 md:px-6">
              {(posts || []).map((post: any) => (
                <li key={post.id} className="border-b border-navy-100/80 last:border-0">
                  <Link href={`/blog/${post.slug}/`} className="group flex min-h-12 items-center justify-between gap-4 py-2.5 text-[15px]">
                    <span className="font-medium text-ink group-hover:underline group-hover:underline-offset-2">{displayTitle(post.title)}</span>
                    {post.published_at && (
                      <time dateTime={post.published_at} className="shrink-0 text-[13px] text-navy-700">{format(new Date(post.published_at), "MMM yyyy")}</time>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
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

export default BlogPage;
