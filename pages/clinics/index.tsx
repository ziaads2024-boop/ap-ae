import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { PageLayout } from '@/components/layout/PageLayout';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { PortalHero } from '@/components/policy/PolicyPage';
import { SEOHead } from '@/components/seo/SEOHead';
import { GuideCta, JsonLd } from '@/components/guide/GuideBlocks';
import { breadcrumbSchema } from '@/content/schema';
import { urls } from '@/content';
import { dubaiAreaBySlug } from '@/content/dubai';
import { createServerSupabaseAdmin } from '@/lib/supabaseServer';
import { isListable } from '@/lib/clinicQuality';

// Every listed Dubai dental clinic on one crawlable page, grouped by area, so no
// clinic profile depends on search filters to be found.

interface Group {
  name: string;
  slug: string;
  /** Area guide exists for this city slug */
  hasGuide: boolean;
  clinics: { name: string; slug: string }[];
}

interface Props {
  groups: Group[];
  total: number;
}

export default function ClinicDirectory({ groups, total }: Props) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Dubai', path: urls.emirate('dubai') }, { name: 'All clinics', path: '/clinics/' }];
  return (
    <PageLayout>
      <SEOHead
        title="Dubai Dental Clinic Directory: A–Z List"
        description={`Directory of ${total.toLocaleString()} dental clinics in Dubai, grouped by area. Open a clinic for its opening hours, location, Google rating and appointment requests.`}
        canonical="/clinics/"
      />
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PortalHero
        kicker="Directory"
        live
        title={<>Every listed dental clinic in Dubai, <span className="text-navy-700">A–Z</span></>}
        subtitle={`${total.toLocaleString()} dental clinics listed on AppointPanda, A to Z within each area. Listing is not a recommendation; each profile shows the source of its rating and how to check a licence.`}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Dubai', href: urls.emirate('dubai') }, { label: 'All clinics' }]}
        actions={
          <>
            <Link prefetch={false} href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Search and filter clinics</Link>
            <Link prefetch={false} href={urls.emirate('dubai')} className="btn-ghost">Dubai dentist guide</Link>
          </>
        }
        aside={total > 0 ? (
          <div className="glass-card grid grid-cols-2 gap-2.5 p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              <p className="module-label"><span className="dot" aria-hidden="true" />Clinics</p>
              <p className="kpi mt-4 text-[clamp(2.5rem,4vw,3.5rem)] text-ink">{total.toLocaleString()}</p>
              <p className="mt-2 text-[13px] text-navy-700">listed in Dubai</p>
            </div>
            <div className="feature-card !rounded-[22px] p-5">
              <p className="text-sm font-medium text-ink/80">Areas</p>
              <p className="kpi mt-4 text-[clamp(2.5rem,4vw,3.5rem)] text-ink">{groups.length}</p>
              <p className="mt-2 text-[13px] text-ink/80">A to Z below</p>
            </div>
          </div>
        ) : undefined}
      />
      <div className="mx-auto max-w-[1320px] px-5 pb-16 lg:px-9">
        <nav aria-label="Areas" className="glass-card p-4 md:p-5">
          <p className="module-label mb-3 px-1"><span className="dot" aria-hidden="true" />Jump to an area</p>
          <ul className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <li key={g.slug}>
                <a href={`#${g.slug}`} className="chip !bg-white hover:!bg-mist">
                  {g.name} <span className="rounded-full bg-mist px-2 py-0.5 text-xs text-navy-700">{g.clinics.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 gap-3 md:columns-2 xl:columns-3">
          {groups.map((g) => (
            <section key={g.slug} id={g.slug} aria-labelledby={`h-${g.slug}`} className="block-card-static mb-3 scroll-mt-24 break-inside-avoid p-5 md:p-6">
              <h2 id={`h-${g.slug}`} className="flex items-start justify-between gap-3 text-lg font-semibold tracking-[-0.01em] text-ink">
                {g.hasGuide ? (
                  <Link prefetch={false} href={urls.dubaiArea(g.slug)} className="inline-flex min-h-8 items-center gap-1.5 hover:underline"><MapPin className="h-4 w-4 shrink-0 text-navy-500" aria-hidden="true" />Dentists in {g.name}</Link>
                ) : (
                  <span className="inline-flex min-h-8 items-center gap-1.5"><MapPin className="h-4 w-4 shrink-0 text-navy-500" aria-hidden="true" />Dental clinics in {g.name}</span>
                )}
                <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-white">{g.clinics.length}</span>
              </h2>
              <ul className="mt-3 divide-y divide-navy-100/80 text-[15px]">
                {g.clinics.map((c) => (
                  <li key={c.slug}>
                    <Link prefetch={false} href={`/clinic/${c.slug}/`} className="group flex min-h-11 items-center justify-between gap-3 py-1.5 text-navy-800 hover:text-ink">
                      <span className="group-hover:underline group-hover:underline-offset-2">{c.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-300 group-hover:text-ink" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <GuideCta title="Not sure which clinic?" text="Filter by treatment, insurance and area, compare Google ratings, then send an appointment request." href="/find-clinics/" cta="Find a dentist" />
    </PageLayout>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  const supabase = createServerSupabaseAdmin();
  if (!supabase) return { props: { groups: [], total: 0 }, revalidate: 3600 };
  const { data: state } = await supabase.from('states').select('id').eq('slug', 'dubai').maybeSingle();
  if (!state) return { props: { groups: [], total: 0 }, revalidate: 3600 };
  const { data: cities } = await supabase.from('cities').select('id, name, slug').eq('state_id', state.id);
  const cityById = new Map((cities || []).map((c) => [c.id, c]));
  const rows: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data } = await supabase
      .from('clinics')
      .select('name, slug, city_id, is_likely_dental')
      .eq('is_active', true)
      .in('city_id', Array.from(cityById.keys()))
      .order('name')
      .range(from, from + 999);
    rows.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  const byCity = new Map<string, Group>();
  for (const c of rows) {
    if (!c.slug || !isListable(c)) continue;
    const city = cityById.get(c.city_id);
    if (!city) continue;
    const area = dubaiAreaBySlug(city.slug);
    const key = area?.slug || city.slug;
    // Festival City holds clinics filed there by mistake (see dubai.ts), so say so
    const name = area?.mixedAssignments ? `Other Dubai clinics (filed under ${area.name})` : area?.name || city.name;
    if (!byCity.has(key)) byCity.set(key, { name, slug: key, hasGuide: !!area && !area.mixedAssignments, clinics: [] });
    byCity.get(key)!.clinics.push({ name: c.name, slug: c.slug });
  }
  const groups = Array.from(byCity.values()).sort((a, b) => a.name.localeCompare(b.name));
  return { props: { groups, total: groups.reduce((n, g) => n + g.clinics.length, 0) }, revalidate: 86400 };
};
