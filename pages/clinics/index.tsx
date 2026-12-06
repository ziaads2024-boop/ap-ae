import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { SEOHead } from '@/components/seo/SEOHead';
import { JsonLd } from '@/components/guide/GuideBlocks';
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
        title="All Dental Clinics in Dubai: A–Z by Area"
        description={`Directory of ${total.toLocaleString()} dental clinics in Dubai, grouped by area. Open a clinic for its opening hours, location, Google rating and appointment requests.`}
        canonical="/clinics/"
      />
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero
        kicker="Directory"
        title="Dental clinics in Dubai, by area"
        subtitle={`${total.toLocaleString()} dental clinics listed on AppointPanda, A to Z within each area. Listing is not a recommendation; each profile shows the source of its rating and how to check a licence.`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dubai', href: urls.emirate('dubai') }, { label: 'All clinics' }]}
      />
      <div className="mx-auto max-w-6xl px-5 py-10">
        <nav aria-label="Areas" className="mb-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="chip rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm text-ink">
              {g.name} <span className="text-zinc-500">({g.clinics.length})</span>
            </a>
          ))}
        </nav>
        <div className="space-y-10">
          {groups.map((g) => (
            <section key={g.slug} id={g.slug} aria-labelledby={`h-${g.slug}`} className="scroll-mt-24">
              <h2 id={`h-${g.slug}`} className="text-xl font-semibold text-ink">
                {g.hasGuide ? (
                  <Link prefetch={false} href={urls.dubaiArea(g.slug)} className="hover:underline">Dentists in {g.name}</Link>
                ) : (
                  <>Dental clinics in {g.name}</>
                )}
                <span className="ml-2 text-sm font-normal text-zinc-500">{g.clinics.length}</span>
              </h2>
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {g.clinics.map((c) => (
                  <li key={c.slug}>
                    <Link prefetch={false} href={`/clinic/${c.slug}/`} className="text-zinc-700 hover:text-ink hover:underline">{c.name}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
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
