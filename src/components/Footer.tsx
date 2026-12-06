import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  navServices as services, navEmirates as emirates, navUrls as urls, NAV_LOCAL_GUIDE_SERVICES as LOCAL_GUIDE_SERVICES,
  navServiceBySlug as serviceBySlug, isLiveEmirate, navAreaBySlug as dubaiAreaBySlug,
} from '@/lib/navLinks';
import { Logo } from '@/components/Navbar';

const DUBAI_GUIDES = ['dental-implants', 'invisalign', 'veneers', 'teeth-whitening', 'emergency-dentist', 'pediatric-dentistry', 'braces', 'root-canal'];
const FOOTER_AREAS = ['dubai-marina', 'jumeirah-beach-residence', 'downtown-dubai', 'business-bay', 'jumeirah', 'al-barsha', 'deira', 'mirdif'];

const COMPANY_LINKS = [
  { label: 'About AppointPanda', href: '/about/' },
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Dental insurance', href: '/insurance/' },
  { label: 'Cost calculator', href: '/tools/dental-cost-calculator/' },
  { label: 'Articles', href: '/blog/' },
  { label: 'List your clinic', href: '/list-your-practice/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Editorial policy', href: '/editorial-policy/' },
  { label: 'Medical review policy', href: '/medical-review-policy/' },
  { label: 'How we verify clinics', href: '/verification-policy/' },
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Image credits', href: '/image-credits/' },
  { label: 'Sitemap', href: '/sitemap/' },
];

const linkClass = 'inline-flex min-h-8 items-center py-1 text-navy-700 hover:text-ink hover:underline underline-offset-2';

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
      <span className="dot" aria-hidden="true" />
      {children}
    </h2>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 px-3 pb-3 lg:px-6 lg:pb-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] border border-white/80 bg-[linear-gradient(180deg,#FFFFFF_0%,#F4F6F9_100%)] shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
        <div className="px-6 pb-4 pt-12 lg:px-14">
          <div className="flex flex-col justify-between gap-8 border-b border-navy-100 pb-10 md:flex-row md:items-end">
            <div className="max-w-md">
              <Logo />
              <p className="mt-4 text-[15px] leading-relaxed text-navy-700">
                Independent guides to dental treatment in the UAE, and a directory of licensed dental clinics. Live in Dubai; other emirates coming soon.
                Information on this site is general and does not replace advice from your dentist.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/find-clinics/?near=me" className="btn-ink">
                Find a dentist near you <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-4">
            <div>
              <ColumnTitle>Treatments</ColumnTitle>
              <ul className="space-y-0.5 text-sm">
                {services.map((s) => (
                  <li key={s.slug}><Link href={urls.service(s.slug)} className={linkClass}>{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <ColumnTitle>Dentists in Dubai</ColumnTitle>
              <ul className="space-y-0.5 text-sm">
                <li><Link href={urls.emirate('dubai')} className={linkClass}>All of Dubai</Link></li>
                {FOOTER_AREAS.map((a) => {
                  const area = dubaiAreaBySlug(a);
                  return area ? <li key={a}><Link href={urls.dubaiArea(a)} className={linkClass}>{area.name}</Link></li> : null;
                })}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-navy-500">
                Coming soon:{' '}
                {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e, i) => (
                  <span key={e.slug}>{i > 0 && ', '}<Link href={urls.emirate(e.slug)} className="inline-block py-1 text-navy-700 hover:text-ink hover:underline">{e.name}</Link></span>
                ))}
              </p>
            </div>
            <div>
              <ColumnTitle>Dubai treatment guides</ColumnTitle>
              <ul className="space-y-0.5 text-sm">
                {DUBAI_GUIDES.filter((s) => LOCAL_GUIDE_SERVICES.includes(s)).map((s) => (
                  <li key={s}><Link href={urls.serviceEmirate('dubai', s)} className={linkClass}>{serviceBySlug(s)?.shortName} in Dubai</Link></li>
                ))}
                <li><Link href={urls.dubaiReasons} className={linkClass}>Find care by reason</Link></li>
              </ul>
            </div>
            <div>
              <ColumnTitle>AppointPanda</ColumnTitle>
              <ul className="space-y-0.5 text-sm">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized light wordmark, as a closing visual */}
        <div aria-hidden="true" className="select-none overflow-hidden px-4 leading-none">
          <p className="-mb-[0.2em] whitespace-nowrap text-center text-[17vw] font-extralight tracking-[-0.06em] text-[#D9DEE6] lg:text-[13.5rem]">
            appointpanda
          </p>
        </div>

        <div className="relative flex flex-col gap-2 border-t border-navy-100 bg-white/70 px-6 py-5 text-sm text-navy-500 md:flex-row md:justify-between lg:px-14">
          <p>© {new Date().getFullYear()} AppointPanda. All rights reserved.</p>
          <p>In a medical emergency in the UAE call 998 for an ambulance.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
