#!/usr/bin/env node
/**
 * Shrink clinic photos stored in Supabase Storage (bucket clinic-assets) so
 * pages load fast and storage egress stays inside the free plan: each image is
 * resized to at most 960 px on its longest side, JPEG quality 70, uploaded next
 * to the original as <name>-960.jpg, and clinics.photos / cover_image_url are
 * pointed at the new file. Originals are kept. Uses macOS `sips` (no npm deps).
 *
 *   node scripts/optimize-clinic-photos.js [--limit n] [--dry]
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { createClient } = require('@supabase/supabase-js');

const args = process.argv.slice(2);
const DRY = args.includes('--dry');
const LIMIT = Number(args[args.indexOf('--limit') + 1]) || Infinity;
const BUCKET = 'clinic-assets';
const MAX = 960;
const QUALITY = 70;
const sb = createClient(process.env.NEXT_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const PUBLIC_PREFIX = `${process.env.NEXT_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ap-photos-'));
const done = new Map(); // original URL -> optimised URL
let savedBytes = 0;

async function optimise(url) {
  if (done.has(url)) return done.get(url);
  if (!url.startsWith(PUBLIC_PREFIX) || /-960\.jpg$/.test(url)) return url;
  const key = decodeURIComponent(url.slice(PUBLIC_PREFIX.length));
  const res = await fetch(url);
  if (!res.ok) return url;
  const buf = Buffer.from(await res.arrayBuffer());
  const src = path.join(tmp, 'in');
  const out = path.join(tmp, 'out.jpg');
  fs.writeFileSync(src, buf);
  try {
    execFileSync('sips', ['-Z', String(MAX), '-s', 'format', 'jpeg', '-s', 'formatOptions', String(QUALITY), src, '--out', out], { stdio: 'ignore' });
  } catch { return url; }
  const small = fs.readFileSync(out);
  if (small.length >= buf.length * 0.9) { done.set(url, url); return url; } // already small
  const newKey = key.replace(/\.[a-z0-9]+$/i, '') + '-960.jpg';
  if (!DRY) {
    const { error } = await sb.storage.from(BUCKET).upload(newKey, small, { contentType: 'image/jpeg', upsert: true, cacheControl: '31536000' });
    if (error) { console.error(newKey, error.message); return url; }
  }
  savedBytes += buf.length - small.length;
  const nu = PUBLIC_PREFIX + newKey.split('/').map(encodeURIComponent).join('/');
  done.set(url, nu);
  return nu;
}

(async () => {
  const rows = [];
  for (let f = 0; ; f += 1000) {
    const { data, error } = await sb.from('clinics').select('id, slug, photos, cover_image_url').eq('is_active', true).range(f, f + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) break;
  }
  const todo = rows.filter((r) => r.cover_image_url || (r.photos || []).length).slice(0, LIMIT);
  console.log(`${todo.length} clinics with photos.`);
  let n = 0;
  for (const r of todo) {
    const photos = [];
    for (const u of r.photos || []) photos.push(await optimise(u));
    const cover = r.cover_image_url ? await optimise(r.cover_image_url) : null;
    const changed = cover !== r.cover_image_url || photos.some((p, i) => p !== r.photos[i]);
    if (changed && !DRY) {
      const { error } = await sb.from('clinics').update({ photos: photos.length ? photos : null, cover_image_url: cover }).eq('id', r.id);
      if (error) console.error(r.slug, error.message);
    }
    if (++n % 50 === 0) console.log(`  ${n}/${todo.length}, saved ${(savedBytes / 1048576).toFixed(1)} MB`);
  }
  console.log(`Done. ${done.size} images processed, ${(savedBytes / 1048576).toFixed(1)} MB smaller${DRY ? ' (dry run)' : ''}.`);
  fs.rmSync(tmp, { recursive: true, force: true });
})().catch((e) => { console.error(e); process.exit(1); });
