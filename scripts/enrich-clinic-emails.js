#!/usr/bin/env node
/**
 * Find the official contact email of each active Dubai clinic on the clinic's
 * OWN website (home page plus up to two contact/about pages), for listing-claim
 * outreach, plus the URL of the logo the site declares (recorded for outreach
 * only, never downloaded or shown: clinics add their own images when they claim).
 * Nothing is taken from Google or any other directory.
 *
 * Safety: clinics.email is also a claim-verification target (send-claim-otp),
 * so only addresses published on the clinic's own site are kept, and an
 * address on the website's own domain is always preferred. Social or
 * directory "websites" are skipped. robots.txt is respected.
 *
 *   node scripts/enrich-clinic-emails.js            # dry run, writes report JSON
 *   node scripts/enrich-clinic-emails.js --apply    # also sets clinics.email where empty
 *
 * Env: NEXT_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (load .env.local first).
 * Options: --out <file> (default ./.audit/email-enrichment.json), --limit <n>, --concurrency <n>
 */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const APPLY = args.includes('--apply');
const DEEP = args.includes('--deep');
const OUT = opt('--out', path.join(process.cwd(), '.audit/email-enrichment.json'));
const LIMIT = Number(opt('--limit', 0)) || Infinity;
const CONCURRENCY = Number(opt('--concurrency', 8));
const UA = 'AppointPandaBot/1.0 (+https://www.appointpanda.ae/contact/)';
const TIMEOUT = 12000;

const SKIP_HOSTS = /(^|\.)(facebook|instagram|linktr\.ee|linkedin|twitter|x|tiktok|youtube|wa\.me|whatsapp|google|goo\.gl|business\.site|bit\.ly|practo|okadoc|vezeeta|dubaidentist|yellowpages|connect\.ae|justlife|servicemarket|booksy|fresha|calendly)\./i;
const BAD_EMAIL = /\.(png|jpe?g|gif|webp|svg|css|js)$|@(example|domain|email|sentry|wixpress|sentry-next|godaddy|yourdomain|mysite|test)\.|^(no-?reply|noreply|donotreply|privacy|dpo|abuse|webmaster|postmaster|admin|hostmaster|careers|jobs|hr|recruitment)@/i;
const FREE_MAIL = /^(gmail|googlemail|hotmail|outlook|live|yahoo|icloud|me|emirates\.net|eim)\.(com|ae|net\.ae)$|^emirates\.net\.ae$/i;
/** Country-code domains outside the Gulf: the listed website is probably the wrong business. */
const FOREIGN_CC = /\.(nl|de|fr|it|es|pl|ru|ua|in|pk|uk|co\.uk|au|ca|us|br|tr|ir|cn|jp|kr|za|ng|eg)$/i;
const PREFERRED = /^(info|contact|reception|appointments?|booking|bookings|hello|enquir(y|ies)|inquir(y|ies)|care|dental|clinic|frontdesk|patient)/i;

function rootDomain(host) {
  const parts = host.toLowerCase().replace(/^www\./, '').split('.');
  // keep e.g. clinic.ae, clinic.co.ae, clinic.com
  return parts.slice(-(parts.length > 2 && /^(co|com|net|org|gov)$/.test(parts[parts.length - 2]) ? 3 : 2)).join('.');
}

async function get(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,*/*' }, redirect: 'follow', signal: ctrl.signal });
    const type = res.headers.get('content-type') || '';
    const body = type.includes('html') || type.includes('text') ? (await res.text()).slice(0, 1_500_000) : '';
    return { ok: res.ok, status: res.status, url: res.url, body };
  } catch (e) {
    return { ok: false, status: 0, error: String(e.name === 'AbortError' ? 'timeout' : e.cause?.code || e.message) };
  } finally {
    clearTimeout(t);
  }
}

const robotsCache = new Map();
async function allowed(u) {
  const origin = u.origin;
  if (!robotsCache.has(origin)) {
    const r = await get(`${origin}/robots.txt`);
    const rules = [];
    if (r.ok && r.body) {
      let applies = false;
      for (const raw of r.body.split(/\r?\n/)) {
        const line = raw.replace(/#.*/, '').trim();
        const m = line.match(/^(user-agent|disallow|allow):\s*(.*)$/i);
        if (!m) continue;
        const k = m[1].toLowerCase();
        if (k === 'user-agent') applies = m[2] === '*' || /appointpanda/i.test(m[2]);
        else if (applies && m[2]) rules.push({ allow: k === 'allow', path: m[2] });
      }
    }
    robotsCache.set(origin, rules);
  }
  const rules = robotsCache.get(origin);
  let best = null;
  for (const r of rules) {
    const p = r.path.replace(/\*.*$/, '').replace(/\$$/, '');
    if (u.pathname.startsWith(p) && (!best || p.length > best.p.length)) best = { p, allow: r.allow };
  }
  return !best || best.allow;
}

function decodeCf(hex) {
  const key = parseInt(hex.slice(0, 2), 16);
  let s = '';
  for (let i = 2; i < hex.length; i += 2) s += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return s;
}

function extractEmails(html) {
  const found = new Set();
  const text = html.replace(/&#64;|&#x40;|\[at\]|\(at\)/gi, '@').replace(/&#46;|\[dot\]|\(dot\)/gi, '.');
  for (const m of text.matchAll(/mailto:([^"'?>\s]+)/gi)) found.add(decodeURIComponent(m[1]));
  for (const m of text.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)) found.add(m[0]);
  for (const m of html.matchAll(/data-cfemail="([0-9a-f]+)"/gi)) found.add(decodeCf(m[1]));
  return [...found].map((e) => e.trim().toLowerCase().replace(/^\/+|[.,;:]+$/g, '')).filter((e) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(e) && !BAD_EMAIL.test(e));
}

/** The logo the site declares for itself (JSON-LD logo, then og:image, then touch icon). URL only; nothing is downloaded. */
function logoCandidate(html, base) {
  const pick = [
    html.match(/"logo"\s*:\s*(?:\{[^}]*?"url"\s*:\s*)?"([^"]+)"/i),
    html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i),
    html.match(/<link[^>]+rel=["']apple-touch-icon[^"']*["'][^>]+href=["']([^"']+)["']/i),
  ].find(Boolean);
  if (!pick) return null;
  try { return new URL(pick[1].replace(/\\\//g, '/'), base).href; } catch { return null; }
}

function contactLinks(html, base) {
  const out = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi)) {
    const label = `${m[1]} ${m[2].replace(/<[^>]+>/g, ' ')}`;
    if (!/contact|reach|about|location|branch|find-us|get-in-touch|اتصل/i.test(label)) continue;
    try {
      const u = new URL(m[1], base);
      if (u.hostname === base.hostname && !out.includes(u.href)) out.push(u.href);
    } catch { /* ignore */ }
  }
  return out.slice(0, 2);
}

const STOP = new Set(['dubai', 'dental', 'clinic', 'clinics', 'center', 'centre', 'medical', 'info', 'contact', 'care', 'health', 'gmail', 'hotmail', 'yahoo', 'outlook']);
/** True when `local` contains a 5+ letter run that also appears in `ref` (ignoring generic words). */
function sharesWord(local, ref) {
  const a = local.toLowerCase().replace(/[^a-z]/g, '');
  const b = ref.toLowerCase().replace(/[^a-z]/g, '');
  for (let i = 0; i + 5 <= a.length; i++) {
    const piece = a.slice(i, i + 5);
    if (b.includes(piece) && ![...STOP].some((w) => w.includes(piece))) return true;
  }
  return false;
}

async function enrich(clinic) {
  const clinicName = clinic.name || '';
  let start;
  try {
    start = new URL(/^https?:\/\//i.test(clinic.website) ? clinic.website : `https://${clinic.website}`);
  } catch {
    return { status: 'bad-url' };
  }
  if (SKIP_HOSTS.test(start.hostname)) return { status: 'not-own-site', host: start.hostname };
  if (!(await allowed(start))) return { status: 'robots-disallow' };
  const home = await get(start.href);
  if (!home.ok) return { status: 'unreachable', detail: home.status || home.error };
  const finalUrl = new URL(home.url || start.href);
  const site = rootDomain(finalUrl.hostname);
  if (FOREIGN_CC.test(site)) return { status: 'website-mismatch', site };
  const pages = [{ url: finalUrl.href, emails: extractEmails(home.body) }];
  for (const link of contactLinks(home.body, finalUrl)) {
    const u = new URL(link);
    if (!(await allowed(u))) continue;
    const r = await get(link);
    if (r.ok) pages.push({ url: link, emails: extractEmails(r.body) });
  }
  // Nothing yet: try the usual contact paths directly (many menus are built in JavaScript)
  if (DEEP && !pages.some((p) => p.emails.length)) {
    for (const p of ['/contact-us/', '/contact/', '/contactus', '/contact-us.html', '/contact.html', '/about-us/', '/en/contact-us/', '/book-appointment/']) {
      const u = new URL(p, finalUrl.origin);
      if (pages.some((x) => x.url === u.href) || !(await allowed(u))) continue;
      const r = await get(u.href);
      if (r.ok && r.body) { const emails = extractEmails(r.body); pages.push({ url: r.url || u.href, emails }); if (emails.length) break; }
    }
  }
  const sourceOf = new Map();
  for (const p of pages) for (const e of p.emails) if (!sourceOf.has(e)) sourceOf.set(e, p.url);
  const all = [...sourceOf.keys()];
  const own = all.filter((e) => rootDomain(e.split('@')[1]) === site);
  const rank = (list) => [...list].sort((a, b) => Number(PREFERRED.test(b)) - Number(PREFERRED.test(a)) || a.length - b.length);
  // Off-domain addresses count only when they are a free-mail inbox the clinic
  // publishes, or a sister domain (achira.ae for achiraclinics.ae); a web
  // agency's address in the footer does not.
  const label = (d) => rootDomain(d).split('.')[0].replace(/[^a-z0-9]/g, '');
  const related = (e) => {
    const d = e.split('@')[1];
    // A free-mail inbox must name the clinic or the site (pearlywhitedubai@gmail.com
    // on pearlywhitedentalclinic.com), not a person or another business.
    if (FREE_MAIL.test(d)) return sharesWord(e.split('@')[0], `${label(site)} ${clinicName}`);
    const a = label(d); const b = label(site);
    return a.length >= 4 && (b.includes(a) || a.includes(b));
  };
  const best = rank(own)[0] || rank(all.filter(related))[0];
  return {
    logoUrl: logoCandidate(home.body, finalUrl),
    status: best ? 'found' : 'no-email',
    site,
    email: best || null,
    sameDomain: best ? own.includes(best) : null,
    source: best ? sourceOf.get(best) : null,
    otherEmails: all.filter((e) => e !== best).slice(0, 5),
  };
}

async function main() {
  const url = process.env.NEXT_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Set NEXT_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (source .env.local).');
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb
      .from('clinics')
      .select('id, name, slug, website, email, city:cities!inner(slug, state:states!inner(slug))')
      .eq('is_active', true)
      .eq('city.state.slug', 'dubai')
      .not('website', 'is', null)
      .order('name')
      .range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) break;
  }
  const todo = rows.filter((c) => !c.email && c.website.trim()).slice(0, LIMIT);
  console.log(`${rows.length} Dubai clinics with a website; ${todo.length} have no email yet.`);

  const results = [];
  let i = 0;
  const worker = async () => {
    while (i < todo.length) {
      const c = todo[i++];
      const r = await enrich(c).catch((e) => ({ status: 'error', detail: String(e.message || e) }));
      results.push({ id: c.id, name: c.name, slug: c.slug, website: c.website, ...r });
      if (results.length % 50 === 0) console.log(`  ${results.length}/${todo.length}`);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const tally = results.reduce((m, r) => ((m[r.status] = (m[r.status] || 0) + 1), m), {});
  console.log('Result:', tally, `same-domain: ${results.filter((r) => r.sameDomain).length}`);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), tally, results }, null, 2));
  console.log(`Report: ${OUT}`);

  if (!APPLY) return console.log('Dry run: database not changed. Re-run with --apply to save emails.');
  let saved = 0;
  for (const r of results.filter((x) => x.status === 'found')) {
    // Only fill empty emails; never overwrite one a clinic or admin set.
    const { error, count } = await sb.from('clinics').update({ email: r.email }, { count: 'exact' }).eq('id', r.id).is('email', null);
    if (error) console.error(r.slug, error.message);
    else saved += count || 0;
  }
  console.log(`Saved ${saved} emails.`);
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { enrich, extractEmails, rootDomain };
