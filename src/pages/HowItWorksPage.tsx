import Link from "next/link";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import { PageHero } from "@/components/layout/PageHero";
import { GuideCta } from "@/components/guide/GuideBlocks";
import {
  Search,
  UserCheck,
  Calendar,
  Star,
  ArrowRight,
  CheckCircle,
  Building2,
  TrendingUp,
  Shield,
  Phone,
} from "lucide-react";

const HowItWorksPage = () => {
  const patientSteps = [
    {
      step: 1,
      icon: Search,
      title: "Search",
      description: "Choose an area and a reason for your visit or a treatment, then compare listed clinics nearby."
    },
    {
      step: 2,
      icon: UserCheck,
      title: "Compare",
      description: "Open clinic and dentist profiles to see treatments, opening hours, insurance and Google ratings. Read the treatment guide to know what to ask."
    },
    {
      step: 3,
      icon: Calendar,
      title: "Book",
      description: "Send a request with a preferred day and time of day. The clinic, or our team if the clinic is not on AppointPanda yet, calls you to agree a time."
    },
    {
      step: 4,
      icon: Star,
      title: "Give feedback",
      description: "After your visit you can review the clinic on Google or send private feedback to the clinic. Both options are always open to you."
    },
  ];

  const dentistSteps = [
    {
      step: 1,
      icon: Building2,
      title: "Create Profile",
      description: "List your practice for free or claim an existing profile. Add your services, qualifications, and photos."
    },
    {
      step: 2,
      icon: Shield,
      title: "Get Verified",
      description: "Complete the checks in our verification policy to show a verified label. Verification does not change your position in search results."
    },
    {
      step: 3,
      icon: Phone,
      title: "Receive Inquiries",
      description: "Get appointment requests directly from patients searching for dental care in your area."
    },
    {
      step: 4,
      icon: TrendingUp,
      title: "Grow Your Practice",
      description: "Build your reputation with patient reviews and attract more patients to your clinic."
    },
  ];

  const patientBenefits = [
    "Clinic listings with Google ratings, shown as reported",
    "Google ratings shown as reported, never edited",
    "Easy online appointment requests",
    "Compare clinics and prices",
    "Find specialists for any treatment",
    "100% free to use"
  ];

  const dentistBenefits = [
    "Free basic listing",
    "Receive appointment requests from patients",
    "Verified badge for trust",
    "Keep treatments, prices and hours up to date",
    "Manage reviews and reputation",
    "Analytics and insights"
  ];

  return (
    <PageLayout>
      <SEOHead
        title="How It Works | Find Dentists or List Your Practice"
        description="Learn how AppointPanda works. Patients can search, compare, and book dental appointments. Dentists can list their practice and reach more patients."
        canonical="/how-it-works/"
        keywords={['how to find dentist', 'book dental appointment', 'list dental practice', 'dental directory']}
      />

      <PageHero
        badge="How it works"
        title="Finding dental care made"
        highlight="simple"
        description="From search to booking, here's how AppointPanda helps you find the right dentist in just a few steps."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]}
        tone="sky"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/find-clinics/" className="btn-ink">
            Find a dentist <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/list-your-practice/" className="btn-ghost">
            <Building2 className="h-4 w-4" aria-hidden="true" /> List your clinic
          </Link>
          <span className="segmented ml-1 hidden md:inline-flex" aria-hidden="true">
            <span className="is-active">Search</span><span>Compare</span><span>Book</span><span>Feedback</span>
          </span>
        </div>
      </PageHero>

      {/* For Patients */}
      <section className="px-3 lg:px-6">
        <div className="glass-card mx-auto max-w-[1320px] p-2.5 md:p-3">
          <div className="rounded-[22px] border border-navy-100 bg-white px-5 py-8 md:px-8 md:py-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="module-label"><span className="dot" aria-hidden="true" />For patients</p>
                <h2 className="heading-section mt-3">Find your dentist</h2>
              </div>
              <span className="chip-label !bg-mist">4 steps</span>
            </div>

            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {patientSteps.map((item) => (
                <li key={item.step} className="flex h-full flex-col rounded-[20px] bg-mist p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-8 min-w-12 place-items-center rounded-full bg-ink px-3 text-sm font-medium text-white" aria-hidden="true">0{item.step}</span>
                    <span className="grid size-10 place-items-center rounded-full bg-white text-ink" aria-hidden="true"><item.icon className="h-[18px] w-[18px]" /></span>
                  </div>
                  <h3 className="mt-6 text-xl font-normal tracking-[-0.03em] text-ink">
                    <span className="sr-only">Step {item.step}: </span>{item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-2.5 grid items-center gap-6 rounded-[22px] border border-navy-100 bg-white p-6 md:mt-3 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <h3 className="text-xl font-normal tracking-[-0.03em] text-ink">Patient benefits</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {patientBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-[15px] text-navy-800">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/find-clinics/" className="btn-ink">
              Find a dentist <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* For Dentists */}
      <section className="px-3 py-10 lg:px-6 lg:py-14">
        <div className="mx-auto grid max-w-[1320px] gap-3 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="block-card-static px-5 py-8 md:px-8 md:py-10">
            <p className="module-label"><span className="dot" aria-hidden="true" />For dentists</p>
            <h2 className="heading-section mt-3">Grow your practice</h2>

            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {dentistSteps.map((item) => (
                <li key={item.step} className="flex h-full gap-4 rounded-[20px] border border-navy-100 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><item.icon className="h-[18px] w-[18px]" /></span>
                  <div>
                    <p className="text-[13px] font-medium text-navy-700" aria-hidden="true">Step 0{item.step}</p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.01em] text-ink">
                      <span className="sr-only">Step {item.step}: </span>{item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-navy-700">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="feature-card flex flex-col justify-between gap-8 p-6 md:p-8">
            <div>
              <span className="chip-label">For clinics</span>
              <h3 className="mt-5 text-[2rem] font-light leading-[1.05] tracking-[-0.045em] text-ink">Dentist benefits</h3>
              <ul className="mt-5 space-y-3">
                {dentistBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-[15px] text-ink">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <Link href="/list-your-practice/" className="btn-ink w-full">
                List your practice <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-sm text-ink">
                Already listed? <Link href="/claim-profile/" className="font-semibold text-ink underline underline-offset-2">Claim your profile</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <GuideCta
        title="Ready to get started?"
        text="Find a clinic near you, or list your practice for free."
        href="/find-clinics/"
        cta="Find a dentist"
      />
    </PageLayout>
  );
};

export default HowItWorksPage;
