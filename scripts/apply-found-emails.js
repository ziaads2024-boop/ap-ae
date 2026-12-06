#!/usr/bin/env node
/**
 * Save clinic emails found by research (JSON arrays of {id, name, email,
 * source_url, source_type}). Only an address published on the clinic's own
 * website, on its own domain or naming the clinic, goes into clinics.email
 * (the address used for claim codes and booking alerts). Everything else goes
 * into clinics.outreach_emails, which is for outreach only.
 *
 *   node scripts/apply-found-emails.js <found.json> [...] [--apply]
 */
const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');
const { rootDomain } = require('./enrich-clinic-emails');

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const found = args.filter((a) => a.endsWith('.json')).flatMap((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
const sb = createClient(process.env.NEXT_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const VALID = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const BAD = /@(example|domain|sentry|wixpress|doctify|practo|okadoc|vezeeta|zavis|healthfinder|medifinder|edarabia|bayut|propertyfinder|yellowpages|connect)\.|^(no-?reply|noreply|privacy|dpo|abuse|webmaster|postmaster|hostmaster|careers?|jobs|hr|recruitment|press)@/i;
const FREE = /@(gmail|googlemail|hotmail|outlook|live|yahoo|icloud)\./i;
const letters = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
/** The mailbox shares a 5+ letter run with the clinic name (e.g. pearlywhitedubai@ for Pearly White). */
function namesClinic(local, name) {
  const a = letters(local); const b = letters(name);
  for (let i = 0; i + 5 <= a.length; i++) if (b.includes(a.slice(i, i + 5)) && !/dubai|denta|clini|medic|centr|cente/.test(a.slice(i, i + 5))) return true;
  return false;
}

(async () => {
  const ids = [...new Set(found.map((f) => f.id))];
  const rows = new Map();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await sb.from('clinics').select('id, name, website, email, outreach_emails, outreach_email_sources, is_active').in('id', ids.slice(i, i + 200));
    if (error) throw error;
    for (const r of data) rows.set(r.id, r);
  }
  const tally = { email: 0, outreach: 0, rejected: 0, skipped: 0 };
  for (const f of found) {
    const r = rows.get(f.id);
    const email = String(f.email || '').trim().toLowerCase();
    if (!r || !r.is_active) { tally.skipped++; continue; }
    if (!VALID.test(email) || BAD.test(email)) { tally.rejected++; continue; }
    let site = null;
    try { site = r.website ? rootDomain(new URL(/^http/.test(r.website) ? r.website : `https://${r.website}`).hostname) : null; } catch { /* none */ }
    const domain = rootDomain(email.split('@')[1]);
    const ownSite = f.source_type === 'own-site';
    const trusted = ownSite && ((site && domain === site) || (FREE.test(email) ? namesClinic(email.split('@')[0], r.name) : namesClinic(domain, r.name)));
    if (trusted && !r.email) {
      tally.email++;
      if (APPLY) await sb.from('clinics').update({ email }).eq('id', r.id).is('email', null);
    } else if (email !== r.email && !(r.outreach_emails || []).includes(email)) {
      tally.outreach++;
      if (APPLY) {
        await sb.from('clinics').update({
          outreach_emails: [...(r.outreach_emails || []), email].slice(0, 5),
          outreach_email_sources: { ...(r.outreach_email_sources || {}), [email]: { url: f.source_url || null, type: f.source_type || null } },
        }).eq('id', r.id);
      }
    } else tally.skipped++;
  }
  console.log(tally, APPLY ? 'saved' : 'dry run (add --apply)');
})().catch((e) => { console.error(e); process.exit(1); });
