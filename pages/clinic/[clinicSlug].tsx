import { GetStaticProps, GetStaticPaths } from 'next';
import { createServerSupabaseAdmin } from '@/lib/supabaseServer';
import { ClinicProfile, type ClinicProfileProps } from '@/components/profile/ClinicProfile';
import { liveImage } from '@/lib/liveImage';
import { isJunkSlug, isListable, isNonDental } from '@/lib/clinicQuality';
import { serviceBySlug } from '@/content';

// Public clinic profile. Only public listing fields are selected: the clinics
// table also holds scraped claim emails, owner ids and raw GMB data, which must
// not end up in the page JSON.

const CLINIC_COLUMNS = [
  'id', 'name', 'slug', 'description', 'address', 'phone', 'whatsapp', 'website', 'google_maps_url',
  'cover_image_url', 'logo_url', 'latitude', 'longitude', 'rating', 'review_count', 'average_rating', 'total_reviews',
  'verification_status', 'claim_status', 'updated_at', 'google_place_id',
  // Facts from the clinic's own website (scripts/crawl-clinic-websites.js)
  'services_on_website', 'languages', 'social_links', 'booking_url', 'website_logo_url', 'website_image_urls', 'media_permission',
].join(', ');

const SOCIAL_HOSTS: Record<string, RegExp> = {
  facebook: /^https:\/\/(www\.|m\.)?facebook\.com\//, instagram: /^https:\/\/(www\.)?instagram\.com\//, linkedin: /^https:\/\/([a-z]+\.)?linkedin\.com\//,
  tiktok: /^https:\/\/(www\.)?tiktok\.com\//, youtube: /^https:\/\/(www\.)?youtube\.com\//, x: /^https:\/\/(www\.)?(twitter|x)\.com\//,
};
/** Only well-formed links to the known networks, so a bad crawl value never reaches the page. */
function cleanSocial(raw: any): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw && typeof raw === 'object') for (const [k, re] of Object.entries(SOCIAL_HOSTS)) if (typeof raw[k] === 'string' && re.test(raw[k])) out[k] = raw[k];
  return out;
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const supabase = createServerSupabaseAdmin();
    if (!supabase) return { paths: [], fallback: 'blocking' };
    // The most-reviewed clinics are built ahead; the rest render on first visit and are cached.
    const { data: clinics } = await supabase.from('clinics').select('slug').eq('is_active', true).order('review_count', { ascending: false, nullsFirst: false }).limit(300);
    return { paths: (clinics || []).map((c) => ({ params: { clinicSlug: c.slug } })), fallback: 'blocking' };
  } catch (error) {
    console.error('Error generating clinic paths:', error);
    return { paths: [], fallback: 'blocking' };
  }
};

export const getStaticProps: GetStaticProps<ClinicProfileProps> = async (ctx) => {
  const supabase = createServerSupabaseAdmin();
  const clinicSlug = ctx.params?.clinicSlug as string;
  if (!clinicSlug || !supabase || isJunkSlug(clinicSlug) || clinicSlug.length > 200) return { notFound: true, revalidate: 86400 };

  const { data: clinic, error } = await supabase
    .from('clinics')
    .select(`${CLINIC_COLUMNS}, city:cities(id, name, slug, state:states(name, slug)), area:areas(name, slug)`)
    .eq('slug', clinicSlug)
    .eq('is_active', true)
    .maybeSingle();

  if (error || !clinic) return { notFound: true, revalidate: 86400 };
  const c = clinic as any;
  // Pharmacies, dental labs and home-nursing listings were imported with the clinics; they are not dental practices
  if (isNonDental(c.name)) return { notFound: true, revalidate: 86400 };

  const seoSlug = `clinic/${clinicSlug}`;
  const [treatments, dentists, images, hours, insurances, seo, nearby] = await Promise.all([
    supabase.from('clinic_treatments').select('price_from, price_to, treatment:treatments(name, slug)').eq('clinic_id', c.id),
    supabase.from('dentists').select('name, slug, title, professional_type, specializations, languages, photo_url, image_url, years_experience, experience_years').eq('clinic_id', c.id).eq('is_active', true).order('is_primary', { ascending: false }).limit(12),
    supabase.from('clinic_images').select('image_url, alt_text, caption').eq('clinic_id', c.id).order('display_order').limit(8),
    supabase.from('clinic_hours').select('day_of_week, open_time, close_time, is_closed').eq('clinic_id', c.id).order('day_of_week'),
    supabase.from('clinic_insurances').select('insurance:insurances(name, slug)').eq('clinic_id', c.id),
    supabase.from('seo_pages').select('faqs').in('slug', [seoSlug, seoSlug.replace(/^/, '/')]).limit(1).maybeSingle(),
    c.city?.id
      ? supabase.from('clinics').select('name, slug, rating, review_count, cover_image_url').eq('city_id', c.city.id).eq('is_active', true).neq('id', c.id).order('review_count', { ascending: false, nullsFirst: false }).limit(12)
      : Promise.resolve({ data: [] as any[] }),
  ]);

  const faqs = Array.isArray((seo.data as any)?.faqs)
    ? (seo.data as any).faqs.map((f: any) => ({ q: f.q || f.question, a: f.a || f.answer })).filter((f: any) => f.q && f.a)
    : [];

  const mediaAllowed = c.media_permission === 'granted';
  const confirmed = (treatments.data || [])
    .filter((t: any) => t.treatment)
    .map((t: any) => ({ name: t.treatment.name, slug: t.treatment.slug, priceFrom: t.price_from ?? null, priceTo: t.price_to ?? null }));
  // Treatments the clinic names on its own website, when it has not confirmed any here
  const fromWebsite = (Array.isArray(c.services_on_website) ? c.services_on_website : [])
    .map((slug: string) => serviceBySlug(slug))
    .filter(Boolean)
    .map((sv: any) => ({ name: sv.name, slug: sv.slug, priceFrom: null, priceTo: null }));

  return {
    props: {
      clinic: {
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description || null,
        address: c.address || null,
        phone: c.phone || null,
        whatsapp: c.whatsapp || null,
        website: c.website || null,
        googleMapsUrl: c.google_maps_url || null,
        coverImageUrl: liveImage(c.cover_image_url),
        logoUrl: liveImage(c.logo_url) || (mediaAllowed ? liveImage(c.website_logo_url) : null),
        latitude: c.latitude ?? null,
        longitude: c.longitude ?? null,
        rating: Number(c.rating || c.average_rating) || null,
        reviewCount: Number(c.review_count || c.total_reviews) || null,
        verified: c.verification_status === 'verified',
        claimed: c.claim_status === 'claimed',
        updatedAt: c.updated_at || null,
        googlePlaceId: c.google_place_id || null,
        city: c.city ? { name: c.city.name, slug: c.city.slug } : null,
        emirate: c.city?.state ? { name: c.city.state.name, slug: c.city.state.slug } : null,
        area: c.area ? { name: c.area.name } : null,
        languages: Array.isArray(c.languages) ? c.languages.slice(0, 10) : [],
        social: cleanSocial(c.social_links),
        bookingUrl: typeof c.booking_url === 'string' && /^https:\/\//.test(c.booking_url) ? c.booking_url : null,
      },
      treatments: confirmed.length ? confirmed : fromWebsite,
      treatmentSource: confirmed.length ? 'clinic' : fromWebsite.length ? 'website' : null,
      dentists: (dentists.data || []).map((d: any) => ({
        name: d.name,
        slug: d.slug,
        title: d.title || d.professional_type || null,
        specializations: Array.isArray(d.specializations) ? d.specializations : [],
        languages: Array.isArray(d.languages) ? d.languages : [],
        photoUrl: liveImage(d.photo_url) || liveImage(d.image_url),
        yearsExperience: d.years_experience || d.experience_years || null,
      })),
      images: [
        ...(images.data || []).map((i: any) => ({ url: liveImage(i.image_url), alt: i.alt_text || i.caption || null })),
        // Photos on the clinic's own site appear only once the clinic has allowed it
        ...(mediaAllowed ? (c.website_image_urls || []).slice(0, 8).map((u: string) => ({ url: liveImage(u), alt: null })) : []),
      ].filter((i: any) => i.url),
      hours: (hours.data || []).map((h: any) => ({ day: h.day_of_week, open: h.open_time, close: h.close_time, closed: !!h.is_closed })),
      insurances: (insurances.data || []).map((i: any) => i.insurance).filter(Boolean).map((i: any) => ({ name: i.name, slug: i.slug || null })),
      faqs,
      nearby: (nearby.data || []).filter((n: any) => isListable(n)).slice(0, 6).map((n: any) => ({ name: n.name, slug: n.slug, rating: Number(n.rating) || null, reviewCount: Number(n.review_count) || null, imageUrl: liveImage(n.cover_image_url) })),
    },
    revalidate: 86400,
  };
};

export default ClinicProfile;
