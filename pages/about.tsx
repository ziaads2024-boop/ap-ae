import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight, Building2, Compass, Mail, Receipt, Search, Stethoscope } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PortalHero } from '@/components/policy/PolicyPage';
import { SITE_NAME } from '@/lib/site-data';
import { GuideCta } from '@/components/guide/GuideBlocks';

const BASE_URL = 'https://www.appointpanda.ae';

export default function AboutPage() {
  return (
    <PageLayout>
      <Head>
        <title>{`About ${SITE_NAME}.ae — Dubai Dental Directory`}</title>
        <meta name="description" content={`${SITE_NAME}.ae is an independent UAE dental directory and guide: plain-language treatment guides and a directory of licensed clinics, live in Dubai with other emirates coming soon. Learn more about our mission.`} />
        <link rel="canonical" href={`${BASE_URL}/about/`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${BASE_URL}/about/`} />
        <meta property="og:image" content={`${BASE_URL}/og-image.png`} />
        <meta property="og:site_name" content="AppointPanda" />
        <meta property="og:locale" content="en_AE" />
        <meta name="twitter:url" content={`${BASE_URL}/about/`} />
        <meta name="twitter:title" content={`About ${SITE_NAME}.ae — Dubai Dental Directory`} />
        <meta name="twitter:description" content={`${SITE_NAME}.ae is an independent UAE dental directory and guide: plain-language treatment guides and a directory of licensed clinics, live in Dubai with other emirates coming soon. Learn more about our mission.`} />
        <meta name="twitter:image" content={`${BASE_URL}/og-image.png`} />
        <link rel="alternate" hrefLang="en-AE" href={`${BASE_URL}/about/`} />
        <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/about/`} />
        <link rel="sitemap" type="application/xml" href={`${BASE_URL}/sitemap.xml`} />
        <meta property="og:title" content={`About ${SITE_NAME}.ae`} />
        <meta property="og:description" content="Plain-language dental guides and a directory of licensed clinics in Dubai." />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <PortalHero
        kicker="About us"
        live
        title={<>Dental care, <span className="text-navy-700">explained</span></>}
        subtitle={`${SITE_NAME}.ae helps people in the UAE understand dental treatment and find licensed clinics near them, without the sales pitch.`}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        actions={
          <>
            <Link href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a dentist</Link>
            <Link href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
          </>
        }
        aside={
          <div className="feature-card p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-ink/80">What we are</span>
              <span className="grid size-9 place-items-center rounded-full bg-white/60 text-ink" aria-hidden="true"><Compass className="h-4 w-4" /></span>
            </div>
            <p className="mt-3 text-[2.25rem] font-light leading-[1.02] tracking-[-0.05em] text-ink">Directory · Guides</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              <li><span className="rounded-full bg-white/70 px-3 py-1.5 text-[13px] font-medium text-ink">Prices in AED</span></li>
              <li><span className="rounded-full bg-white/70 px-3 py-1.5 text-[13px] font-medium text-ink">Google ratings as reported</span></li>
              <li><span className="rounded-full bg-white/70 px-3 py-1.5 text-[13px] font-medium text-ink">No sign-up</span></li>
            </ul>
          </div>
        }
      />

      <div className="mx-auto max-w-[1320px] px-5 pb-6 lg:px-9">
        <section aria-labelledby="who-we-are" className="glass-card p-2.5 md:p-3">
          <div className="px-3 pb-4 pt-5 md:px-5">
            <p className="module-label"><span className="dot" aria-hidden="true" />The basics</p>
            <h2 id="who-we-are" className="heading-section mt-3">Who we are</h2>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2 md:gap-3">
            <div className="rounded-[22px] border border-navy-100 bg-white p-6">
              <span className="grid size-10 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Building2 className="h-[18px] w-[18px]" /></span>
              <h3 className="mt-4 font-semibold text-ink">What AppointPanda is</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">
                {SITE_NAME}.ae is an online directory of dental clinics and a set of plain-language treatment guides.
                We are live in Dubai; listings and guides for the other emirates are coming soon and are for information only.
              </p>
            </div>
            <div className="rounded-[22px] border border-navy-100 bg-white p-6">
              <span className="grid size-10 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Stethoscope className="h-[18px] w-[18px]" /></span>
              <h3 className="mt-4 font-semibold text-ink">A directory, not a clinic</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">
                We do not provide dental treatment, diagnose or employ dentists. When you request an appointment, the clinic
                (or our team, if the clinic is not on {SITE_NAME} yet) contacts you to agree a time. Treatment decisions are between you and your dentist.
              </p>
            </div>
            <div className="rounded-[22px] border border-navy-100 bg-white p-6">
              <span className="grid size-10 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Receipt className="h-[18px] w-[18px]" /></span>
              <h3 className="mt-4 font-semibold text-ink">How we make money</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">
                Clinics can pay for a subscription with extra profile and request tools, and for verification of their listing.
                Clinics do not pay to rank: paying does not change a clinic&apos;s position in search results.{' '}
                <Link href="/pricing/" className="font-medium text-ink underline underline-offset-2">See clinic pricing</Link>
              </p>
            </div>
            <div className="rounded-[22px] bg-ink p-6 text-white">
              <span className="grid size-10 place-items-center rounded-full bg-white/10 text-white" aria-hidden="true"><Mail className="h-[18px] w-[18px]" /></span>
              <h3 className="mt-4 font-semibold">Contact us</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                Questions, corrections or press enquiries:
              </p>
              <a href="mailto:hello@appointpanda.ae" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                <Mail className="h-4 w-4" aria-hidden="true" /> hello@appointpanda.ae
              </a>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14" aria-labelledby="mission">
          <div>
            <p className="module-label"><span className="dot" aria-hidden="true" />Why we exist</p>
            <h2 id="mission" className="heading-section mt-3">Our mission</h2>
          </div>
          <div className="block-card-static space-y-4 p-6 text-[16px] leading-relaxed text-navy-800 md:p-8">
            <p className="text-xl font-light leading-snug tracking-[-0.02em] text-ink md:text-2xl">
              Choosing a dentist should not mean guessing. We explain treatments and typical costs in plain
              language, show where each piece of information comes from, and make it simple to contact a clinic,
              starting with Dubai.
            </p>
            <p>
              Our treatment and emirate guides are written by our editorial team and reviewed regularly; each shows when it was last reviewed.
              Prices in our guides are indicative ranges, not quotes. Clinic ratings come from Google and are shown as reported.
              Our <Link href="/verification-policy/" className="font-medium text-ink underline underline-offset-2">verification policy</Link> explains exactly what a &ldquo;verified&rdquo; label on a listing means.
            </p>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="values">
          <p className="module-label"><span className="dot" aria-hidden="true" />Principles</p>
          <h2 id="values" className="heading-section mt-3">Our values</h2>
          <ol className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
            {[
              { title: 'Transparency', desc: 'We say where information comes from, when it was last reviewed, and what it does not cover.' },
              { title: 'Trust', desc: 'We never write, buy or edit reviews, and listing a clinic is not a recommendation.' },
              { title: 'Accessibility', desc: 'Dental care should be easy to find and compare, with prices in AED and no sign-up needed.' },
            ].map((v, i) => (
              <li key={v.title} className="block-card-static p-6">
                <span className="grid h-8 w-12 place-items-center rounded-full bg-ink text-sm font-medium text-white" aria-hidden="true">0{i + 1}</span>
                <h3 className="mt-5 text-xl font-normal tracking-[-0.03em] text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{v.desc}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/editorial-policy/" className="chip !bg-white hover:!bg-mist">Editorial policy <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/medical-review-policy/" className="chip !bg-white hover:!bg-mist">Medical review policy <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </section>
      </div>

      <GuideCta
        title="Find your dentist"
        text="Compare licensed clinics in Dubai by area, treatment and insurance."
        href="/find-clinics/"
        cta="Find a dentist"
      />
    </PageLayout>
  );
}
