import Head from 'next/head';
import Link from 'next/link';
import { Check, Minus, ArrowRight, Store, Star, Building2 } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PortalHero } from '@/components/policy/PolicyPage';
import { GuideCta } from '@/components/guide/GuideBlocks';
import { SITE_NAME } from '@/lib/site-data';

const BASE_URL = 'https://www.appointpanda.ae';

const plans = [
  {
    name: 'Starter', price: 'Free', icon: <Store className="h-5 w-5" aria-hidden="true" />,
    features: ['Single clinic profile', 'Basic listing on directory', 'Manual profile updates', 'Email support'],
    cta: 'Get started', featured: false,
  },
  {
    name: 'Growth', price: 'AED 499', period: '/mo', icon: <Star className="h-5 w-5" aria-hidden="true" />,
    features: ['Everything in Starter', 'Appointment requests in your dashboard', 'Analytics dashboard', 'Review management', 'Insurance list on your profile', 'Priority support'],
    cta: 'Start free trial', featured: true,
  },
  {
    name: 'Network', price: 'AED 1,499', period: '/mo', icon: <Building2 className="h-5 w-5" aria-hidden="true" />,
    features: ['Everything in Growth', 'Multi-branch management', 'Dedicated account manager'],
    cta: 'Contact sales', featured: false,
  },
];

export default function PricingPage() {
  return (
    <PageLayout>
      <Head>
        <title>{`Pricing — ${SITE_NAME}.ae`}</title>
        <meta name="description" content={`Simple, transparent pricing for dental clinics. From free listing to premium multi-branch plans with analytics, booking, and priority placement.`} />
        <link rel="canonical" href={`${BASE_URL}/pricing/`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${BASE_URL}/pricing/`} />
        <meta property="og:image" content={`${BASE_URL}/og-image.png`} />
        <meta property="og:site_name" content="AppointPanda" />
        <meta property="og:locale" content="en_AE" />
        <meta name="twitter:url" content={`${BASE_URL}/pricing/`} />
        <meta name="twitter:title" content={`Pricing — ${SITE_NAME}.ae`} />
        <meta name="twitter:description" content={`Simple, transparent pricing for dental clinics. From free listing to premium multi-branch plans with analytics, booking, and priority placement.`} />
        <meta name="twitter:image" content={`${BASE_URL}/og-image.png`} />
        <link rel="alternate" hrefLang="en-AE" href={`${BASE_URL}/pricing/`} />
        <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/pricing/`} />
        <link rel="sitemap" type="application/xml" href={`${BASE_URL}/sitemap.xml`} />
        <meta property="og:title" content={`Pricing — ${SITE_NAME}.ae`} />
        <meta property="og:description" content="Simple pricing for dental clinics." />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <PortalHero
        kicker="Simple, transparent"
        title={<>Pricing for <span className="text-navy-700">every practice</span></>}
        subtitle="From a free starter listing to a full growth platform. No commission, no hidden fees."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'For clinics', href: '/for-clinics/' }, { label: 'Pricing' }]}
        actions={
          <>
            <Link href="/list-your-practice/" className="btn-ink">List your clinic <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/claim-profile/" className="btn-ghost">Claim your profile</Link>
          </>
        }
      >
        <ul className="flex flex-wrap gap-2 text-sm font-medium text-ink">
          <li className="chip-label !pl-3 before:!hidden"><Check className="h-4 w-4" aria-hidden="true" /> No setup fee</li>
          <li className="chip-label !pl-3 before:!hidden"><Check className="h-4 w-4" aria-hidden="true" /> Cancel anytime</li>
          <li className="chip-label !pl-3 before:!hidden"><Check className="h-4 w-4" aria-hidden="true" /> Zero commission</li>
        </ul>
      </PortalHero>

      <div className="mx-auto max-w-[1320px] px-5 pb-16 lg:px-9">
        <div className="glass-card grid grid-cols-1 gap-2.5 p-2.5 md:grid-cols-3 md:gap-3 md:p-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`flex flex-col p-6 md:p-7 ${plan.featured ? 'feature-card shadow-elevated' : 'rounded-[22px] border border-navy-100 bg-white'}`}>
              <div className="mb-5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className={`grid h-10 w-10 place-items-center rounded-full ${plan.featured ? 'bg-ink text-white' : 'bg-mist text-ink'}`}>
                    {plan.icon}
                  </div>
                  <h2 className="font-semibold text-ink">{plan.name}</h2>
                </div>
                {plan.featured && <span className="rounded-full bg-white/70 px-3 py-1 text-[13px] font-medium text-ink">Most features</span>}
              </div>
              <p className="mb-6 flex items-baseline gap-1">
                <span className="kpi text-[3rem] text-ink">{plan.price}</span>
                {plan.period && <span className="text-sm text-navy-700">{plan.period}</span>}
              </p>
              <ul className={`mb-8 space-y-3 border-t pt-5 ${plan.featured ? 'border-white/60' : 'border-navy-100'}`}>
                {plan.features.map((f, i) => (
                  <li key={i} className={`flex items-start gap-2 text-[15px] ${plan.featured ? 'text-ink' : 'text-navy-800'}`}>
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${plan.featured ? 'bg-white/70' : 'bg-mist'}`}><Check className="h-3 w-3 text-ink" aria-hidden="true" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/for-clinics/" className={`${plan.featured ? 'btn-ink' : 'btn-ghost'} mt-auto w-full`}>
                {plan.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        {/* Feature comparison table */}
        <div className="mt-16">
          <p className="module-label"><span className="dot" aria-hidden="true" />Side by side</p>
          <h2 className="heading-section mt-3">Compare plans</h2>
          <div className="mt-6 overflow-x-auto rounded-[24px] border border-navy-100 bg-white shadow-card">
            <table className="w-full min-w-[520px] text-sm">
              <caption className="sr-only">Features included in each plan</caption>
              <thead>
                <tr className="border-b border-navy-100 bg-mist/60">
                  <th scope="col" className="px-5 py-4 text-left font-semibold text-ink">Feature</th>
                  <th scope="col" className="px-4 py-3 text-center font-semibold text-ink">Starter</th>
                  <th scope="col" className="px-4 py-3 text-center font-semibold text-ink">Growth</th>
                  <th scope="col" className="px-4 py-3 text-center font-semibold text-ink">Network</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Clinic profile', true, true, true],
                  ['Treatments, prices and hours', true, true, true],
                  ['Appointment requests', false, true, true],
                  ['Analytics dashboard', false, true, true],
                  ['Review management', false, true, true],
                  ['Insurance list on profile', false, true, true],
                  ['Multi-branch', false, false, true],
                  ['Dedicated manager', false, false, true],
                ].map((row) => (
                  <tr key={row[0] as string} className="border-b border-navy-100/70 last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-left font-normal text-navy-800">{row[0]}</th>
                    {[1, 2, 3].map((j) => (
                      <td key={j} className="px-4 py-3 text-center">
                        {row[j]
                          ? <span className="inline-grid size-7 place-items-center rounded-full bg-ink text-white"><Check className="h-3.5 w-3.5" aria-label="Included" /></span>
                          : <span className="inline-grid size-7 place-items-center rounded-full bg-mist text-navy-500"><Minus className="h-3.5 w-3.5" aria-label="Not included" /></span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <GuideCta
        title="Put your clinic in front of Dubai patients"
        text="Add your practice for free, or claim the profile we already list, and upgrade when you want appointment requests."
        href="/list-your-practice/"
        cta="List your clinic"
      />
    </PageLayout>
  );
}
