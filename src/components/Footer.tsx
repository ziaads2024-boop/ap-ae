import Link from 'next/link';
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

export function Footer() {
  return (
    <footer className="px-3 pb-3 lg:px-6 lg:pb-6">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-ink text-navy-300">
        <div className="px-6 pb-6 pt-14 lg:px-14">
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
            <div className="max-w-md">
              <Logo inverted />
              <p className="mt-4 text-sm leading-relaxed text-navy-300">
                Independent guides to dental treatment in the UAE, and a directory of licensed dental clinics. Live in Dubai; other emirates coming soon.
                Information on this site is general and does not replace advice from your dentist.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/find-clinics/?near=me" className="btn-ink">
                Find a dentist near you <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/list-your-practice/" className="btn-ghost">List your clinic</Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Treatments</h2>
              <ul className="space-y-1 text-sm">
                {services.map((s) => (
                  <li key={s.slug}><Link href={urls.service(s.slug)} className="inline-block py-1 hover:text-white hover:underline">{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Dentists in Dubai</h2>
              <ul className="space-y-1 text-sm">
                <li><Link href={urls.emirate('dubai')} className="inline-block py-1 hover:text-white hover:underline">All of Dubai</Link></li>
                {FOOTER_AREAS.map((a) => {
                  const area = dubaiAreaBySlug(a);
                  return area ? <li key={a}><Link href={urls.dubaiArea(a)} className="inline-block py-1 hover:text-white hover:underline">{area.name}</Link></li> : null;
                })}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-navy-300">
                Coming soon:{' '}
                {emirates.filter((e) => !isLiveEmirate(e.slug)).map((e, i) => (
                  <span key={e.slug}>{i > 0 && ', '}<Link href={urls.emirate(e.slug)} className="inline-block py-1 hover:text-white hover:underline">{e.name}</Link></span>
                ))}
              </p>
            </div>
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Dubai treatment guides</h2>
              <ul className="space-y-1 text-sm">
                {DUBAI_GUIDES.filter((s) => LOCAL_GUIDE_SERVICES.includes(s)).map((s) => (
                  <li key={s}><Link href={urls.serviceEmirate('dubai', s)} className="inline-block py-1 hover:text-white hover:underline">{serviceBySlug(s)?.shortName} in Dubai</Link></li>
                ))}
                <li><Link href={urls.dubaiReasons} className="inline-block py-1 hover:text-white hover:underline">Find care by reason</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">AppointPanda</h2>
              <ul className="space-y-1 text-sm">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.href}><Link href={l.href} className="inline-block py-1 hover:text-white hover:underline">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized wordmark, as a closing visual */}
        <div aria-hidden="true" className="select-none px-4 leading-none">
          <p className="display -mb-[0.12em] whitespace-nowrap text-center text-[15vw] tracking-[-0.05em] text-white/[0.05] lg:text-[12rem]">
            AppointPanda
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/[0.08] px-6 py-5 text-xs text-navy-300 md:flex-row md:justify-between lg:px-14">
          <p>© {new Date().getFullYear()} AppointPanda. All rights reserved.</p>
          <p>In a medical emergency in the UAE call 998 for an ambulance.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
