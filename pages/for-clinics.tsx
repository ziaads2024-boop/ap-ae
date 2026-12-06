import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight, BarChart3, CalendarCheck, Check, ShieldCheck, Users, Eye, Star, LayoutDashboard } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SITE_NAME } from '@/lib/site-data';
import { PortalHero } from '@/components/policy/PolicyPage';
import { FaqList } from '@/components/guide/GuideBlocks';

const BASE_URL = 'https://www.appointpanda.ae';

export default function ForClinicsPage() {
  return (
    <PageLayout>
      <Head>
        <title>{`List Your Dental Clinic — ${SITE_NAME}.ae`}</title>
        <meta name="description" content={`List your dental clinic on ${SITE_NAME}, reach patients searching by emirate and treatment, and manage your profile, bookings and reviews in one place.`} />
        <link rel="canonical" href={`${BASE_URL}/for-clinics/`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${BASE_URL}/for-clinics/`} />
        <meta property="og:image" content={`${BASE_URL}/og-image.png`} />
        <meta property="og:site_name" content="AppointPanda" />
        <meta property="og:locale" content="en_AE" />
        <meta name="twitter:url" content={`${BASE_URL}/for-clinics/`} />
        <meta name="twitter:title" content={`List Your Dental Clinic — ${SITE_NAME}.ae`} />
        <meta name="twitter:description" content={`List your dental clinic on ${SITE_NAME}, reach patients searching by emirate and treatment, and manage your profile, bookings and reviews in one place.`} />
        <meta name="twitter:image" content={`${BASE_URL}/og-image.png`} />
        <link rel="alternate" hrefLang="en-AE" href={`${BASE_URL}/for-clinics/`} />
        <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/for-clinics/`} />
        <link rel="sitemap" type="application/xml" href={`${BASE_URL}/sitemap.xml`} />
        <meta property="og:title" content={`List Your Dental Clinic — ${SITE_NAME}.ae`} />
        <meta property="og:description" content="List your dental clinic on AppointPanda." />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <PortalHero
        kicker="For dental clinics"
        title={<>Grow your practice with <span className="text-navy-700">{SITE_NAME}</span></>}
        subtitle="Claim or create your clinic profile, keep your treatments and hours up to date, and let patients searching your emirate find you."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'For clinics' }]}
        actions={
          <>
            <Link href="/list-your-practice/" className="btn-ink">
              List your clinic <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/pricing/" className="btn-ghost">See pricing</Link>
            <Link href="/claim-profile/" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-ink underline underline-offset-4">Claim an existing profile</Link>
          </>
        }
        aside={
          // Illustration of the clinic dashboard modules (no figures)
          <div aria-hidden="true" className="glass-card p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-white"><LayoutDashboard className="h-4 w-4" /></span>
                  Clinic dashboard
                </span>
                <span className="segmented"><span className="is-active">Profile</span><span>Requests</span></span>
              </div>
              <ul className="mt-5 space-y-2">
                {['Treatments and prices', 'Opening hours', 'Insurance list', 'Appointment requests'].map((t, i) => (
                  <li key={t} className="flex items-center justify-between rounded-[16px] bg-mist px-4 py-3 text-sm font-medium text-ink">
                    {t}
                    <span className={`grid size-6 place-items-center rounded-full ${i < 3 ? 'bg-ink text-white' : 'bg-white text-navy-500'}`}><Check className="h-3.5 w-3.5" /></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="feature-card mt-2.5 flex items-center justify-between !rounded-[22px] px-5 py-4">
              <span className="text-sm font-medium text-ink">Profile live in search</span>
              <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-white">Emirate · Treatment · Near me</span>
            </div>
          </div>
        }
      />

      {/* Features grid */}
      <section className="mx-auto max-w-[1320px] px-5 pb-12 lg:px-9 lg:pb-16">
        <p className="module-label"><span className="dot" aria-hidden="true" />Features</p>
        <h2 className="heading-section mt-3">Everything you need to grow</h2>
        <p className="mt-3 max-w-xl text-navy-700">From profile management to analytics — we handle the platform so you can focus on patients.</p>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: <CalendarCheck className="h-5 w-5" aria-hidden="true" />, title: 'Appointment requests', desc: 'Patients send a request with a preferred day and time of day; you see it in your dashboard and call them to confirm.' },
            { icon: <BarChart3 className="h-5 w-5" aria-hidden="true" />, title: 'Analytics dashboard', desc: 'Track profile views, bookings, and revenue. See exactly where your patients come from.' },
            { icon: <Users className="h-5 w-5" aria-hidden="true" />, title: 'Patient list', desc: 'Keep track of the patients who contacted you through AppointPanda and their requests.' },
            { icon: <Star className="h-5 w-5" aria-hidden="true" />, title: 'Review management', desc: 'Respond to reviews, showcase testimonials, and build your reputation.' },
            { icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />, title: 'Insurance list', desc: 'Show which insurers you accept so patients can filter by their plan.' },
            { icon: <Eye className="h-5 w-5" aria-hidden="true" />, title: 'Visibility in search', desc: 'Appear in emirate, treatment and "near me" searches once your listing is live.' },
          ].map((feature) => (
            <div key={feature.title} className="block-card-static p-6">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-mist text-ink">
                {feature.icon}
              </div>
              <h3 className="mt-4 font-semibold text-ink">{feature.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-navy-700">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Onboarding steps */}
      <section className="px-3 pb-12 lg:px-6 lg:pb-16">
        <div className="mx-auto max-w-[1320px] rounded-[32px] border border-navy-100 bg-white px-5 py-12 shadow-card md:py-14 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="chip-label !bg-mist">Onboarding</span>
            <h2 className="heading-section mt-4">How onboarding works</h2>
          </div>
          <span className="segmented" aria-hidden="true"><span className="is-active">Sign up</span><span>Verify</span><span>Optimise</span><span>Go live</span></span>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: '1', title: 'Sign up', desc: 'Create your clinic profile in minutes.' },
            { step: '2', title: 'Verify', desc: 'We verify your regulatory license.' },
            { step: '3', title: 'Optimise', desc: 'Add treatments, photos, and team.' },
            { step: '4', title: 'Go live', desc: 'Patients can send you appointment requests once your profile is live.' },
          ].map((item) => (
            <li key={item.step} className="rounded-[22px] bg-mist p-6">
              <span className="grid h-8 w-12 place-items-center rounded-full bg-ink text-sm font-medium text-white" aria-hidden="true">0{item.step}</span>
              <h3 className="mt-4 text-lg font-semibold text-ink"><span className="sr-only">Step {item.step}: </span>{item.title}</h3>
              <p className="mt-1 text-[15px] text-navy-700">{item.desc}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-12 lg:pb-16">
        <p className="module-label"><span className="dot" aria-hidden="true" />Questions</p>
        <h2 className="heading-section mt-3">Clinic FAQs</h2>
        <div className="mt-6">
          <FaqList
            faqs={[
              { q: 'How long does it take to get listed?', a: 'A claimed profile can be edited straight away. Verification follows the checks in our verification policy and depends on how quickly we can confirm your licence.' },
              { q: 'Is there a minimum commitment?', a: 'No. You can cancel at any time. We\'re confident you\'ll stay once you see the results.' },
              { q: 'Do you charge commission on bookings?', a: 'No commission whatsoever. You keep 100% of treatment fees. Our model is subscription-based only.' },
              { q: 'Can I manage my own profile?', a: 'Absolutely. You get full access to your clinic dashboard where you can update treatments, prices, photos and opening hours.' },
            ]}
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-3 pb-10 lg:px-6">
        <div className="feature-card mx-auto grid max-w-[1320px] items-end gap-8 px-6 py-12 md:grid-cols-[1.4fr_1fr] md:px-12 lg:py-16">
          <div>
            <span className="chip-label">Next step</span>
            <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1.02] tracking-[-0.05em] text-ink">Ready to grow your practice?</h2>
          </div>
          <div className="md:pb-2">
            <p className="text-[17px] text-navy-800">Questions? <Link href="/contact/" className="font-semibold text-ink underline underline-offset-2">Contact our team</Link> before you sign up.</p>
            <Link href="/list-your-practice/" className="btn-ink mt-6">
              List your clinic today <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
