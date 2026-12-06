'use client';
import Link from "next/link";
import Head from "next/head";
import { PageLayout } from "@/components/layout/PageLayout";
import { CheckCircle, Mail, Clock, ArrowRight, Phone } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const BASE_URL = 'https://www.appointpanda.ae';

const ListYourPracticeSuccessPage = () => {
  const { data: siteSettings } = useSiteSettings();
  const supportEmail = siteSettings?.contactDetails?.support_email || 'support@AppointPanda.ae';

  return (
    <PageLayout>
      <Head>
        <title>Submission Received | AppointPanda</title>
        <meta name="description" content="Your practice listing request has been received. Our team will review and verify your details within 24-48 hours." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={`${BASE_URL}/list-your-practice/success/`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${BASE_URL}/list-your-practice/success/`} />
        <meta property="og:image" content={`${BASE_URL}/og-image.png`} />
        <meta property="og:site_name" content="AppointPanda" />
        <meta property="og:locale" content="en_AE" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`${BASE_URL}/list-your-practice/success/`} />
        <meta name="twitter:title" content="Submission Received | AppointPanda" />
        <meta name="twitter:description" content="Your practice listing request has been received. Our team will review and verify your details within 24-48 hours." />
        <meta name="twitter:image" content={`${BASE_URL}/og-image.png`} />
        <link rel="alternate" hrefLang="en-AE" href={`${BASE_URL}/list-your-practice/success/`} />
        <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/list-your-practice/success/`} />
        <link rel="sitemap" type="application/xml" href={`${BASE_URL}/sitemap.xml`} />
      </Head>
      <section className="px-3 pt-6 lg:px-6 lg:pt-10">
        <div className="mx-auto max-w-[1320px] px-2 pb-6 lg:px-6">
          <span className="chip-label">List your practice</span>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-ink text-white shadow-elevated" aria-hidden="true">
              <CheckCircle className="h-8 w-8" />
            </span>
            <h1 className="text-[clamp(2.6rem,6.4vw,5.5rem)] font-light leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">
              Submission <span className="text-navy-700">Received!</span>
            </h1>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-800 md:text-xl">
            Thank you for listing your practice with us. We're excited to have you on board!
          </p>
        </div>

        <div className="glass-card mx-auto mt-6 max-w-[1320px] p-2.5 md:p-3">
          <div className="grid gap-2.5 md:gap-3 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-2.5 md:gap-3">
              <div className="rounded-[22px] border border-navy-100 bg-white p-6">
                <span className="grid size-10 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Mail className="h-[18px] w-[18px]" /></span>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-ink">Check Your Email</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-navy-700">
                  We've sent a confirmation email with details about your submission and next steps.
                </p>
              </div>
              <div className="feature-card p-6">
                <span className="grid size-10 place-items-center rounded-full bg-white/70 text-ink" aria-hidden="true"><Clock className="h-[18px] w-[18px]" /></span>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-ink">What's Next?</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/85">
                  Our team will review your listing within 24-48 hours and reach out to complete the verification process.
                </p>
              </div>
            </div>

            <div className="rounded-[22px] border border-navy-100 bg-white p-6 md:p-8">
              <h3 className="module-label !text-ink"><span className="dot" aria-hidden="true" />Verification Timeline</h3>
              <ol className="mt-6 space-y-3">
                {[
                  { t: 'Submission Received', d: 'Your listing request is now in our queue' },
                  { t: 'Team Review', d: "We'll verify your practice details (24-48 hours)" },
                  { t: 'Account Setup', d: "You'll receive login credentials to manage your profile" },
                  { t: 'Go Live', d: 'Your profile will be visible to patients searching on AppointPanda' },
                ].map((step, i) => (
                  <li key={step.t} className={i === 0 ? 'flex items-start gap-4 rounded-[18px] bg-mist p-4' : 'flex items-start gap-4 rounded-[18px] border border-navy-100 p-4'}>
                    <span className={i === 0 ? 'grid h-8 min-w-12 place-items-center rounded-full bg-ink px-3 text-sm font-medium text-white' : 'grid h-8 min-w-12 place-items-center rounded-full bg-mist px-3 text-sm font-medium text-ink'} aria-hidden="true">0{i + 1}</span>
                    <div>
                      <p className="font-semibold text-ink">{step.t}</p>
                      <p className="text-sm text-navy-700">{step.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1320px] flex-col items-start gap-4 px-2 py-10 sm:flex-row sm:items-center lg:px-6">
          <Link href="/" className="btn-ink">
            Back to Home <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-ghost">
            <Phone className="h-4 w-4" aria-hidden="true" /> Contact Support
          </Link>
          <p className="text-sm text-navy-700 sm:ml-auto">
            Questions? Email us at <a href={`mailto:${supportEmail}`} className="font-semibold text-ink underline underline-offset-2">{supportEmail}</a>
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default ListYourPracticeSuccessPage;
