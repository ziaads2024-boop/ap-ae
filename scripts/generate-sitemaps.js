const fs = require('fs/promises');
const path = require('path');
const { loadEnvConfig } = require('@next/env');
const { createClient } = require('@supabase/supabase-js');

const BASE_URL = 'https://www.appointpanda.ae';
const PUBLIC_DIR = path.join(process.cwd(), 'public');
// Hand-written guide content (src/content) is TypeScript; jiti loads it so the
// sitemap always lists every guide, even when the database is unreachable.
function loadContent() {
  const jiti = require('jiti')(__filename);
  const content = jiti(path.join(process.cwd(), 'src/content/index.ts'));
  const images = jiti(path.join(process.cwd(), 'src/content/images.ts'));
  const dubai = jiti(path.join(process.cwd(), 'src/content/dubai.ts'));
  return { ...content, images, dubai };
}

function imageEntry(img) {
  return { loc: `${BASE_URL}${img.src}`, title: img.caption };
}

function buildGuideUrls(content) {
  const lastmod = content.CONTENT_REVIEWED;
  const urls = [
    { loc: normalizeUrl(content.urls.services), lastmod, priority: 0.9, changefreq: 'monthly' },
  ];
  const { imageForService, imageForEmirate } = content.images;
  for (const service of content.services) {
    urls.push({ loc: normalizeUrl(content.urls.service(service.slug)), lastmod, priority: 0.9, changefreq: 'monthly', images: [imageEntry(imageForService(service.slug))] });
  }
  for (const emirate of content.emirates.filter((emirate) => content.isLiveEmirate(emirate.slug))) {
    urls.push({ loc: normalizeUrl(content.urls.emirate(emirate.slug)), lastmod, priority: 0.9, changefreq: 'monthly', images: [imageEntry(imageForEmirate(emirate.slug))] });
    for (const service of content.services) {
      if (content.hasLocalGuide(service.slug, emirate.slug)) {
        urls.push({
          loc: normalizeUrl(content.urls.serviceEmirate(emirate.slug, service.slug)), lastmod, priority: 0.8, changefreq: 'monthly',
          images: [imageEntry(imageForEmirate(emirate.slug)), imageEntry(imageForService(service.slug))],
        });
      }
    }
  }
  // Dubai area hubs and visit-reason pages
  for (const area of content.dubai.dubaiAreas) {
    urls.push({ loc: normalizeUrl(content.urls.dubaiArea(area.slug)), lastmod, priority: 0.85, changefreq: 'weekly' });
  }
  urls.push({ loc: normalizeUrl(content.urls.dubaiReasons), lastmod, priority: 0.7, changefreq: 'monthly' });
  for (const reason of content.dubai.visitReasons) {
    urls.push({ loc: normalizeUrl(content.urls.dubaiReason(reason.slug)), lastmod, priority: 0.7, changefreq: 'monthly' });
  }
  return urls;
}

// llms.txt (https://llmstxt.org) and llms-full.txt are generated from the same
// content as the pages, so AI assistants see exactly what visitors see.
function buildLlmsTxt(content) {
  const abs = (p) => `${BASE_URL}${p}`;
  const lines = [
    '# AppointPanda',
    '',
    '> Find a dentist in Dubai: a directory of Dubai dental clinics with online appointment requests, plus independent dental treatment guides. Guide prices are indicative AED ranges, not quotes. Clinic ratings come from Google and are shown as reported.',
    '',
    `Content last reviewed: ${content.CONTENT_REVIEWED}. Editorial policy: ${abs('/editorial-policy/')}`,
    '',
    '## Dubai (primary market)',
    `- [Dentists in Dubai](${abs(content.urls.emirate('dubai'))}): licensing (DHA, or the Dubai Healthcare City Authority inside Healthcare City), insurance and areas.`,
    `- [Find a dentist in Dubai](${abs('/find-clinics/')}): search by area, reason for visit, treatment or insurance; patients request an appointment and the clinic confirms the time.`,
    ...content.dubai.dubaiAreas.map((a) => `- [Dentists in ${a.name}](${abs(content.urls.dubaiArea(a.slug))}): ${a.summary}`),
    '',
    '## Reasons for a dental visit (Dubai)',
    ...content.dubai.visitReasons.map((r) => `- [${r.label}](${abs(content.urls.dubaiReason(r.slug))}): ${r.advice}`),
    '',
    '## Treatment guides',
    ...content.services.map((s) => `- [${s.name}](${abs(content.urls.service(s.slug))}): ${s.summary}`),
    '',
    '## Dentists by emirate',
    ...content.emirates.filter((e) => content.isLiveEmirate(e.slug)).map((e) => `- [Dentists in ${e.name}](${abs(content.urls.emirate(e.slug))}): ${e.summary} Licensing: ${e.regulator.name} (${e.regulator.short}).`),
    `- Coming soon (not live yet; information only, no appointment requests): ${content.emirates.filter((e) => !content.isLiveEmirate(e.slug)).map((e) => e.name).join(', ')}.`,
    '',
    '## Local treatment guides',
  ];
  for (const e of content.emirates.filter((x) => content.isLiveEmirate(x.slug))) {
    for (const s of content.services) {
      if (content.hasLocalGuide(s.slug, e.slug)) {
        lines.push(`- [${s.name} in ${e.name}](${abs(content.urls.serviceEmirate(e.slug, s.slug))})`);
      }
    }
  }
  lines.push(
    '',
    '## Tools',
    `- [Find a dentist](${abs('/find-clinics/')}): search clinics by emirate, treatment or location (add ?near=me to sort by distance).`,
    `- [Dental cost calculator](${abs('/tools/dental-cost-calculator/')}): typical AED ranges for common treatments, multiplied by number of teeth where relevant.`,
    `- [Dental insurance guide](${abs('/insurance/')}): how dental cover usually works on UAE health insurance (annual limits, direct billing, pre-approval, cosmetic exclusions).`,
    `- [FAQ](${abs('/faq/')}): licensing, costs, insurance, emergencies and how appointment requests work.`,
    '',
    '## Optional',
    `- [Full guide text](${abs('/llms-full.txt')})`,
    `- [About AppointPanda](${abs('/about/')})`,
    `- [How listings are checked](${abs('/verification-policy/')}): listed, claimed and verified labels; verification does not affect ranking.`,
    `- [Editorial policy](${abs('/editorial-policy/')}): guides are written by the AppointPanda editorial team and are not yet clinically reviewed by a named dentist.`,
    ''
  );
  return lines.join('\n');
}

function buildLlmsFullTxt(content) {
  const out = [
    '# AppointPanda: full guide text',
    '',
    `Source: ${BASE_URL}. Last reviewed ${content.CONTENT_REVIEWED}. General information only; not a diagnosis or a quote. In a UAE emergency call 998.`,
    '',
  ];
  for (const s of content.services) {
    out.push(`## ${s.name}`, `URL: ${BASE_URL}${content.urls.service(s.slug)}`, '', s.summary, '', ...s.intro.flatMap((p) => [p, '']));
    out.push(`Indicative UAE cost: ${content.formatAed(s.price.from)} to ${content.formatAed(s.price.to)} ${s.price.unit}. ${s.price.note}`);
    out.push(`Treatment time: ${s.duration}`, `Recovery: ${s.recovery}`, '');
    out.push('Steps:', ...s.steps.map((st, i) => `${i + 1}. ${st.title}: ${st.detail}`), '');
    out.push('Risks:', ...s.risks.map((r) => `- ${r}`), '');
    out.push('FAQ:', ...s.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`]), '');
  }
  for (const e of content.emirates.filter((x) => content.isLiveEmirate(x.slug))) {
    out.push(`## Dentists in ${e.name}`, `URL: ${BASE_URL}${content.urls.emirate(e.slug)}`, '', e.summary, '', ...e.intro.flatMap((p) => [p, '']));
    out.push(`Licensing: ${e.regulator.name} (${e.regulator.short}). ${e.regulator.note}`, '');
    out.push('Insurance:', ...e.insurance.map((i) => `- ${i}`), '');
    out.push('FAQ:', ...e.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`]), '');
  }
  for (const local of content.serviceEmirates.filter((x) => content.isLiveEmirate(x.emirate))) {
    const s = content.serviceBySlug(local.service);
    const e = content.emirateBySlug(local.emirate);
    if (!s || !e) continue;
    out.push(`## ${s.name} in ${e.name}`, `URL: ${BASE_URL}${content.urls.serviceEmirate(e.slug, s.slug)}`, '', ...local.localNote.flatMap((p) => [p, '']));
    out.push(`Insurance: ${content.insuranceNote(s, e)}`, '');
    out.push('FAQ:', ...local.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`]), '');
  }
  return out.join('\n');
}

function hasPlaceholderValue(value) {
  return typeof value === 'string' && (
    value.includes('your-project-ref')
    || value.includes('your-public-anon-key')
    || value.includes('your-service-role-key')
  );
}

function escapeXml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeUrl(routePath) {
  let cleanPath = new URL(routePath, BASE_URL).pathname.replace(/\/+/g, '/');

  if (cleanPath !== '/' && !cleanPath.endsWith('/')) {
    cleanPath = `${cleanPath}/`;
  }

  return `${BASE_URL}${cleanPath}`;
}

function generateSitemapXml(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}${(url.images || []).map((img) => `
    <image:image><image:loc>${escapeXml(img.loc)}</image:loc></image:image>`).join('')}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
}

function generateSitemapIndexXml(sitemaps) {
  const sitemapEntries = Object.entries(sitemaps)
    .filter(([, xml]) => xml.includes('<url>'))
    .map(([name]) => name);

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map((name) => `  <sitemap>
    <loc>${BASE_URL}/${name}</loc>
  </sitemap>`).join('\n')}
</sitemapindex>`;
}

async function fetchAll(supabase, table, select, filters = {}) {
  const rows = [];
  let offset = 0;
  const limit = 1000;

  while (true) {
    let query = supabase.from(table).select(select).order('id').range(offset, offset + limit - 1);

    for (const [key, value] of Object.entries(filters)) {
      query = query.eq(key, value);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Failed to fetch ${table}: ${error.message}`);
    }

    if (!data || data.length === 0) {
      break;
    }

    rows.push(...data);

    if (data.length < limit) {
      break;
    }

    offset += limit;
  }

  return rows;
}

function buildStaticUrls() {
  return [
    { loc: normalizeUrl('/'), priority: 1.0, changefreq: 'daily' },
    { loc: normalizeUrl('/insurance'), priority: 0.8, changefreq: 'weekly' },
    { loc: normalizeUrl('/blog'), priority: 0.8, changefreq: 'daily' },
    { loc: normalizeUrl('/find-clinics'), priority: 0.8, changefreq: 'weekly' },
    { loc: normalizeUrl('/tools/dental-cost-calculator'), priority: 0.6, changefreq: 'monthly' },
    { loc: normalizeUrl('/for-clinics'), priority: 0.7, changefreq: 'weekly' },
    { loc: normalizeUrl('/about'), priority: 0.5, changefreq: 'monthly' },
    { loc: normalizeUrl('/contact'), priority: 0.5, changefreq: 'monthly' },
    { loc: normalizeUrl('/faq'), priority: 0.6, changefreq: 'monthly' },
    { loc: normalizeUrl('/how-it-works'), priority: 0.6, changefreq: 'monthly' },
    { loc: normalizeUrl('/pricing'), priority: 0.6, changefreq: 'monthly' },
    { loc: normalizeUrl('/sitemap'), priority: 0.4, changefreq: 'weekly' },
    { loc: normalizeUrl('/image-credits'), priority: 0.2, changefreq: 'yearly' },
    { loc: normalizeUrl('/terms'), priority: 0.3, changefreq: 'yearly' },
    { loc: normalizeUrl('/privacy'), priority: 0.3, changefreq: 'yearly' },
    { loc: normalizeUrl('/verification-policy'), priority: 0.3, changefreq: 'yearly' },
    { loc: normalizeUrl('/medical-review-policy'), priority: 0.3, changefreq: 'yearly' },
    { loc: normalizeUrl('/editorial-policy'), priority: 0.3, changefreq: 'yearly' },
  ];
}

async function buildStateUrls(supabase) {
  const states = await fetchAll(supabase, 'states', 'slug, updated_at', { is_active: true });
  return states
    .filter((state) => state.slug)
    .map((state) => ({
      loc: normalizeUrl(`/${state.slug}`),
      lastmod: state.updated_at?.split('T')[0],
      priority: 0.9,
      changefreq: 'weekly',
    }));
}

async function buildCityUrls(supabase, content) {
  const [states, cities] = await Promise.all([
    fetchAll(supabase, 'states', 'id, slug', { is_active: true }),
    fetchAll(supabase, 'cities', 'id, slug, state_id, updated_at', { is_active: true }),
  ]);
  const stateSlugMap = new Map(states.map((state) => [state.id, state.slug]));

  return cities
    .filter((city) => city.slug && stateSlugMap.get(city.state_id))
    .filter((city) => !(stateSlugMap.get(city.state_id) === 'dubai' && content.dubai.dubaiAreas.some((a) => (a.aliases || []).includes(city.slug))))
    .filter((city) => !content.serviceBySlug(content.canonicalTreatment(city.slug)))
    .map((city) => ({
      loc: normalizeUrl(`/${stateSlugMap.get(city.state_id)}/${city.slug}`),
      lastmod: city.updated_at?.split('T')[0],
      priority: 0.85,
      changefreq: 'weekly',
    }));
}

// Treatment guides are in sitemap-guides.xml. Treatments that only have a
// database page are noindex (src/pages/ServicePage.tsx), so none are listed here
// until they get a hand-written guide.
async function buildServiceUrls(supabase, content) {
  const treatments = await fetchAll(supabase, 'treatments', 'slug, updated_at', { is_active: true });
  return treatments
    .filter((treatment) => treatment.slug && !content.isRenamedTreatment(treatment.slug) && content.serviceBySlug(treatment.slug))
    .map((treatment) => ({
      loc: normalizeUrl(`/services/${treatment.slug}`),
      lastmod: treatment.updated_at?.split('T')[0],
      priority: 0.8,
      changefreq: 'weekly',
    }));
}

async function buildServiceLocationUrls(supabase, content) {
  const [states, cities, treatments, clinicCombinations] = await Promise.all([
    fetchAll(supabase, 'states', 'id, slug', { is_active: true }),
    fetchAll(supabase, 'cities', 'id, slug, state_id', { is_active: true }),
    fetchAll(supabase, 'treatments', 'id, slug', { is_active: true }),
    fetchAll(
      supabase,
      'clinic_treatments',
      'clinic_id, clinic:clinics!inner(city_id), treatment_id',
      { 'clinic.is_active': true }
    ),
  ]);
  const stateSlugs = new Map(states.map((state) => [state.id, state.slug]));
  const cityPaths = new Map(cities.filter((city) => city.slug && stateSlugs.has(city.state_id)).map((city) => {
    const state = stateSlugs.get(city.state_id);
    const area = state === 'dubai' ? content.dubai.dubaiAreaBySlug(city.slug) : null;
    return [city.id, { state, city: area?.slug || city.slug, curated: Boolean(area) }];
  }));
  const treatmentSlugs = new Map(treatments.map((treatment) => [treatment.id, treatment.slug]));
  const clinicsByLocation = new Map();

  // Use the canonical area and treatment names and count each clinic once, just
  // as the Dubai area-treatment page does when it merges aliases.
  for (const combo of clinicCombinations) {
    const location = cityPaths.get(combo.clinic?.city_id);
    const treatment = treatmentSlugs.get(combo.treatment_id);
    if (!location || !treatment || !combo.clinic_id) continue;

    const guide = content.guideSlugForDb(treatment);
    const service = location.curated && content.serviceBySlug(guide) ? guide : treatment;
    const loc = normalizeUrl(`/${location.state}/${location.city}/${service}`);
    if (!clinicsByLocation.has(loc)) clinicsByLocation.set(loc, new Set());
    clinicsByLocation.get(loc).add(combo.clinic_id);
  }

  return Array.from(clinicsByLocation)
    .filter(([, clinics]) => clinics.size >= content.dubai.MIN_CLINICS_TO_INDEX)
    .map(([loc]) => ({ loc, priority: 0.7, changefreq: 'weekly' }));
}

async function buildProfileUrls(supabase) {
  const [clinics, dentists] = await Promise.all([
    fetchAll(supabase, 'clinics', 'id, slug, updated_at, is_duplicate, city:cities!inner(state:states!inner(slug))', { is_active: true, 'city.state.slug': 'dubai' }),
    fetchAll(supabase, 'dentists', 'slug, updated_at, clinic_id, bio, qualifications, specializations', { is_active: true }),
  ]);
  const activeClinicIds = new Set(clinics.filter((clinic) => clinic.city?.state?.slug === 'dubai').map((clinic) => clinic.id));
  const activeClinics = clinics.filter((clinic) => clinic.slug && activeClinicIds.has(clinic.id) && clinic.is_duplicate === false);
  // Match the public dentist page: an active linked clinic and useful professional details.
  const eligibleDentists = dentists.filter((dentist) => /^[a-z0-9-]{1,120}$/i.test(dentist.slug || '') &&
    activeClinicIds.has(dentist.clinic_id) && (dentist.bio?.trim() ||
      [dentist.qualifications, dentist.specializations].flat().some((value) => typeof value === 'string' && value.trim())));
  const profileUrls = (profiles, prefix) => profiles.map((profile) => ({
    loc: normalizeUrl(`/${prefix}/${profile.slug}`),
    lastmod: profile.updated_at?.split('T')[0],
    priority: 0.9,
    changefreq: 'weekly',
  }));
  return [...profileUrls(activeClinics, 'clinic'), ...profileUrls(eligibleDentists, 'dentist')];
}

async function buildPostUrls(supabase) {
  const posts = await fetchAll(supabase, 'blog_posts', 'slug, updated_at', { status: 'published' });
  return posts
    .filter((post) => post.slug)
    .map((post) => ({
      loc: normalizeUrl(`/blog/${post.slug}`),
      lastmod: post.updated_at?.split('T')[0],
      priority: 0.7,
      changefreq: 'monthly',
    }));
}

// Insurer pages are indexable only once enough clinics have confirmed the plan
// (MIN_CLINICS_FOR_INSURER_INDEX in src/lib/insuranceData.ts).
async function buildInsuranceUrls(supabase) {
  const [insurances, links] = await Promise.all([
    fetchAll(supabase, 'insurances', 'id, slug, updated_at', { is_active: true }),
    fetchAll(supabase, 'clinic_insurances', 'insurance_id, clinic_id, clinic:clinics!inner(is_active, city:cities!inner(state:states!inner(slug)))', { 'clinic.is_active': true, 'clinic.city.state.slug': 'dubai' }),
  ]);
  const counts = new Map();
  for (const l of links) {
    if (l.clinic?.city?.state?.slug !== 'dubai') continue;
    if (!counts.has(l.insurance_id)) counts.set(l.insurance_id, new Set());
    counts.get(l.insurance_id).add(l.clinic_id);
  }
  return insurances
    .filter((insurance) => insurance.slug && (counts.get(insurance.id)?.size || 0) >= 3)
    .map((insurance) => ({
      loc: normalizeUrl(`/insurance/${insurance.slug}`),
      lastmod: insurance.updated_at?.split('T')[0],
      priority: 0.7,
      changefreq: 'monthly',
    }));
}

function createSupabaseClient() {
  loadEnvConfig(process.cwd());

  const url = process.env.NEXT_SUPABASE_URL;
  const adminKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_SUPABASE_ANON_KEY || process.env.NEXT_SUPABASE_PUBLISHABLE_KEY;
  const key = adminKey || anonKey;

  if (!url || !key || hasPlaceholderValue(url) || hasPlaceholderValue(key)) {
    return null;
  }

  if (!adminKey) {
    console.warn('[generate-sitemaps] SUPABASE_SERVICE_ROLE_KEY missing, falling back to anon key.');
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

async function writeSitemap(filename, xml) {
  await fs.writeFile(path.join(PUBLIC_DIR, filename), `${xml}\n`, 'utf8');
}

async function writeSitemaps(sitemaps) {
  await Promise.all(Object.entries(sitemaps).map(([name, xml]) => writeSitemap(name, xml)));
  await writeSitemap('sitemap.xml', generateSitemapIndexXml(sitemaps));
}

async function main() {
  const supabase = createSupabaseClient();
  const content = loadContent();
  const guideUrls = buildGuideUrls(content);
  const guideLocs = new Set(guideUrls.map((url) => url.loc));
  const notAGuide = (url) => !guideLocs.has(url.loc);
  // Emirates that are not live yet are kept out of sitemaps (LIVE_EMIRATES).
  const live = (url) => content.INDEX_COMING_SOON || !content.isComingSoonPath(new URL(url.loc).pathname);
  const sm = (list) => generateSitemapXml(list.filter(live));
  await fs.writeFile(path.join(PUBLIC_DIR, 'llms.txt'), buildLlmsTxt(content), 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'llms-full.txt'), buildLlmsFullTxt(content), 'utf8');

  if (!supabase) {
    const fallbackSitemaps = {
      'sitemap-static.xml': sm(buildStaticUrls()),
      'sitemap-guides.xml': sm(guideUrls),
      'sitemap-states.xml': sm([]),
      'sitemap-cities.xml': sm([]),
      'sitemap-services.xml': sm([]),
      'sitemap-service-locations.xml': sm([]),
      'sitemap-profiles.xml': sm([]),
      'sitemap-posts.xml': sm([]),
      'sitemap-insurance.xml': sm([]),
    };

    await writeSitemaps(fallbackSitemaps);

    console.warn('[generate-sitemaps] Supabase env is unavailable during build. Generated static-only sitemaps.');
    return;
  }

  const dynamicSources = {
    'sitemap-states.xml': async () => (await buildStateUrls(supabase)).filter(notAGuide),
    'sitemap-cities.xml': async () => (await buildCityUrls(supabase, content)).filter(notAGuide),
    'sitemap-services.xml': async () => (await buildServiceUrls(supabase, content)).filter(notAGuide),
    'sitemap-service-locations.xml': () => buildServiceLocationUrls(supabase, content),
    'sitemap-profiles.xml': () => buildProfileUrls(supabase),
    'sitemap-posts.xml': () => buildPostUrls(supabase),
    'sitemap-insurance.xml': () => buildInsuranceUrls(supabase),
  };

  const dynamicSitemaps = await Promise.all(Object.entries(dynamicSources).map(async ([filename, load]) => {
    try {
      return [filename, sm(await load())];
    } catch (error) {
      if (['sitemap-profiles.xml', 'sitemap-insurance.xml'].includes(filename)) {
        console.warn(`[generate-sitemaps] Could not verify Dubai eligibility for ${filename}:`, error);
        return [filename, sm([])];
      }
      console.warn(`[generate-sitemaps] Could not refresh ${filename}; keeping its checked-in snapshot:`, error);
      return [filename, (await fs.readFile(path.join(PUBLIC_DIR, filename), 'utf8')).trimEnd()];
    }
  }));

  const sitemapXmlByFile = {
    'sitemap-static.xml': sm(buildStaticUrls()),
    'sitemap-guides.xml': sm(guideUrls),
    ...Object.fromEntries(dynamicSitemaps),
  };

  await writeSitemaps(sitemapXmlByFile);

  console.log(`[generate-sitemaps] Generated ${Object.keys(sitemapXmlByFile).length} child sitemaps and the sitemap index.`);
}

main().catch((error) => {
  console.error('[generate-sitemaps] Failed to generate sitemaps:', error);
  process.exit(1);
});
