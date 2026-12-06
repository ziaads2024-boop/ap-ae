const fs = require('fs');
const path = require('path');

const buildDir = path.join(process.cwd(), '.next', 'server', 'pages');
const siteUrl = 'https://www.appointpanda.ae';

const requiredPages = [
  { file: 'index.html', label: '/' },
  { file: 'blog.html', label: '/blog/' },
  { file: 'services.html', label: '/services/' },
  { file: 'about.html', label: '/about/' },
  { file: 'faq.html', label: '/faq/' },
  { file: 'dubai.html', label: '/dubai/' },
  { file: 'dubai/downtown-dubai.html', label: '/dubai/downtown-dubai/' },
  { file: 'dubai/services/invisalign.html', label: '/dubai/services/invisalign/' },
  { file: 'dubai/services/pediatric-dentistry.html', label: '/dubai/services/pediatric-dentistry/' },
  { file: 'dubai/services/root-canal.html', label: '/dubai/services/root-canal/' },
];

function extractNextRootText(html) {
  const nextRootMatch = html.match(/<div id="__next">([\s\S]*?)<\/div><script/m);
  if (!nextRootMatch) {
    return '';
  }

  return nextRootMatch[1]
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkIndexablePage(html, label) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1] || '';
  const tags = [...head.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value])),
  );
  const canonicals = tags.filter((tag) => tag.rel === 'canonical');
  const descriptions = tags.filter((tag) => tag.name === 'description');
  const noindex = tags.some((tag) => ['robots', 'googlebot'].includes(tag.name) && /\bnoindex\b/i.test(tag.content || ''));
  const titleCount = [...head.matchAll(/<title\b[^>]*>[^<]+<\/title>/gi)].length;
  const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length;

  if (canonicals.length !== 1 || canonicals[0].href !== `${siteUrl}${label}`) {
    throw new Error(`Expected a single canonical at ${siteUrl}${label}`);
  }
  if (titleCount !== 1 || h1Count !== 1 || descriptions.length !== 1 || !descriptions[0].content?.trim()) {
    throw new Error(`Expected one title, one H1 and one non-empty meta description for ${label}`);
  }
  if (noindex) {
    throw new Error(`Unexpected noindex directive for ${label}`);
  }

  for (const [, json] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(json);
    } catch (cause) {
      throw new Error(`Invalid JSON-LD for ${label}`, { cause });
    }
  }
}

function assertReadableHtml(filePath, label) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing built HTML file for ${label}: ${filePath}`);
  }

  const html = fs.readFileSync(filePath, 'utf8');
  const text = extractNextRootText(html);
  checkIndexablePage(html, label);

  if (text.length < 200) {
    throw new Error(`Built HTML for ${label} is too thin (${text.length} chars inside #__next)`);
  }

  if (/^loading\.{0,3}$/i.test(text)) {
    throw new Error(`Built HTML for ${label} only contains a loading shell`);
  }
}

for (const page of requiredPages) {
  assertReadableHtml(path.join(buildDir, page.file), page.label);
}

console.log('[audit-built-html] Verified HTML, indexing signals and JSON-LD on sampled public pages.');
