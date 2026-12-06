import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useRouter } from "next/router";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import { normalizeStateSlug } from "@/lib/slug/normalizeStateSlug";
import { isNonDental } from "@/lib/clinicQuality";
import { canonicalTreatment, emirateBySlug, hasLocalGuide, isLiveEmirate, serviceBySlug, urls } from "@/content";

// Old database-driven "treatment in area" page, still reachable for areas
// without a hand-written guide (mostly emirates that are not live yet). It is
// always noindex and makes no claims beyond what the listings show: the
// previous template's ratings, verification and price figures were not backed
// by data and have been removed.

interface ServiceLocationPageProps {
  stateSlugProp?: string;
  citySlugProp?: string;
  serviceSlugProp?: string;
  stateDataProp?: any;
  cityDataProp?: any;
  treatmentDataProp?: any;
  seoDataProp?: { title: string | null; description: string | null; canonical: string };
  dehydratedStateProp?: any;
  faqsProp?: { question: string; answer: string }[];
  seoH1Prop?: string | null;
  heroIntroProp?: string | null;
  contentProp?: string | null;
  priceMinProp?: number | null;
  priceMaxProp?: number | null;
  priceNoteProp?: string | null;
  quickAnswerProp?: string | null;
  lastReviewedByProp?: string | null;
  expertCredentialProp?: string | null;
  medicalAccuracyVerifiedProp?: boolean;
  processStepsProp?: any[] | null;
  treatmentOptionsProp?: any[] | null;
  benefitsProp?: any[] | null;
  candidatesProp?: any[] | null;
  alternativesProp?: any[] | null;
  relatedQuestionsProp?: any[] | null;
  processTimeMonthsProp?: string | null;
  processTimeNoteProp?: string | null;
  allSeoDataProp?: any;
  clinicProfilesProp?: any[];
  allEmirateCitiesProp?: any[];
}

const ServiceLocationPage = ({
  stateSlugProp, citySlugProp, serviceSlugProp,
  stateDataProp, cityDataProp, treatmentDataProp,
  seoDataProp, clinicProfilesProp, allEmirateCitiesProp,
}: ServiceLocationPageProps) => {
  const query = useRouter().query;
  const stateSlug = normalizeStateSlug(stateSlugProp || (query.stateSlug as string) || '') || '';
  const citySlug = citySlugProp || (query.citySlug as string) || '';
  const serviceSlug = serviceSlugProp || (query.serviceSlug as string) || '';

  const cityName = cityDataProp?.name || citySlug.replace(/-/g, ' ');
  const stateName = stateDataProp?.name || emirateBySlug(stateSlug)?.name || stateSlug;
  const treatmentName = treatmentDataProp?.name || serviceSlug.replace(/-/g, ' ');
  const guide = serviceBySlug(canonicalTreatment(serviceSlug));
  const emirateLive = isLiveEmirate(stateSlug);

  const hasTagged = (clinicProfilesProp || []).some((c: any) => Array.isArray(c.treatments) && c.treatments.length > 0);
  const clinics = (clinicProfilesProp || [])
    .filter((c: any) => c.slug && !isNonDental(c.name))
    .filter((c: any) => !hasTagged || c.treatments?.some((t: any) => t.treatment_id === treatmentDataProp?.id))
    .slice(0, 40);
  const otherAreas = (allEmirateCitiesProp || []).filter((c: any) => c.slug && c.slug !== citySlug);

  return (
    <PageLayout>
      <SEOHead
        title={seoDataProp?.title || `${treatmentName} in ${cityName}`}
        description={seoDataProp?.description || `Dental clinics listed in ${cityName}, ${stateName}.`}
        canonical={seoDataProp?.canonical || `/${stateSlug}/${citySlug}/${serviceSlug}/`}
        noindex
      />

      {/* Hero */}
      <section className="px-3 pt-6 lg:px-6 lg:pt-10">
        <div className="mx-auto max-w-[1320px] px-3 pb-10 lg:px-6 lg:pb-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-[13px] font-medium text-navy-800">
              <li><Link prefetch={false} href="/" className="inline-flex min-h-6 items-center hover:text-ink hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link prefetch={false} href={urls.emirate(stateSlug)} className="inline-flex min-h-6 items-center hover:text-ink hover:underline">{stateName}</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link prefetch={false} href={`/${stateSlug}/${citySlug}/`} className="inline-flex min-h-6 items-center hover:text-ink hover:underline">{cityName}</Link></li>
            </ol>
          </nav>
          <span className="chip-label">{stateName}</span>
          <h1 className="mt-5 max-w-5xl text-[clamp(2.6rem,6.4vw,5.5rem)] font-light capitalize leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">{treatmentName} in {cityName}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-800">
            {hasTagged
              ? `These dental clinics in ${cityName} list ${treatmentName.toLowerCase()} on AppointPanda.`
              : `Clinics in ${cityName} have not yet confirmed on AppointPanda which treatments they offer. These are dental clinics listed in the area; ask each one whether it provides ${treatmentName.toLowerCase()}.`}
            {!emirateLive && ` AppointPanda is not live in ${stateName} yet, so appointment requests are not available here.`}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link prefetch={false} href="/find-clinics/" className="btn-ink">Find a dentist <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            {guide && (
              <Link prefetch={false} href={hasLocalGuide(guide.slug, stateSlug) ? urls.serviceEmirate(stateSlug, guide.slug) : urls.service(guide.slug)} className="btn-ghost">
                Read the {guide.name.toLowerCase()} guide: costs, steps and what to ask
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="px-3 pb-16 lg:px-6 lg:pb-24">
        <div className="glass-card mx-auto grid max-w-[1320px] gap-2.5 p-2.5 md:gap-3 md:p-3 lg:grid-cols-[1.4fr_0.6fr]">
          <section className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">Dental clinics in {cityName}</h2>
              {clinics.length > 0 && <span className="rounded-full bg-mist px-3 py-1 text-[13px] font-medium text-ink">{clinics.length} listed</span>}
            </div>
            {clinics.length ? (
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {clinics.map((c: any) => (
                  <li key={c.id || c.slug}>
                    <Link prefetch={false} href={`/clinic/${c.slug}/`} className="group flex h-full items-start justify-between gap-3 rounded-[18px] bg-mist p-4 transition-colors hover:bg-navy-100">
                      <span className="flex min-w-0 items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-ink" aria-hidden="true">{String(c.name || '').trim().charAt(0).toUpperCase()}</span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-ink group-hover:underline group-hover:underline-offset-2">{c.name}</span>
                          {Number(c.rating) > 0 && (
                            <span className="mt-1 flex items-center gap-1 text-[13px] text-navy-700">
                              <Star className="h-3.5 w-3.5 fill-ember text-ember" aria-hidden="true" />
                              Google rating {Number(c.rating).toFixed(1)}{c.review_count ? ` (${c.review_count} reviews)` : ''}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 rounded-[18px] border border-dashed border-navy-200 bg-white p-5 text-sm text-navy-700">No dental clinics are listed in {cityName} yet.</p>
            )}
            <p className="mt-4 text-[13px] text-navy-700">Sorted by Google rating. Listing is not a recommendation; ratings come from Google.</p>
          </section>

          <div className="flex flex-col gap-2.5 md:gap-3">
            {otherAreas.length > 0 && (
              <section className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-6">
                <h2 className="module-label !text-ink"><span className="dot" aria-hidden="true" />Other areas in {stateName}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {otherAreas.map((c: any) => (
                    <Link prefetch={false} key={c.slug} href={`/${stateSlug}/${c.slug}/`} className="chip !min-h-10">{c.name}</Link>
                  ))}
                </div>
              </section>
            )}
            <div className="feature-card flex-1 p-6">
              <span className="chip-label">Dubai</span>
              <p className="mt-4 text-[1.75rem] font-light leading-tight tracking-[-0.04em] text-ink">Looking for a dentist in Dubai?</p>
              <Link prefetch={false} href="/find-clinics/" className="btn-ink mt-5">Find a dentist <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ServiceLocationPage;
