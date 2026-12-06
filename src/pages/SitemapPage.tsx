'use client';
import Link from "next/link";
import {
  MapPin,
  Stethoscope,
  Building2,
  FileText,
  ChevronRight,
  Home,
  Info,
  HelpCircle,
  DollarSign,
  Shield,
  FileCheck,
  BookOpen,
  Phone,
  UserPlus,
  CheckCircle,
  LayoutGrid,
  Users,
  Globe,
  ArrowRight,
  Search,
  Star
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useStates, useCities } from "@/hooks/useLocations";
import { useTreatments } from "@/hooks/useTreatments";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import SEOHead from "@/components/seo/SEOHead";

const SitemapPage = () => {
  const { data: states, isLoading: statesLoading } = useStates();
  const { data: cities, isLoading: citiesLoading } = useCities();
  const { data: treatments, isLoading: treatmentsLoading } = useTreatments();

  // Fetch blog posts
  const { data: blogPosts, isLoading: blogLoading } = useQuery({
    queryKey: ['sitemap-blog-posts'],
    queryFn: async () => {
      const { data } = await supabase
        .from('blog_posts')
        .select('title, slug')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(50);
      return data || [];
    }
  });

  // Fetch clinics count
  const { data: clinicsData, isLoading: clinicsLoading } = useQuery({
    queryKey: ['sitemap-clinics'],
    queryFn: async () => {
      // Get count first
      const { count } = await supabase
        .from('clinics')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true)
        .eq('is_duplicate', false);

      // Get sample for display
      const { data } = await supabase
        .from('clinics')
        .select('name, slug, city:cities(name)')
        .eq('is_active', true)
        .eq('is_duplicate', false)
        .order('name')
        .limit(100);

      return { clinics: data || [], count: count || 0 };
    }
  });

  const clinics = clinicsData?.clinics || [];
  const totalClinics = clinicsData?.count || 0;

  // Fetch dentists
  const { data: dentists, isLoading: dentistsLoading } = useQuery({
    queryKey: ['sitemap-dentists'],
    queryFn: async () => {
      const { data } = await supabase
        .from('dentists')
        .select('name, slug, title')
        .eq('is_active', true)
        .order('name')
        .limit(50);
      return data || [];
    }
  });

  // Count cities with at least one clinic
  const { data: citiesWithClinics } = useQuery({
    queryKey: ['cities-with-clinics-count'],
    queryFn: async () => {
      const { data } = await supabase
        .from('clinics')
        .select('city_id')
        .eq('is_active', true)
        .eq('is_duplicate', false);

      const uniqueCities = new Set(data?.map(c => c.city_id).filter(Boolean));
      return uniqueCities.size;
    }
  });

  const mainPages = [
    { name: "Home", path: "/", icon: Home, description: "Find your perfect dentist" },
    { name: "Find a Dentist", path: "/find-clinics/", icon: Search, description: "Search dental professionals" },
    { name: "About Us", path: "/about", icon: Info, description: "Our mission & story" },
    { name: "How It Works", path: "/how-it-works", icon: HelpCircle, description: "Easy booking process" },
    { name: "Pricing", path: "/pricing", icon: DollarSign, description: "Plans for clinics" },
    { name: "Insurance", path: "/insurance", icon: Shield, description: "Accepted insurance" },
    { name: "Contact", path: "/contact", icon: Phone, description: "Get in touch" },
    { name: "FAQs", path: "/faq", icon: HelpCircle, description: "Common questions" },
    { name: "Blog", path: "/blog", icon: BookOpen, description: "Dental tips & news" },
  ];

  const forDentists = [
    { name: "List Your Practice", path: "/list-your-practice", icon: UserPlus, description: "Get more patients" },
    { name: "Claim Profile", path: "/claim-profile", icon: CheckCircle, description: "Own your listing" },
  ];

  const legalPages = [
    { name: "Privacy Policy", path: "/privacy", icon: Shield },
    { name: "Terms of Service", path: "/terms", icon: FileCheck },
  ];

  // Group cities by state
  const citiesByState = cities?.reduce((acc, city) => {
    const stateSlug = (city as any).state?.slug || 'other';
    const stateName = (city as any).state?.name || 'Other';
    if (!acc[stateSlug]) {
      acc[stateSlug] = { name: stateName, cities: [] };
    }
    acc[stateSlug].cities.push(city);
    return acc;
  }, {} as Record<string, { name: string; cities: typeof cities }>) || {};

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Sitemap" },
  ];

  const totalPages = (mainPages.length + forDentists.length + legalPages.length +
    (states?.length || 0) + (citiesWithClinics || cities?.length || 0) + (treatments?.length || 0) +
    totalClinics + (dentists?.length || 0) + (blogPosts?.length || 0));

  // Signal prerender ready when all critical data is loaded
  const isDataReady = !statesLoading && !citiesLoading && !treatmentsLoading && !clinicsLoading && !dentistsLoading;

  return (
    <PageLayout>
      <SEOHead
        title="Sitemap"
        description="Navigate all pages on AppointPanda - Find dentists, dental services, locations, clinics, and helpful resources across the UAE."
        canonical="/sitemap-page/"
      />


      <PageHero
        title="Complete Site Directory"
        highlight="Navigate Every Page"
        description="Explore our comprehensive directory of dental services, locations, clinics, and resources across the UAE."
        breadcrumbs={breadcrumbs}
        size="sm"
        tone="sand"
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/find-clinics/" className="btn-ink">Find a dentist <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
        </div>
      </PageHero>

      {/* Stats Bar: live counts from the directory */}
      <section className="px-3 lg:px-6" aria-label="Directory size">
        <div className="glass-card mx-auto max-w-[1320px] p-2.5 md:p-3">
          <dl className="grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-3">
            {[
              { label: 'States', value: (states?.length || 0).toLocaleString() },
              { label: 'Cities', value: (citiesWithClinics || cities?.length || 0).toLocaleString() },
              { label: 'Services', value: (treatments?.length || 0).toLocaleString() },
              { label: 'Clinics', value: totalClinics.toLocaleString() },
              { label: 'Total Pages', value: `${totalPages.toLocaleString()}+` },
            ].map((stat, idx) => (
              <div key={stat.label} className={idx === 4 ? 'feature-card col-span-2 !rounded-[22px] p-5 md:col-span-1' : 'rounded-[22px] border border-navy-100 bg-white p-5'}>
                <dt className="flex items-center gap-2 text-[13px] font-medium text-navy-700"><span className="dot" aria-hidden="true" />{stat.label}</dt>
                <dd className="kpi mt-3 text-[2.5rem] text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-3 py-12 lg:px-6 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-2 lg:px-6">
          {/* XML Sitemap Notice */}
          <div className="block-card-static mb-12 p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-mist flex items-center justify-center">
                  <Globe className="h-6 w-6 text-ink" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-ink">XML Sitemap for Search Engines</h3>
                  <p className="text-navy-700 text-sm">
                    Submit to Google Search Console for better indexing
                  </p>
                </div>
              </div>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink"
              >
                View sitemap.xml
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Main Pages & For Dentists Row */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Main Pages */}
            <div className="block-card-static p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                  <LayoutGrid className="h-5 w-5 text-ink" />
                </div>
                <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Main Pages</h2>
              </div>
              <div className="grid gap-3">
                {mainPages.map((page) => (
                  <Link
                    key={page.path}
                    href={page.path}
                    className="flex min-h-11 items-center gap-3 p-3 rounded-[16px] hover:bg-mist transition-colors group"
                  >
                    <page.icon className="h-5 w-5 text-navy-700 group-hover:text-ink transition-colors" />
                    <div className="flex-1">
                      <span className="font-medium group-hover:text-ink transition-colors">{page.name}</span>
                      <span className="text-sm text-navy-700 ml-2">— {page.description}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-navy-700 group-hover:text-ink transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* For Dentists & Legal */}
            <div className="space-y-8">
              {/* For Dentists */}
              <div className="block-card-static p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-ink" />
                  </div>
                  <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">For Dental Professionals</h2>
                </div>
                <div className="grid gap-3">
                  {forDentists.map((page) => (
                    <Link
                      key={page.path}
                      href={page.path}
                      className="flex min-h-11 items-center gap-3 p-3 rounded-[16px] hover:bg-mist transition-colors group"
                    >
                      <page.icon className="h-5 w-5 text-navy-700 group-hover:text-ink transition-colors" />
                      <div className="flex-1">
                        <span className="font-medium group-hover:text-ink transition-colors">{page.name}</span>
                        <span className="text-sm text-navy-700 ml-2">— {page.description}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-navy-700 group-hover:text-ink transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Legal Pages */}
              <div className="rounded-[24px] border border-navy-100 bg-white/70 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <FileCheck className="h-5 w-5 text-navy-700" />
                  <h3 className="font-semibold">Legal</h3>
                </div>
                <div className="flex flex-wrap gap-4">
                  {legalPages.map((page) => (
                    <Link
                      key={page.path}
                      href={page.path}
                      className="chip"
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Dental Services Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-ink" />
              </div>
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Dental Services</h2>
              {treatments && <Badge variant="secondary" className="ml-2 rounded-full bg-mist text-ink">{treatments.length} services</Badge>}
            </div>

            {treatmentsLoading ? (
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                <Link href="/services/"
                  className="flex items-center gap-3 p-4 rounded-[18px] bg-ink text-white hover:bg-[#2A2D35] transition-colors group [&_*]:!text-white"
                >
                  <Star className="h-5 w-5 text-ink" />
                  <span className="font-semibold text-ink">All Services</span>
                  <ArrowRight className="h-4 w-4 text-ink ml-auto" />
                </Link>
                {treatments?.map((treatment) => (
                  <Link
                    key={treatment.slug}
                    href={`/services/${treatment.slug}/`}
                    className="flex items-center gap-3 p-4 rounded-[18px] bg-white border border-navy-100 hover:border-navy-300 hover:shadow-card transition-[border-color,box-shadow] group"
                  >
                    <span className="font-medium group-hover:text-ink transition-colors">{treatment.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Locations Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                <MapPin className="h-5 w-5 text-ink" />
              </div>
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Locations</h2>
              {states && <Badge variant="secondary" className="ml-2 rounded-full bg-mist text-ink">{states.length} States</Badge>}
              {cities && <Badge variant="outline" className="ml-2 rounded-full border-navy-100 text-ink">{cities.length} Cities</Badge>}
            </div>

            {statesLoading || citiesLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-48 w-full rounded-[24px]" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {states?.map((state) => {
                  const stateCities = citiesByState[state.slug]?.cities || [];
                  return (
                    <div key={state.slug} className="block-card p-6">
                      <Link
                        href={`/${state.slug}/`}
                        className="flex items-center gap-3 mb-4 group"
                      >
                        <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                          <MapPin className="h-5 w-5 text-ink" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-ink">{state.name}</h3>
                          <p className="text-sm text-navy-700">{stateCities.length} cities</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-navy-700 group-hover:text-ink transition-colors" />
                      </Link>
                      <div className="flex flex-wrap gap-2">
                        {stateCities.slice(0, 8).map((city) => (
                          <Link
                            key={city.slug}
                            href={`/${state.slug}/${city.slug}/`}
                            className="chip !min-h-9 !px-3 !py-1"
                          >
                            {city.name}
                          </Link>
                        ))}
                        {stateCities.length > 8 && (
                          <span className="text-sm px-3 py-1 text-navy-700">
                            +{stateCities.length - 8} more
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Clinics Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                <Building2 className="h-5 w-5 text-ink" />
              </div>
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Dental Clinics</h2>
              {totalClinics > 0 && <Badge variant="secondary" className="ml-2 rounded-full bg-mist text-ink">{totalClinics.toLocaleString()} clinics</Badge>}
            </div>

            {clinicsLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {clinics?.slice(0, 20).map((clinic) => (
                  <Link
                    key={clinic.slug}
                    href={`/clinic/${clinic.slug}/`}
                    className="flex flex-col p-4 rounded-[18px] bg-white border border-navy-100 hover:border-navy-300 hover:shadow-card transition-[border-color,box-shadow] group"
                  >
                    <span className="font-medium group-hover:text-ink transition-colors line-clamp-1">{clinic.name}</span>
                    {(clinic as any).city?.name && (
                      <span className="text-sm text-navy-700">{(clinic as any).city.name}</span>
                    )}
                  </Link>
                ))}
                {clinics && clinics.length > 20 && (
                  <Link href="/find-clinics/"
                    className="flex items-center justify-center gap-2 p-4 rounded-[18px] bg-mist hover:bg-navy-100 transition-colors text-ink font-semibold"
                  >
                    View All Clinics
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Dentists Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                <Users className="h-5 w-5 text-ink" />
              </div>
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Dental Professionals</h2>
              {dentists && <Badge variant="secondary" className="ml-2 rounded-full bg-mist text-ink">{dentists.length}+ dentists</Badge>}
            </div>

            {dentistsLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {dentists?.slice(0, 16).map((dentist) => (
                  <Link
                    key={dentist.slug}
                    href={`/dentist/${dentist.slug}/`}
                    className="flex flex-col p-4 rounded-[18px] bg-white border border-navy-100 hover:border-navy-300 hover:shadow-card transition-[border-color,box-shadow] group"
                  >
                    <span className="font-medium group-hover:text-ink transition-colors line-clamp-1">{dentist.name}</span>
                    {dentist.title && (
                      <span className="text-sm text-navy-700">{dentist.title}</span>
                    )}
                  </Link>
                ))}
                {dentists && dentists.length > 16 && (
                  <Link href="/find-clinics/"
                    className="flex items-center justify-center gap-2 p-4 rounded-[18px] bg-mist hover:bg-navy-100 transition-colors text-ink font-semibold"
                  >
                    View All Dentists
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Blog Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                <FileText className="h-5 w-5 text-ink" />
              </div>
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Blog & Resources</h2>
              {blogPosts && <Badge variant="secondary" className="ml-2 rounded-full bg-mist text-ink">{blogPosts.length} articles</Badge>}
            </div>

            {blogLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-2xl" />
                ))}
              </div>
            ) : blogPosts && blogPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link href="/blog/"
                  className="flex items-center gap-3 p-4 rounded-[18px] bg-ink text-white hover:bg-[#2A2D35] transition-colors group [&_*]:!text-white"
                >
                  <BookOpen className="h-5 w-5 text-ink" />
                  <span className="font-semibold text-ink">All Blog Posts</span>
                  <ArrowRight className="h-4 w-4 text-ink ml-auto" />
                </Link>
                {blogPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}/`}
                    className="flex items-center p-4 rounded-[18px] bg-white border border-navy-100 hover:border-navy-300 hover:shadow-card transition-[border-color,box-shadow] group"
                  >
                    <span className="font-medium group-hover:text-ink transition-colors line-clamp-1">{post.title}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-navy-700">No blog posts published yet.</p>
            )}
          </div>

          {/* Service + Location Matrix */}
          <div className="block-card-static p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-mist flex items-center justify-center">
                <LayoutGrid className="h-5 w-5 text-ink" />
              </div>
              <div>
                <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Service + Location Pages</h2>
                <p className="text-sm text-navy-700">Dedicated pages for every service in every city</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {states?.slice(0, 3).flatMap((state) => {
                const stateCities = citiesByState[state.slug]?.cities || [];
                return stateCities.slice(0, 3).flatMap((city) =>
                  treatments?.slice(0, 2).map((treatment) => (
                    <Link
                      key={`${state.slug}-${city.slug}-${treatment.slug}`}
                      href={`/${state.slug}/${city.slug}/${treatment.slug}/`}
                      className="chip justify-center text-center"
                    >
                      {treatment.name} in {city.name}
                    </Link>
                  ))
                );
              })}
            </div>

            {treatments && cities && (
              <p className="text-sm text-navy-700 mt-6 text-center">
                <span className="font-semibold text-ink">{treatments.length * (cities?.length || 0)}+</span> total service-location combinations available
              </p>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default SitemapPage;
