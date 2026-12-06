'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, ChevronDown, LocateFixed, ArrowRight, Search } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import {
  navServices as services, navEmirates as emirates, navUrls as urls, isLiveEmirate,
  navDubaiAreas as dubaiAreas, NAV_AREA_GROUPS as DUBAI_AREA_GROUPS, navVisitReasons as visitReasons,
} from '@/lib/navLinks';

type MenuKey = 'treatments' | 'emirates' | null;

const simpleLinks = [
  { label: 'Find clinics', href: '/find-clinics/' },
  { label: 'Insurance', href: '/insurance/' },
  { label: 'Guides', href: '/blog/' },
];

/**
 * Panda mark: a round tile with a minimal panda head (ears + face as one
 * silhouette, tilted eye patches, small nose). Monochrome by design.
 */
export function PandaMark({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  const tile = inverted ? '#FFFFFF' : '#111318';
  const face = inverted ? '#111318' : '#FFFFFF';
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} focusable="false">
      <circle cx="16" cy="16" r="16" fill={tile} />
      <circle cx="10.1" cy="10.4" r="3.1" fill={face} />
      <circle cx="21.9" cy="10.4" r="3.1" fill={face} />
      <ellipse cx="16" cy="17.4" rx="8.6" ry="7.9" fill={face} />
      <ellipse cx="12.7" cy="16.9" rx="1.9" ry="2.6" transform="rotate(-28 12.7 16.9)" fill={tile} />
      <ellipse cx="19.3" cy="16.9" rx="1.9" ry="2.6" transform="rotate(28 19.3 16.9)" fill={tile} />
      <ellipse cx="16" cy="21.2" rx="1.35" ry="0.95" fill={tile} />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="group flex min-h-11 shrink-0 items-center gap-2.5 rounded-full pr-1" aria-label="AppointPanda home">
      <PandaMark inverted={inverted} className="size-9 shrink-0 sm:size-10" />
      <span className={cn('text-[20px] leading-none tracking-[-0.045em] sm:text-[22px]', inverted ? 'text-white' : 'text-ink')}>
        <span className="font-light">appoint</span><span className="font-semibold">panda</span>
      </span>
    </Link>
  );
}

const navPill =
  'inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors';
const navIdle = 'bg-white/60 text-navy-800 hover:bg-white hover:text-ink';
const navActive = 'bg-ink text-white hover:bg-navy-800';

export function Navbar() {
  const router = useRouter();
  const path = router?.asPath || '';
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRefs = useRef<Record<'treatments' | 'emirates', HTMLButtonElement | null>>({ treatments: null, emirates: null });

  // Escape closes an open mega menu and returns focus to its trigger
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const key = open;
        setOpen(null);
        triggerRefs.current[key]?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => path.startsWith(href);
  const treatmentsActive = open === 'treatments' || path.startsWith('/services/');
  const dubaiActive = open === 'emirates' || path.startsWith('/dubai/');

  return (
    <header
      className="sticky top-0 z-50 px-3 pt-3 lg:px-6"
      onMouseLeave={() => setOpen(null)}
      onBlur={(e) => {
        // Close the mega menu when keyboard focus leaves the header
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
      }}
    >
      <div
        className={cn(
          'mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-2 rounded-full border pl-2 pr-2 backdrop-blur-xl transition-[background-color,box-shadow] sm:pl-2.5',
          scrolled
            ? 'border-white/80 bg-white/80 shadow-[0_12px_40px_-18px_rgba(16,24,40,0.35)]'
            : 'border-white/50 bg-white/45'
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main">
          <button
            type="button"
            className={cn(navPill, treatmentsActive ? navActive : navIdle)}
            ref={(el) => { triggerRefs.current.treatments = el; }}
            aria-expanded={open === 'treatments'}
            aria-controls="mega-treatments"
            onMouseEnter={() => setOpen('treatments')}
            onClick={() => setOpen(open === 'treatments' ? null : 'treatments')}
          >
            Treatments <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open === 'treatments' && 'rotate-180')} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={cn(navPill, dubaiActive ? navActive : navIdle)}
            ref={(el) => { triggerRefs.current.emirates = el; }}
            aria-expanded={open === 'emirates'}
            aria-controls="mega-emirates"
            onMouseEnter={() => setOpen('emirates')}
            onClick={() => setOpen(open === 'emirates' ? null : 'emirates')}
          >
            Dubai <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open === 'emirates' && 'rotate-180')} aria-hidden="true" />
          </button>
          {simpleLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={() => setOpen(null)}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={cn(navPill, isActive(l.href) ? navActive : navIdle)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link href="/find-clinics/?near=me" className="icon-btn hidden !bg-white/70 hover:!bg-white xl:inline-grid" aria-label="Dentists near me" title="Dentists near me">
            <LocateFixed className="h-[18px] w-[18px]" aria-hidden="true" />
          </Link>
          <Link href="/list-your-practice/" className="hidden min-h-11 items-center rounded-full px-3 text-sm font-medium text-navy-700 hover:text-ink xl:inline-flex">
            For clinics
          </Link>
          <Link href="/auth/" className="hidden min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-white/70 sm:inline-flex">
            Log in
          </Link>
          <Link href="/find-clinics/" className="btn-ink whitespace-nowrap !px-4 text-sm">
            <Search className="hidden h-4 w-4 sm:block" aria-hidden="true" /> Find a dentist
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button type="button" className="icon-btn !bg-white/70 lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto border-l-0 bg-[#F4F6F9] p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="bg-page-wash p-5 pb-6">
                <Logo />
                <Link href="/find-clinics/?near=me" onClick={() => setMobileOpen(false)} className="btn-ink mt-5 w-full">
                  <LocateFixed className="h-4 w-4" aria-hidden="true" /> Find a dentist near me
                </Link>
              </div>
              <div className="space-y-6 p-5">
                <div>
                  <p className="module-label mb-2.5"><span className="dot" aria-hidden="true" />Treatments</p>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <Link key={s.slug} href={urls.service(s.slug)} onClick={() => setMobileOpen(false)} className="chip !bg-white">
                        {s.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="module-label mb-2.5"><span className="dot" aria-hidden="true" />Dubai areas</p>
                  <div className="flex flex-wrap gap-2">
                    {dubaiAreas.slice(0, 12).map((a) => (
                      <Link key={a.slug} href={urls.dubaiArea(a.slug)} onClick={() => setMobileOpen(false)} className="chip !bg-white">
                        {a.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="module-label mb-2.5"><span className="dot !bg-navy-300" aria-hidden="true" />Coming soon</p>
                  <div className="flex flex-wrap gap-2">
                    {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e) => (
                      <Link key={e.slug} href={urls.emirate(e.slug)} onClick={() => setMobileOpen(false)} className="chip">
                        {e.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col divide-y divide-navy-100 rounded-3xl border border-navy-100 bg-white">
                  {[...simpleLinks, { label: 'For clinics', href: '/list-your-practice/' }, { label: 'Clinic log in', href: '/auth/' }].map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="flex min-h-12 items-center justify-between px-4 text-[15px] font-medium text-ink">
                      {l.label} <ArrowRight className="h-4 w-4 text-navy-500" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop mega menus */}
      <div className="relative mx-auto hidden max-w-[1320px] lg:block">
        {open === 'treatments' && (
          <div id="mega-treatments" className="absolute inset-x-0 top-2 rounded-[28px] border border-white/80 bg-white/95 p-6 shadow-portal backdrop-blur-xl">
            <p className="module-label mb-3 px-3"><span className="dot" aria-hidden="true" />Treatment guides</p>
            <div className="grid grid-cols-4 gap-1">
              {services.map((s) => (
                <Link key={s.slug} href={urls.service(s.slug)} className="group rounded-2xl p-3 hover:bg-mist">
                  <span className="block text-sm font-semibold text-ink">{s.name}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-navy-500 line-clamp-2">{s.summary}</span>
                </Link>
              ))}
            </div>
            <Link href={urls.services} className="chip-active chip mt-4 !min-h-10">
              All treatments <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
        {open === 'emirates' && (
          <div id="mega-emirates" className="absolute inset-x-0 top-2 rounded-[28px] border border-white/80 bg-white/95 p-6 shadow-portal backdrop-blur-xl">
            <div className="grid grid-cols-4 gap-6">
              {DUBAI_AREA_GROUPS.map((group) => (
                <div key={group}>
                  <p className="module-label mb-2 px-2"><span className="dot" aria-hidden="true" />{group}</p>
                  <ul className="space-y-0.5">
                    {dubaiAreas.filter((a) => a.group === group).map((a) => (
                      <li key={a.slug}><Link href={urls.dubaiArea(a.slug)} className="block rounded-xl px-2 py-1.5 text-sm text-ink hover:bg-mist">{a.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="module-label mb-2 px-2"><span className="dot !bg-brand-500" aria-hidden="true" />Why are you visiting?</p>
                <ul className="space-y-0.5">
                  {visitReasons.slice(0, 7).map((r) => (
                    <li key={r.slug}><Link href={urls.dubaiReason(r.slug)} className="block rounded-xl px-2 py-1.5 text-sm text-ink hover:bg-mist">{r.label}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-navy-100 pt-4">
              <Link href={urls.emirate('dubai')} className="chip chip-active !min-h-10">All of Dubai <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href={urls.dubaiReasons} className="chip !min-h-10">All reasons</Link>
              <span className="ml-2 text-sm text-navy-500">Coming soon:</span>
              {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e) => (
                <Link key={e.slug} href={urls.emirate(e.slug)} className="text-sm text-navy-500 underline-offset-2 hover:text-ink hover:underline">{e.name}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
