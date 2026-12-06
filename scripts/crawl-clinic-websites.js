#!/usr/bin/env node
/**
 * Read each active Dubai clinic's OWN website (home page plus up to three
 * contact/about/services pages) and collect the facts it publishes: treatments
 * listed, languages, social links, booking and WhatsApp links, phones, opening
 * hours from JSON-LD, logo and image URLs. Nothing comes from Google or any
 * directory. Images are recorded as URLs only (never downloaded); the site
 * shows them only after the clinic grants permission (clinics.media_permission).
 *
 *   node scripts/crawl-clinic-websites.js                  # crawl, write staging JSON
 *   node scripts/crawl-clinic-websites.js --load <json>    # write staged results to the DB
 *
 * Needs migration 20261206090000_clinic_website_data.sql for --load.
 * Env: NEXT_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY. Options: --out, --limit, --concurrency
 */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const OUT = opt('--out', path.join(process.cwd(), '.audit/clinic-websites.json'));
const LOAD = opt('--load', null);
const LIMIT = Number(opt('--limit', 0)) || Infinity;
const CONCURRENCY = Number(opt('--concurrency', 8));
const UA = 'AppointPandaBot/1.0 (+https://www.appointpanda.ae/contact/)';
const TIMEOUT = 12000;
const SKIP_HOSTS = /(^|\.)(facebook|instagram|linktr\.ee|linkedin|twitter|x|tiktok|youtube|wa\.me|whatsapp|google|goo\.gl|business\.site|bit\.ly|practo|okadoc|vezeeta|yellowpages|connect\.ae|justlife|servicemarket|booksy|fresha|calendly)\./i;

// Treatment slugs (as in src/content/services.ts) and the words a clinic site uses for them.
const SERVICES = {
  veneers: /\bveneers?\b/i,
  invisalign: /\binvisalign\b|clear aligners?/i,
  'dental-implants': /\bimplants?\b/i,
  'all-on-4-implants': /all[- ]on[- ][46]/i,
  'root-canal': /root canal|endodont/i,
  'teeth-whitening': /whitening|bleaching/i,
  braces: /\bbraces\b|orthodont/i,
  'pediatric-dentistry': /p(a)?ediatric|children'?s dent|kids'? dent/i,
  'emergency-dentist': /emergency dent|dental emergenc/i,
  'hollywood-smile': /hollywood smile|smile makeover/i,
  'dental-crowns': /\bcrowns?\b/i,
  'dental-bridges': /\bbridges?\b/i,
  'tooth-extraction': /extraction/i,
  'wisdom-tooth-removal': /wisdom (tooth|teeth)/i,
  'teeth-cleaning': /scaling|teeth cleaning|dental cleaning|hygien|air ?flow/i,
  'gum-treatment': /periodont|gum (disease|treatment)/i,
  dentures: /dentures?/i,
  'dental-bonding': /bonding/i,
  'sedation-dentistry': /sedation/i,
  'dental-fillings': /fillings?\b/i,
};
const LANGS = ['Arabic', 'English', 'Hindi', 'Urdu', 'Malayalam', 'Tamil', 'Tagalog', 'Filipino', 'Russian', 'French', 'German', 'Italian', 'Spanish', 'Persian', 'Farsi', 'Turkish', 'Chinese', 'Mandarin', 'Bengali', 'Punjabi', 'Romanian', 'Greek', 'Ukrainian', 'Portuguese', 'Korean', 'Japanese'];
const SOCIAL = { facebook: /facebook\.com\/(?!sharer|share|plugins|tr\b)/i, instagram: /instagram\.com\/(?!p\/)/i, linkedin: /linkedin\.com\/(company|in)\//i, tiktok: /tiktok\.com\/@/i, youtube: /youtube\.com\/(channel|c\/|@|user)/i, x: /(twitter|x)\.com\/(?!intent|share)\w+/i, snapchat: /snapchat\.com\/add/i };

async function get(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,*/*' }, redirect: 'follow', signal: ctrl.signal });
    const type = res.headers.get('content-type') || '';
    const body = type.includes('html') || type.includes('text') ? (await res.text()).slice(0, 1_500_000) : '';
    return { ok: res.ok, status: res.status, url: res.url, body };
  } catch (e) {
    return { ok: false, status: 0, error: e.name === 'AbortError' ? 'timeout' : String(e.cause?.code || e.message) };
  } finally { clearTimeout(t); }
}

const robotsCache = new Map();
async function allowed(u) {
  if (!robotsCache.has(u.origin)) {
    const r = await get(`${u.origin}/robots.txt`);
    const rules = [];
    if (r.ok && r.body) {
      let applies = false;
      for (const raw of r.body.split(/\r?\n/)) {
        const m = raw.replace(/#.*/, '').trim().match(/^(user-agent|disallow|allow):\s*(.*)$/i);
        if (!m) continue;
        if (m[1].toLowerCase() === 'user-agent') applies = m[2] === '*' || /appointpanda/i.test(m[2]);
        else if (applies && m[2]) rules.push({ allow: m[1].toLowerCase() === 'allow', path: m[2].replace(/\*.*$/, '').replace(/\$$/, '') });
      }
    }
    robotsCache.set(u.origin, rules);
  }
  let best = null;
  for (const r of robotsCache.get(u.origin)) if (u.pathname.startsWith(r.path) && (!best || r.path.length > best.path.length)) best = r;
  return !best || best.allow;
}

const abs = (href, base) => { try { return new URL(href.replace(/&amp;/g, '&'), base).href; } catch { return null; } };
const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');

function jsonLd(html) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const j = JSON.parse(m[1].trim());
      const flat = (x) => (Array.isArray(x) ? x.flatMap(flat) : x && x['@graph'] ? flat(x['@graph']) : x ? [x] : []);
      out.push(...flat(j));
    } catch { /* ignore invalid blocks */ }
  }
  return out.filter((n) => /Dentist|Dental|MedicalClinic|MedicalBusiness|LocalBusiness|Organization|Physician|Hospital/i.test([].concat(n['@type'] || []).join(' ')));
}

function pageFacts(html, base) {
  const links = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi)].map((m) => ({ href: m[1], label: m[2].replace(/<[^>]+>/g, ' ').trim() }));
  const social = {};
  for (const l of links) for (const [k, re] of Object.entries(SOCIAL)) if (!social[k] && re.test(l.href)) social[k] = abs(l.href, base);
  const whatsapp = links.map((l) => l.href).find((h) => /wa\.me\/|api\.whatsapp\.com\/send/i.test(h)) || null;
  const phones = [...new Set(links.map((l) => l.href).filter((h) => /^tel:/i.test(h)).map((h) => decodeURIComponent(h.slice(4)).replace(/[^\d+]/g, '')).filter((p) => p.length >= 7))].slice(0, 4);
  const booking = links.find((l) => /book|appointment|reserve|schedule/i.test(`${l.href} ${l.label}`) && !/facebook|instagram|wa\.me|whatsapp|^tel:|^mailto:|#$/i.test(l.href));
  const images = [...html.matchAll(/<img\b[^>]*?(?:data-src|src)=["']([^"']+)["'][^>]*>/gi)]
    .map((m) => ({ src: m[1], tag: m[0] }))
    .filter((i) => !/\.svg(\?|$)|data:|logo|icon|sprite|pixel|spacer|placeholder|avatar|flag|whatsapp|facebook|instagram|google|badge|loader|arrow/i.test(i.src + i.tag))
    .map((i) => abs(i.src, base)).filter(Boolean);
  const og = (html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) || [])[1];
  const logo = (html.match(/<img\b[^>]*(?:class|id|alt|src)=["'][^"']*logo[^"']*["'][^>]*>/i) || [])[0];
  const logoSrc = logo ? (logo.match(/(?:data-src|src)=["']([^"']+)["']/i) || [])[1] : null;
  const t = text(html);
  const services = Object.entries(SERVICES).filter(([, re]) => re.test(t)).map(([slug]) => slug);
  const langZone = (t.match(/.{0,40}(languages?|we speak|spoken).{0,200}/i) || [''])[0];
  const languages = LANGS.filter((l) => new RegExp(`\\b${l}\\b`, 'i').test(langZone));
  const description = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || null;
  return { social, whatsapp, phones, bookingUrl: booking ? abs(booking.href, base) : null, images, ogImage: og ? abs(og, base) : null, logo: logoSrc ? abs(logoSrc, base) : null, services, languages, description, links };
}

function subPages(links, base) {
  const out = [];
  for (const l of links) {
    if (!/contact|about|service|treatment|our-team|doctors|reach|location/i.test(`${l.href} ${l.label}`)) continue;
    const u = abs(l.href, base);
    if (u && new URL(u).hostname === new URL(base).hostname && !out.includes(u) && u !== base) out.push(u);
  }
  return out.slice(0, 3);
}

async function crawl(clinic) {
  let start;
  try { start = new URL(/^https?:\/\//i.test(clinic.website) ? clinic.website : `https://${clinic.website}`); } catch { return { status: 'bad-url' }; }
  if (SKIP_HOSTS.test(start.hostname)) return { status: 'not-own-site' };
  if (!(await allowed(start))) return { status: 'robots-disallow' };
  const home = await get(start.href);
  if (!home.ok) return { status: 'unreachable', detail: home.status || home.error };
  const base = home.url || start.href;
  const pages = [{ url: base, html: home.body }];
  for (const u of subPages(pageFacts(home.body, base).links, base)) {
    if (!(await allowed(new URL(u)))) continue;
    const r = await get(u);
    if (r.ok && r.body) pages.push({ url: u, html: r.body });
  }
  const facts = pages.map((p) => pageFacts(p.html, p.url));
  const ld = pages.flatMap((p) => jsonLd(p.html));
  const uniq = (a) => [...new Set(a.filter(Boolean))];
  const social = Object.assign({}, ...facts.map((f) => f.social).reverse());
  for (const n of ld) for (const s of [].concat(n.sameAs || [])) for (const [k, re] of Object.entries(SOCIAL)) if (!social[k] && typeof s === 'string' && re.test(s)) social[k] = s;
  const ldLogo = ld.map((n) => (typeof n.logo === 'string' ? n.logo : n.logo?.url)).find(Boolean);
  const ldHours = ld.map((n) => n.openingHoursSpecification || n.openingHours).find(Boolean) || null;
  const images = uniq([facts[0].ogImage, ...facts.flatMap((f) => f.images), ...ld.flatMap((n) => [].concat(n.image || []).map((i) => (typeof i === 'string' ? i : i?.url)))]).slice(0, 12);
  return {
    status: 'ok',
    finalUrl: base,
    pagesRead: pages.map((p) => p.url),
    services: uniq(facts.flatMap((f) => f.services)),
    languages: uniq(facts.flatMap((f) => f.languages)),
    social: Object.keys(social).length ? social : null,
    whatsapp: facts.map((f) => f.whatsapp).find(Boolean) || null,
    phones: uniq(facts.flatMap((f) => f.phones)).slice(0, 4),
    bookingUrl: facts.map((f) => f.bookingUrl).find(Boolean) || null,
    logoUrl: ldLogo ? abs(ldLogo, base) : facts[0].logo || null,
    imageUrls: images,
    openingHoursJsonLd: ldHours,
    metaDescription: facts[0].description,
    jsonLdTypes: uniq(ld.flatMap((n) => [].concat(n['@type'] || []))),
  };
}

async function load(file, sb) {
  const { results } = JSON.parse(fs.readFileSync(file, 'utf8'));
  let n = 0;
  for (const r of results) {
    const row = {
      website_checked_at: r.fetchedAt,
      website_status: r.status,
      ...(r.status === 'ok' ? {
        website_data: { fetched_at: r.fetchedAt, final_url: r.finalUrl, pages_read: r.pagesRead, phones: r.phones, whatsapp: r.whatsapp, opening_hours_jsonld: r.openingHoursJsonLd, meta_description: r.metaDescription, jsonld_types: r.jsonLdTypes },
        social_links: r.social,
        languages: r.languages.length ? r.languages : null,
        services_on_website: r.services.length ? r.services : null,
        booking_url: r.bookingUrl,
        website_logo_url: r.logoUrl,
        website_image_urls: r.imageUrls.length ? r.imageUrls : null,
      } : {}),
    };
    const { error } = await sb.from('clinics').update(row).eq('id', r.id);
    if (error) { console.error(r.slug, error.message); if (/column/i.test(error.message)) process.exit(1); } else n++;
  }
  console.log(`Loaded ${n} of ${results.length} clinics.`);
}

async function main() {
  const sb = createClient(process.env.NEXT_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  if (LOAD) return load(LOAD, sb);
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from('clinics').select('id, name, slug, website, city:cities!inner(state:states!inner(slug))')
      .eq('is_active', true).eq('city.state.slug', 'dubai').not('website', 'is', null).order('name').range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) break;
  }
  const todo = rows.filter((c) => c.website.trim()).slice(0, LIMIT);
  console.log(`Crawling ${todo.length} clinic websites.`);
  const results = [];
  let i = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (i < todo.length) {
      const c = todo[i++];
      const r = await crawl(c).catch((e) => ({ status: 'error', detail: String(e.message || e) }));
      results.push({ id: c.id, name: c.name, slug: c.slug, website: c.website, fetchedAt: new Date().toISOString(), ...r });
      if (results.length % 100 === 0) console.log(`  ${results.length}/${todo.length}`);
    }
  }));
  const tally = results.reduce((m, r) => ((m[r.status] = (m[r.status] || 0) + 1), m), {});
  const ok = results.filter((r) => r.status === 'ok');
  console.log('Status:', tally);
  console.log(`With services ${ok.filter((r) => r.services.length).length}, languages ${ok.filter((r) => r.languages.length).length}, social ${ok.filter((r) => r.social).length}, booking ${ok.filter((r) => r.bookingUrl).length}, logo ${ok.filter((r) => r.logoUrl).length}, images ${ok.filter((r) => r.imageUrls.length).length}, JSON-LD hours ${ok.filter((r) => r.openingHoursJsonLd).length}`);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), tally, results }, null, 1));
  console.log(`Staged: ${OUT}`);
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { crawl, get, allowed, jsonLd, pageFacts, text, abs };
