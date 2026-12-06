import Link from 'next/link';
import { ArrowUpRight, Home, Search } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { PortalHero } from '@/components/policy/PolicyPage';
import { services, urls } from '@/content';

export default function NotFoundPage() {
  return (
    <PageLayout>
      <SEOHead title="Page not found" description="This page does not exist or has moved." canonical="/404/" noindex />
      <PortalHero
        kicker="404"
        title="We could not find that page"
        subtitle="It may have moved, or the link may be wrong. These pages can help you find a dentist."
        actions={
          <>
            <Link href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a dentist in Dubai</Link>
            <Link href="/" className="btn-ghost"><Home className="h-4 w-4" aria-hidden="true" /> Home</Link>
          </>
        }
        aside={
          <div aria-hidden="true" className="feature-card grid min-h-[220px] place-items-center p-6">
            <span className="kpi text-[clamp(5rem,12vw,9rem)] font-extralight text-ink/80">404</span>
          </div>
        }
      />
      <div className="mx-auto max-w-[1320px] px-5 pb-16 lg:px-9">
        <div className="block-card-static p-6 md:p-8">
          <p className="module-label"><span className="dot" aria-hidden="true" />Start here</p>
          <h2 className="heading-section mt-3">Treatment guides</h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-navy-100/80">
                <Link href={urls.service(s.slug)} className="group flex min-h-12 items-center justify-between gap-3 py-2 text-[15px] font-medium text-ink">
                  <span className="group-hover:underline group-hover:underline-offset-2">{s.name}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-500 group-hover:text-ink" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-navy-700">Something missing that should be here? <Link href="/contact/" className="font-medium text-ink underline">Tell us</Link>.</p>
        </div>
      </div>
    </PageLayout>
  );
}
