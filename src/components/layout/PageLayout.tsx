'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { navEmirateBySlug as emirateBySlug, navEmirateOfPath as emirateOfPath, isLiveEmirate } from '@/lib/navLinks';

/** Shown on every page in an emirate that is not live yet. */
function ComingSoonBanner() {
  const router = useRouter();
  const slug = emirateOfPath(router.asPath || '');
  if (!slug || isLiveEmirate(slug)) return null;
  const name = emirateBySlug(slug)?.name || 'this emirate';
  return (
    <div className="glass-card mx-auto mt-3 flex max-w-[1320px] items-start gap-3 !rounded-[22px] px-5 py-3.5 text-[15px] text-navy-800 lg:mx-6 xl:mx-auto" role="status">
      <span className="dot mt-2" aria-hidden="true" />
      <span>
      <strong className="font-semibold text-ink">Coming soon to {name}.</strong>{' '}
      AppointPanda is live in Dubai. Listings and guides for {name} are for information only and online appointment requests are not open here yet.{' '}
      <Link href="/dubai/" className="font-semibold text-ink underline underline-offset-2">Find a dentist in Dubai</Link>
      </span>
    </div>
  );
}

interface PageLayoutProps {
  children: ReactNode;
  hideNavbar?: boolean;
  hideFooter?: boolean;
}

export function PageLayout({
  children,
  hideNavbar = false,
  hideFooter = false,
}: PageLayoutProps) {
  return (
    // overflow-x-clip (not hidden): hidden turns this wrapper into a scroll
    // container, which stops position:sticky (header, profile request panel).
    <div className="relative min-h-screen bg-page-wash font-sans text-ink overflow-x-clip">
      <a href="#main" className="skip-link">Skip to content</a>
      {!hideNavbar && <Navbar />}
      <ComingSoonBanner />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
