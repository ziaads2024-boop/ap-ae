#!/usr/bin/env node
/**
 * Add Dubai dental clinics found by web search, using only what each clinic
 * publishes on its OWN website. For every candidate {area, name, url}:
 *   1. read the site (robots.txt respected) and confirm it is a dental clinic in Dubai;
 *   2. take name, address, phone, email, hours (JSON-LD), map position (JSON-LD
 *      geo or the site's embedded map), languages, services, social, logo/photo URLs;
 *   3. if a clinic with the same website domain or name already exists, fill its
 *      empty fields; otherwise insert it under the area's city.
 * Photos/logos are stored as URLs with media_permission 'pending' (not shown).
 *
 *   node scripts/import-discovered-clinics.js <candidates.json> [...more.json] [--apply]
 * Without --apply it only writes a report (.audit/discovered-import.json).
 */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { crawl, get, jsonLd, text } = require('./crawl-clinic-websites');
const { extractEmails, rootDomain } = require('./enrich-clinic-emails');

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const files = args.filter((a) => a.endsWith('.json'));
const OUT = path.join(process.cwd(), '.audit/discovered-import.json');
const sb = createClient(process.env.NEXT_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

// Area centres from src/content/dubaiGeo.ts
const AREA_CENTRE = Object.fromEntries([...fs.readFileSync(path.join(__dirname, '../src/content/dubaiGeo.ts'), 'utf8').matchAll(/'([a-z-]+)':\s*\[([\d.]+),\s*([\d.]+)\]/g)].map((m) => [m[1], [+m[2], +m[3]]]));
// Rough Dubai frame (same as src/lib/dubaiProjection.ts DUBAI_BOUNDS, a little wider)
const inDubai = (lat, lng) => lat > 24.75 && lat < 25.36 && lng > 54.9 && lng < 55.65;
const DENTAL = /\b(dentist|dental|orthodont|endodont|periodont|implantolog|prosthodont|teeth|smile)\b/i;
const NOT_CLINIC = /\b(dental lab(oratory)?|dental supplies|trading|pharmacy|veterinar|vet clinic|academy|course|magazine|blog)\b/i;
const slugify = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const cleanName = (s) => s.normalize('NFKC').replace(/[.\s]+$/, '').replace(/\s*[|–—-]\s*(home|homepage|welcome|best|top|dentist in|dental clinic in|book).*$/i, '').replace(/\s+/g, ' ').trim().slice(0, 120);

function geoFrom(html, ld) {
  for (const n of ld) {
    const g = n.geo || n.location?.geo;
    if (g && +g.latitude && +g.longitude) return [+g.latitude, +g.longitude];
  }
  const m = html.match(/!3d(25\.\d{3,})!2d(55\.\d{3,})/) || html.match(/!2d(55\.\d{3,})!3d(25\.\d{3,})/);
  if (m) return m[1].startsWith('25') ? [+m[1], +m[2]] : [+m[2], +m[1]];
  const q = html.match(/[?&](?:q|ll|center|destination)=(25\.\d{3,})(?:,|%2C)\s*(55\.\d{3,})/i);
  if (q) return [+q[1], +q[2]];
  return null;
}

function addressFrom(ld, plain) {
  for (const n of ld) {
    const a = n.address || n.location?.address;
    if (typeof a === 'string' && a.length > 8) return a.slice(0, 300);
    if (a && typeof a === 'object') {
      const s = [a.streetAddress, a.addressLocality, a.addressRegion].filter(Boolean).join(', ');
      if (s.length > 8) return s.slice(0, 300);
    }
  }
  // Text fallback: a short line ending in Dubai that looks like a street address
  for (const m of plain.matchAll(/(?:address|location|find us|visit us)\s*:?\s*([^.|]{10,140}?Dubai)/gi)) {
    const a = m[1].trim();
    if (/\d|street|st\b|road|rd\b|building|bldg|tower|villa|floor|office|shop|unit|mall|centre|center/i.test(a) && !/label|menu|clinic\s+clinic|©|cookie/i.test(a) && a.split(' ').length <= 22) return a;
  }
  return null;
}

const DAY = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6, su: 0, mo: 1, tu: 2, we: 3, th: 4, fr: 5, sa: 6 };
const NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
/** JSON-LD hours -> the Google-style {periods, weekday_descriptions} shape clinics.opening_hours already uses. */
function hoursFrom(spec) {
  if (!spec) return null;
  const rows = [];
  for (const s of [].concat(spec)) {
    if (typeof s === 'string') {
      // "Mo-Sa 09:00-21:00"
      const m = s.match(/^([A-Za-z]{2})(?:-([A-Za-z]{2}))?\s+(\d{1,2}:\d{2})-(\d{1,2}:\d{2})$/);
      if (!m) continue;
      const a = DAY[m[1].toLowerCase()]; const b = m[2] ? DAY[m[2].toLowerCase()] : a;
      for (let d = a; ; d = (d + 1) % 7) { rows.push([d, m[3], m[4]]); if (d === b) break; }
    } else if (s && s.opens && s.closes) {
      for (const day of [].concat(s.dayOfWeek || [])) {
        const d = DAY[String(day).split('/').pop().toLowerCase()];
        if (d !== undefined) rows.push([d, String(s.opens).slice(0, 5), String(s.closes).slice(0, 5)]);
      }
    }
  }
  if (!rows.length) return null;
  const hm = (t) => { const [h, m] = t.split(':').map(Number); return { hour: h, minute: m }; };
  const periods = rows.map(([d, o, c]) => ({ open: { day: d, ...hm(o) }, close: { day: c <= o && c !== '00:00' ? (d + 1) % 7 : d, ...hm(c === '24:00' ? '23:59' : c) } }));
  const byDay = new Map(rows.map(([d, o, c]) => [d, `${o} – ${c}`]));
  const weekday_descriptions = [1, 2, 3, 4, 5, 6, 0].map((d) => `${NAMES[d]}: ${byDay.get(d) || 'Closed'}`);
  return { periods, weekday_descriptions, source: 'clinic website' };
}

async function examine(c) {
  const base = await crawl({ website: c.url });
  if (base.status !== 'ok') return { verdict: 'skip', reason: base.status };
  const home = await get(base.finalUrl);
  const pages = [home.body || ''];
  for (const u of base.pagesRead.slice(1)) { const r = await get(u); if (r.ok) pages.push(r.body); }
  const html = pages.join('\n');
  const plain = text(html);
  const ld = pages.flatMap((p) => jsonLd(p));
  const title = (home.body.match(/<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)/i) || home.body.match(/<title>([^<]+)/i) || [])[1];
  const ldName = ld.map((n) => n.name).find((n) => typeof n === 'string');
  const name = cleanName(ldName || c.name || title || '');
  if (!DENTAL.test(`${name} ${plain.slice(0, 4000)}`) || NOT_CLINIC.test(name)) return { verdict: 'skip', reason: 'not a dental clinic', name };
  let geo = geoFrom(html, ld);
  // A map embed often shows another branch: keep the pin only if it is near the area searched
  const centre = AREA_CENTRE[c.area];
  if (geo && centre && Math.hypot((geo[0] - centre[0]) * 111, (geo[1] - centre[1]) * 101) > 5) geo = null;
  const mentionsDubai = /\bDubai\b/i.test(plain);
  if (geo ? !inDubai(...geo) : !mentionsDubai) return { verdict: 'skip', reason: 'not in Dubai', name, geo };
  const site = rootDomain(new URL(base.finalUrl).hostname);
  const emails = extractEmails(html);
  const email = emails.find((e) => rootDomain(e.split('@')[1]) === site) || null;
  const phone = base.phones.find((p) => /^(\+?971|0)/.test(p)) || base.phones[0] || null;
  return {
    verdict: 'ok', name, site, area: c.area, url: base.finalUrl, address: addressFrom(ld, plain), geo, phone, email,
    hours: hoursFrom(base.openingHoursJsonLd), services: base.services, languages: base.languages, social: base.social,
    whatsapp: base.whatsapp, bookingUrl: base.bookingUrl, logoUrl: base.logoUrl, imageUrls: base.imageUrls, metaDescription: base.metaDescription,
  };
}

async function main() {
  const cands = files.flatMap((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
  const { data: cities } = await sb.from('cities').select('id, slug, state:states!inner(slug)').eq('state.slug', 'dubai');
  const cityId = new Map(cities.map((c) => [c.slug, c.id]));
  const existing = [];
  for (let f = 0; ; f += 1000) {
    const { data } = await sb.from('clinics').select('id, name, slug, website, phone, email, address, latitude, longitude, opening_hours, city_id').range(f, f + 999);
    existing.push(...data);
    if (data.length < 1000) break;
  }
  const byDomain = new Map();
  for (const e of existing) { try { byDomain.set(rootDomain(new URL(/^http/.test(e.website) ? e.website : `https://${e.website}`).hostname), e); } catch { /* no site */ } }
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const byName = new Map(existing.map((e) => [norm(e.name), e]));
  const slugs = new Set(existing.map((e) => e.slug));

  // one candidate per site+area
  const seen = new Set();
  const list = cands.filter((c) => c.url && cityId.has(c.area)).filter((c) => { const k = `${c.area}|${c.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}`; return !seen.has(k) && seen.add(k); });
  console.log(`${list.length} candidates.`);
  const report = [];
  let i = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (i < list.length) {
      const c = list[i++];
      const r = await examine(c).catch((e) => ({ verdict: 'skip', reason: String(e.message || e) }));
      report.push({ candidate: c, ...r });
    }
  }));

  let inserted = 0, updated = 0;
  for (const r of report.filter((x) => x.verdict === 'ok')) {
    const match = byDomain.get(r.site) || byName.get(norm(r.name));
    const facts = {
      services_on_website: r.services.length ? r.services : null, languages: r.languages.length ? r.languages : null,
      social_links: r.social, booking_url: r.bookingUrl, website_logo_url: r.logoUrl, website_image_urls: r.imageUrls.length ? r.imageUrls : null,
      website_checked_at: new Date().toISOString(), website_status: 'ok',
      website_data: { final_url: r.url, meta_description: r.metaDescription, whatsapp: r.whatsapp, found_by: 'web search', area_searched: r.area },
    };
    if (match) {
      r.action = `update ${match.slug}`;
      const fill = { ...facts };
      if (!match.email && r.email) fill.email = r.email;
      if (!match.phone && r.phone) fill.phone = r.phone;
      if (!match.address && r.address) fill.address = r.address;
      if (!match.website) fill.website = r.url;
      if (!match.opening_hours && r.hours) fill.opening_hours = r.hours;
      if ((match.latitude == null || match.longitude == null) && r.geo) { fill.latitude = r.geo[0]; fill.longitude = r.geo[1]; }
      if (APPLY) { const { error } = await sb.from('clinics').update(fill).eq('id', match.id); if (error) r.error = error.message; else updated++; }
      continue;
    }
    let slug = slugify(`${r.name} ${r.area.replace(/-dubai$/, '')}`);
    if (!slug) continue;
    for (let n = 2; slugs.has(slug); n++) slug = `${slugify(r.name)}-${r.area}-${n}`;
    slugs.add(slug);
    byDomain.set(r.site, { slug });
    r.action = `insert ${slug}`;
    const row = {
      ...facts, name: r.name, slug, city_id: cityId.get(r.area), address: r.address, phone: r.phone, email: r.email, website: r.url,
      latitude: r.geo ? r.geo[0] : null, longitude: r.geo ? r.geo[1] : null, opening_hours: r.hours, whatsapp: r.whatsapp ? r.whatsapp.replace(/\D/g, '').slice(0, 15) || null : null,
      source: 'website', is_active: true, is_likely_dental: true, claim_status: 'unclaimed', verification_status: 'unverified',
    };
    if (APPLY) { const { error } = await sb.from('clinics').insert(row); if (error) r.error = error.message; else inserted++; }
  }
  const tally = report.reduce((m, r) => { const k = r.verdict === 'ok' ? (r.action || 'ok').split(' ')[0] : `skip: ${r.reason}`; m[k] = (m[k] || 0) + 1; return m; }, {});
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), apply: APPLY, tally, report }, null, 1));
  console.log(tally);
  console.log(APPLY ? `Inserted ${inserted}, updated ${updated}.` : 'Dry run: nothing written. Add --apply to save.');
  console.log(`Report: ${OUT}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
