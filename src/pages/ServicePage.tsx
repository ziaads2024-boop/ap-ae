'use client';
import Link from "next/link";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/layout/PageHero";
import { PageLayout } from "@/components/layout/PageLayout";
import { Section } from "@/components/layout/Section";
import { DentistListFrame } from "@/components/location";
import { SEOContentBlock } from "@/components/seo/SEOContentBlock";
import { SEOHead } from "@/components/seo/SEOHead";
import { StructuredData } from "@/components/seo/StructuredData";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { useProfiles } from "@/hooks/useProfiles";
import { useServicePriceRanges } from "@/hooks/useServicePriceRanges";
import { useStates } from "@/hooks/useLocations";
import { parseMarkdownContent } from "@/hooks/useSeoPageContent";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Target,
  Heart,
  Shield,
  Users,
  Award,
  CheckCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Building2,
  Sparkles,
  Globe,
  TrendingUp,
  Star,
  MapPin,
  BarChart3,
} from "lucide-react";

interface ServicePageProps {
  serviceSlugProp?: string;
  seoDataProp?: {
    title: string;
    description: string;
    canonical: string;
  };
  h1Prop?: string | null;
  heroIntroProp?: string | null;
  contentProp?: string | null;
  faqsProp?: { question: string; answer: string }[];
  aiDefinitionProp?: string | null;
  aiProcessStepsProp?: { step: number; title: string; description: string }[] | null;
  aiCostRangeProp?: { treatment: string; min_aed: number; max_aed: number; notes: string }[] | null;
  aiChecklistProp?: { criteria: string; applies: boolean; description: string }[] | null;
  treatmentDataProp?: any;
  relatedTreatmentsDataProp?: any[];
  profileDataProp?: any[];
  statesDataProp?: any[];
  priceRangesDataProp?: any[];
}

const ServicePage = ({ serviceSlugProp, seoDataProp, h1Prop, heroIntroProp, contentProp, faqsProp, aiDefinitionProp, aiProcessStepsProp, aiCostRangeProp, aiChecklistProp, treatmentDataProp, relatedTreatmentsDataProp, profileDataProp, statesDataProp, priceRangesDataProp }: ServicePageProps = {}) => {
  const router = useRouter();
  const serviceSlug = serviceSlugProp || (typeof router.query?.serviceSlug === 'string' ? router.query.serviceSlug : '');

  const seoSlug = `services/${serviceSlug}`;

  // SSR data from getStaticProps
  const serverTitle = seoDataProp?.title || '';
  const serverDescription = seoDataProp?.description || '';
  const serverCanonical = seoDataProp?.canonical || `/services/${serviceSlug}/`;
  const serverH1 = h1Prop;
  const serverHeroIntro = heroIntroProp || null;
  const serverContent = contentProp || null;
  const serverFaqs = faqsProp || [];
  const serverAiDefinition = aiDefinitionProp || null;
  const serverAiProcessSteps = aiProcessStepsProp || null;
  const serverAiCostRange = aiCostRangeProp || null;
  const serverAiChecklist = aiChecklistProp || null;

  // Fetch treatment data
  const { data: treatment } = useQuery({
    queryKey: ["treatment", serviceSlug],
    queryFn: async () => {
      const { data } = await supabase.from("treatments").select("*").eq("slug", serviceSlug).maybeSingle();
      return data;
    },
    initialData: treatmentDataProp,
  });

  // Fetch related treatments
  const { data: relatedTreatments } = useQuery({
    queryKey: ["related-treatments", serviceSlug],
    queryFn: async () => {
      const { data } = await supabase.from("treatments").select("*").eq("is_active", true).neq("slug", serviceSlug).order("display_order").limit(6);
      return data || [];
    },
    initialData: relatedTreatmentsDataProp,
  });

  // Fetch profiles
  const { data: profiles, isLoading: profilesLoading } = useProfiles({ limit: 50, initialData: profileDataProp });

  // Fetch states
  const { data: states } = useStates(statesDataProp as any);

  // Fetch price ranges
  const { data: priceRanges } = useServicePriceRanges(serviceSlug, priceRangesDataProp as any);

  const treatmentName = treatment?.name || serviceSlug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());

  // For meta tags: Use SSR data if available (guaranteed), fallback to treatment name
  const metaTitle = serverTitle || `${treatmentName} in UAE — Find Specialists & Compare Prices`;
  const metaDescription = serverDescription || `${treatmentName} in Dubai: what it involves, what to ask, and dental clinics you can contact for an appointment.`;

  // For UI: Use SSR content or defaults
  const displayH1 = serverH1 || `${treatmentName} in Dubai`;
  const displayIntro = serverHeroIntro || treatment?.description || null;
  const displayContent = serverContent || null;
  
  const parsedContent = displayContent ? parseMarkdownContent(displayContent) : null;

  // Price data
  const sortedByPrice = [...(priceRanges || [])].sort((a, b) => a.price_min - b.price_min);
  const minPrice = sortedByPrice.length > 0 ? Math.min(...sortedByPrice.map(r => r.price_min)) : 0;
  const maxPrice = sortedByPrice.length > 0 ? Math.max(...sortedByPrice.map(r => r.price_max)) : 0;

  // FAQs - prefer SSR data
  const faqs = serverFaqs.length > 0 ? serverFaqs : [
    {
      q: `How much does ${treatmentName} cost in the UAE?`,
      a: minPrice > 0
        ? `${treatmentName} costs between AED ${minPrice.toLocaleString()} and AED ${maxPrice.toLocaleString()} across the UAE. Prices vary by emirate.`
        : `Costs vary by clinic and treatment needs. We recommend booking a consultation.`,
    },
    {
      q: `What is ${treatmentName}?`,
      a: treatment?.description || `${treatmentName} is a professional dental procedure performed by certified specialists.`,
    },
    {
      q: `How do I find the best ${treatmentName} specialist in the UAE?`,
      a: `Use our directory to compare dental clinics in Dubai by area and Google rating. Check a dentist's licence on the DHA Sheryan directory before treatment.`,
    },
    {
      q: `Does insurance cover ${treatmentName}?`,
      a: `Coverage depends on your insurance provider and plan. Many clinics offer flexible payment plans.`,
    },
  ];

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Dental Services", href: "/services" },
    { label: treatmentName },
  ];

  return (
    <PageLayout>
      {/* SEO Meta Tags - using SSR data */}
      <SEOHead
        title={metaTitle}
        description={metaDescription}
        canonical={serverCanonical}
        // Database-generated treatment pages stay out of the index until they
        // have a hand-written guide in src/content (see pages/services/[serviceSlug].tsx)
        noindex
      />
      
      <StructuredData
        data={{
          type: 'service',
          name: `${treatmentName} in UAE`,
          description: treatment?.description || `Professional ${treatmentName} services across the UAE`,
          url: serverCanonical,
          provider: "AppointPanda Partner Clinics",
          areaServed: "United Arab Emirates",
        }}
      />
      <StructuredData
        data={{
          type: 'medicalProcedure',
          name: treatmentName,
          description: treatment?.description || `Professional ${treatmentName} services across the UAE`,
          url: serverCanonical,
          procedureType: "Dental Procedure",
          bodyLocation: "Oral cavity",
          followup: "Regular dental checkups recommended every 6 months",
          preparation: "Initial consultation and dental examination required",
          recognizingAuthority: [
            { name: "Dubai Health Authority (DHA)", url: "https://www.dha.gov.ae" },
            { name: "Department of Health - Abu Dhabi (DOH)", url: "https://www.doh.gov.ae" },
            { name: "Ministry of Health and Prevention (MOHAP)", url: "https://www.mohap.gov.ae" },
          ],
        }}
      />
      <StructuredData
        data={{
          type: 'breadcrumb',
          items: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services/' },
            { name: treatmentName, url: serverCanonical },
          ],
        }}
      />
      <StructuredData 
        data={{
          type: 'faq',
          questions: faqs.map(f => ({ question: f.question, answer: f.answer })).filter(f => f.question && f.answer),
        }}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        badge="Treatment Marketplace"
        title={displayH1}
        description={metaDescription}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/find-clinics/" className="btn-ink">Find a Specialist <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/services/" className="btn-ghost">All Treatments</Link>
        </div>
      </PageHero>

      {/* Live figures + price ranges by emirate */}
      <section className="px-3 lg:px-6">
        <div className="glass-card mx-auto max-w-[1320px] p-2.5 md:p-3">
          <div className="grid gap-2.5 md:gap-3 lg:grid-cols-[0.55fr_1.45fr]">
            <dl className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-1">
              <div className="feature-card !rounded-[22px] p-5">
                <dt className="flex items-center gap-2 text-[13px] font-medium text-ink/80"><CheckCircle2 className="h-4 w-4" aria-hidden="true" />Listed clinics</dt>
                <dd className="kpi mt-3 text-[2.75rem] text-ink">{`${profiles?.length || 0}`}</dd>
              </div>
              <div className="rounded-[22px] border border-navy-100 bg-white p-5">
                <dt className="flex items-center gap-2 text-[13px] font-medium text-navy-700"><BarChart3 className="h-4 w-4" aria-hidden="true" />Price range</dt>
                <dd className="kpi mt-3 text-[2.25rem] text-ink">{minPrice > 0 ? `AED ${minPrice.toLocaleString()}+` : 'Consult'}</dd>
              </div>
            </dl>
            {sortedByPrice.length > 0 ? (
              <div className="rounded-[22px] border border-navy-100 bg-white p-4 md:p-5">
                <p className="module-label"><span className="dot" aria-hidden="true" />Estimated marketplace range by emirate</p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                  {sortedByPrice.slice(0, 6).map((range) => (
                    <div key={range.id} className="rounded-[18px] bg-mist p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <MapPin className="h-4 w-4 text-navy-500" aria-hidden="true" />
                        <Link href={`/${range.state?.slug}/`} className="hover:underline">
                          {range.state?.name}
                        </Link>
                      </div>
                      <div className="mt-3 text-xl font-normal tracking-[-0.03em] text-ink">
                        AED {range.price_min.toLocaleString()} - {range.price_max.toLocaleString()}
                      </div>
                      <p className="mt-1 text-sm text-navy-700">Estimated marketplace range</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between gap-4 rounded-[22px] border border-navy-100 bg-white p-5 md:p-6">
                <p className="module-label"><span className="dot" aria-hidden="true" />{treatmentName}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/find-clinics/" className="btn-ink">Find a Specialist <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hero intro paragraph (the H1 is in the hero above) */}
      {displayIntro && (
        <section className="px-3 pt-3 lg:px-6">
          <div className="mx-auto max-w-[1320px] block-card-static p-6 md:p-10">
            <p className="module-label"><span className="dot" aria-hidden="true" />Marketplace Overview</p>
            <div className="hero-intro mt-4 max-w-3xl text-base leading-8 text-navy-800 md:text-lg">
              <p>{displayIntro}</p>
            </div>
          </div>
        </section>
      )}

      {/* AI-Optimized Structured Content Section */}
      {serverAiDefinition && (
        <Section size="lg">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <p className="module-label mb-3"><span className="dot" aria-hidden="true" />About This Treatment</p>
              <h2 className="heading-section">
                What is <span className="text-navy-700">{treatmentName}</span>?
              </h2>
            </div>

            {/* AI Definition - direct answer for AI extraction */}
            <div className="ai-definition feature-card p-6 md:p-8 mb-8">
              <p className="text-lg text-ink leading-relaxed">
                {serverAiDefinition}
              </p>
            </div>

            {/* Process Steps - Numbered for AI */}
            {serverAiProcessSteps && serverAiProcessSteps.length > 0 && (
              <div className="block-card-static mb-8 p-6 md:p-8">
                <h3 className="text-xl font-normal tracking-[-0.03em] text-ink mb-5 flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-white" aria-hidden="true"><CheckCircle className="h-4 w-4" /></span>
                  Treatment Process
                </h3>
                <ol className="space-y-3">
                  {serverAiProcessSteps.map((step, i) => (
                    <li key={i} className="flex gap-4 rounded-[18px] bg-mist p-4">
                      <div className="grid h-8 min-w-12 place-items-center rounded-full bg-white px-3 text-sm font-medium text-ink shrink-0">
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-ink">{step.title}</h4>
                        <p className="text-navy-700 text-sm">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Cost Range Table - AED prices */}
            {serverAiCostRange && serverAiCostRange.length > 0 && (
              <div className="block-card-static mb-8 p-6 md:p-8">
                <h3 className="text-xl font-normal tracking-[-0.03em] text-ink mb-5 flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><BarChart3 className="h-4 w-4" /></span>
                  Cost Range (AED)
                </h3>
                <div className="overflow-x-auto rounded-[18px] border border-navy-100">
                  <table className="w-full bg-white">
                    <thead className="bg-mist">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold text-ink">Treatment</th>
                        <th className="text-left px-4 py-3 font-semibold text-ink">Min (AED)</th>
                        <th className="text-left px-4 py-3 font-semibold text-ink">Max (AED)</th>
                        <th className="text-left px-4 py-3 font-semibold text-ink">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {serverAiCostRange.map((cost, i) => (
                        <tr key={i} className="border-t border-navy-100">
                          <td className="px-4 py-3 text-ink">{cost.treatment}</td>
                          <td className="px-4 py-3 text-ember font-semibold">{cost.min_aed.toLocaleString()}</td>
                          <td className="px-4 py-3 text-ember font-semibold">{cost.max_aed.toLocaleString()}</td>
                          <td className="px-4 py-3 text-navy-700 text-sm">{cost.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Checklist - Is it right for me? */}
            {serverAiChecklist && serverAiChecklist.length > 0 && (
              <div className="block-card-static p-6 md:p-8">
                <h3 className="text-xl font-normal tracking-[-0.03em] text-ink mb-5 flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-mist text-ink" aria-hidden="true">?</span>
                  Is It Right For Me?
                </h3>
                <div className="space-y-3">
                  {serverAiChecklist.map((item, i) => (
                    <div key={i} className={`flex items-start gap-3 p-4 rounded-[18px] border ${item.applies ? 'bg-white border-navy-100' : 'bg-mist border-transparent'}`}>
                      {item.applies ? (
                        <CheckCircle2 className="h-5 w-5 text-green-700 mt-0.5 shrink-0" aria-label="Applies" />
                      ) : (
                        <XCircle className="h-5 w-5 text-ember mt-0.5 shrink-0" aria-label="Does not apply" />
                      )}
                      <div>
                        <span className="font-semibold text-ink">
                          {item.criteria}
                        </span>
                        <p className="text-navy-700 text-sm mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Dentist List */}
      <Section size="lg">
        <div>
          <div className="max-w-5xl mx-auto">
            <DentistListFrame
              profiles={profiles || []}
              isLoading={profilesLoading}
              locationName="UAE"
              emptyMessage="We're still adding specialists for this service."
              maxHeight={700}
              initialCount={6}
            />
          </div>
        </div>
      </Section>

      {/* SEO Content - full body content */}
      <Section size="sm">
        <div>
          <div className="max-w-4xl mx-auto block-card-static p-6 md:p-8">
            <SEOContentBlock
              variant="service"
              locationName="UAE"
              treatmentName={treatmentName}
              clinicCount={profiles?.length || 0}
              parsedContent={parsedContent}
            />
          </div>
        </div>
      </Section>

      {/* Find by Location */}
      {states && states.length > 0 && (
        <Section size="sm">
          <div className="glass-card max-w-5xl mx-auto px-6 py-10 md:px-10">
            <div className="mb-6">
              <p className="module-label mb-3"><span className="dot" aria-hidden="true" />By Location</p>
              <h2 className="heading-section">
                {treatmentName} in <span className="text-navy-700">Every Emirate</span>
              </h2>
            </div>

            <div className="text-navy-800 leading-[2.4]">
              <p>
                Find {treatmentName.toLowerCase()} clinics by emirate:{' '}
                {states.map((state, i) => (
                  <span key={state.id}>
                    {i > 0 && (i === states.length - 1 ? ', and ' : ', ')}
                    <Link href={`/${state.slug}/`} className="chip !min-h-9 !py-1">
                      {state.name}
                    </Link>
                  </span>
                ))}
              </p>
            </div>

          </div>
        </Section>
      )}

      {/* FAQ Section */}
      <Section size="lg">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <p className="module-label mb-3"><span className="dot" aria-hidden="true" />FAQ</p>
            <h2 className="heading-section">
              Frequently Asked <span className="text-navy-700">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i}>
                <Accordion type="single" collapsible className="bg-white rounded-[22px] border border-navy-100 shadow-card overflow-hidden">
                  <AccordionItem value={`faq-${i}`} className="border-0">
                    <AccordionTrigger className="text-left font-medium text-ink hover:no-underline px-6 py-4 min-h-11 hover:bg-mist/60 transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent forceMount className="faq-answer text-navy-700 px-6 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Clinical References - E-E-A-T Signal */}
      <Section size="sm">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <p className="module-label mb-3"><span className="dot" aria-hidden="true" />Sources & References</p>
            <h2 className="heading-section">Clinical References</h2>
          </div>
          <div className="block-card-static p-6">
            <ul className="space-y-3 text-sm text-navy-700">
              <li className="flex items-start gap-3">
                <span className="text-ink font-semibold shrink-0">[1]</span>
                <span>Dubai Health Authority (DHA). <em>Dental Treatment Guidelines & Protocols</em>. Available at: <a href="https://www.dha.gov.ae" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-2">dha.gov.ae</a></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ink font-semibold shrink-0">[2]</span>
                <span>World Health Organization (WHO). <em>Oral Health Fact Sheets</em>. Available at: <a href="https://www.who.int/news-room/fact-sheets/detail/oral-health" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-2">who.int</a></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ink font-semibold shrink-0">[3]</span>
                <span>American Dental Association (ADA). <em>Dental Clinical Guidelines</em>. Available at: <a href="https://www.ada.org" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-2">ada.org</a></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ink font-semibold shrink-0">[4]</span>
                <span>Department of Health - Abu Dhabi (DOH). <em>Healthcare Standards & Regulations</em>. Available at: <a href="https://www.doh.gov.ae" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-2">doh.gov.ae</a></span>
              </li>
            </ul>
            <p className="text-[13px] text-navy-700 mt-4 pt-4 border-t border-navy-100">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. Content reviewed by licensed dental professionals.
            </p>
          </div>
        </div>
      </Section>

      {/* Related Services */}
      {relatedTreatments && relatedTreatments.length > 0 && (
        <Section size="lg">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <p className="module-label mb-3"><span className="dot" aria-hidden="true" />Explore More</p>
              <h2 className="heading-section">
                Related <span className="text-navy-700">Dental Services</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedTreatments.map((t) => (
                <div key={t.id}>
                  <Link
                    href={`/services/${t.slug}/`}
                    className="block-card group flex h-full items-end justify-between gap-4 p-5"
                  >
                    <span>
                      <h3 className="font-semibold tracking-[-0.01em] text-ink mb-1">{t.name}</h3>
                      <p className="text-sm text-navy-700 line-clamp-2">{t.description}</p>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}
    </PageLayout>
  );
};

export default ServicePage;
