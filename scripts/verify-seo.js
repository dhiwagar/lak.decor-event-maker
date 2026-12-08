import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const rootDir = path.resolve(__dirname, '..');

console.log('=== lakdecors and events SEO VERIFICATION SUITE ===\n');

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${message}`);
    failCount++;
  }
}

// 1. Verify robots.txt
const robotsPath = path.join(distDir, 'robots.txt');
assert(fs.existsSync(robotsPath), 'dist/robots.txt exists');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf-8');
  assert(robots.includes('User-agent: *'), 'robots.txt specifies User-agent: *');
  assert(robots.includes('Sitemap: https://www.lakdecor.com/sitemap.xml'), 'robots.txt specifies correct sitemap URL');
  assert(robots.includes('google499fb3e8a1e16a57.html'), 'robots.txt allows Google verification file');
}

// 2. Verify seo-routes.json & sitemap.xml parity
const seoRoutesPath = path.join(distDir, 'seo-routes.json');
assert(fs.existsSync(seoRoutesPath), 'dist/seo-routes.json exists');
const seoRoutes = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8'));

const sitemapPath = path.join(distDir, 'sitemap.xml');
assert(fs.existsSync(sitemapPath), 'dist/sitemap.xml exists');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
  assert(sitemap.startsWith('<?xml'), 'sitemap.xml has valid XML declaration');

  const expectedSitemapUrls = seoRoutes
    .filter((r) => !r.noindex && r.canonical === r.path)
    .map((r) => `https://www.lakdecor.com${r.canonical}`);

  const sitemapLocs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert(
    sitemapLocs.length === expectedSitemapUrls.length,
    `sitemap.xml contains exact ${sitemapLocs.length} canonical indexable URLs (expected ${expectedSitemapUrls.length})`
  );

  for (const url of expectedSitemapUrls) {
    assert(sitemapLocs.includes(url), `sitemap.xml includes ${url}`);
  }
  assert(!sitemap.includes('/testimonials'), 'sitemap.xml excludes noindex /testimonials');
  assert(!sitemap.includes('/wedding-decorators-pondicherry'), 'sitemap.xml excludes consolidated alias /wedding-decorators-pondicherry');
}

// 3. Verify vercel.json clean static config (no blanket SPA soft-404 rewrite)
const vercelConfigPath = path.join(rootDir, 'vercel.json');
assert(fs.existsSync(vercelConfigPath), 'vercel.json exists');
if (fs.existsSync(vercelConfigPath)) {
  const vercel = JSON.parse(fs.readFileSync(vercelConfigPath, 'utf-8'));
  assert(vercel.cleanUrls === true, 'vercel.json enables cleanUrls');
  assert(vercel.trailingSlash === false, 'vercel.json sets trailingSlash: false');
  assert(!vercel.rewrites, 'vercel.json has no blanket SPA rewrite causing soft-404s');
}

// 4. Verify Google verification file & 404.html
const gscPath = path.join(distDir, 'google499fb3e8a1e16a57.html');
assert(fs.existsSync(gscPath), 'dist/google499fb3e8a1e16a57.html exists');

const notFoundPath = path.join(distDir, '404.html');
assert(fs.existsSync(notFoundPath), 'dist/404.html exists');
if (fs.existsSync(notFoundPath)) {
  const nf = fs.readFileSync(notFoundPath, 'utf-8');
  assert(nf.includes('noindex, nofollow'), '404.html sets robots noindex, nofollow');
  assert(nf.includes('Page Not Found'), '404.html renders Page Not Found content');
}

// 5. Verify all SSR routes have real React HTML (no genericShell), exact canonicals, valid meta descriptions, and schema
for (const route of seoRoutes) {
  const slug = route.path.replace(/^\//, '');
  const filePath = slug ? path.join(distDir, `${slug}.html`) : path.join(distDir, 'index.html');
  assert(fs.existsSync(filePath), `Pre-rendered HTML exists for ${route.path}`);
  if (!fs.existsSync(filePath)) continue;

  const html = fs.readFileSync(filePath, 'utf-8');
  assert(!html.includes('static-prerender-shell'), `${route.path} renders real React SSR tree (no generic shell)`);
  assert(html.includes(`rel="canonical" href="https://www.lakdecor.com${route.canonical}"`), `${route.path} has exact canonical https://www.lakdecor.com${route.canonical}`);
  assert(html.includes('id="static-schema-graph"'), `${route.path} has JSON-LD schema`);
  assert(html.includes('<h1'), `${route.path} has crawlable <h1>`);
  assert(html.includes('+91 95972 65450'), `${route.path} has contact phone`);

  if (route.noindex) {
    assert(html.includes('content="noindex, nofollow"'), `${route.path} has noindex directive`);
  } else {
    assert(html.includes('content="index, follow'), `${route.path} is indexable`);
  }

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i);
  if (descMatch) {
    const decodedDesc = descMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    const descLen = decodedDesc.length;
    assert(descLen >= 50 && descLen <= 160, `${route.path} meta description length (${descLen} chars) is within 50-160 range`);
  }
}

// 6. Verify all 18 user-requested SEO keywords exist in prerendered visible HTML
const allHtml = seoRoutes
  .map((r) => {
    const slug = r.path.replace(/^\//, '');
    const p = slug ? path.join(distDir, `${slug}.html`) : path.join(distDir, 'index.html');
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8').toLowerCase() : '';
  })
  .join('\n');

const targetKeywords18 = [
  'wedding management in pondicherry',
  'wedding planner in pondicherry',
  'wedding decoration in pondicherry',
  'marriage decoration in pondicherry',
  'kalyana decoration pondicherry',
  'wedding decorators in puducherry',
  'best wedding planner pondicherry',
  'wedding event management in pondicherry',
  'wedding event management pondicherry',
  'wedding stage decoration pondicherry',
  'reception decoration pondicherry',
  'engagement decoration pondicherry',
  'mandap decoration pondicherry',
  'floral wedding decoration pondicherry',
  'south indian wedding planner pondicherry',
  'luxury wedding decoration pondicherry',
  'traditional marriage decoration pondicherry',
  'birthday event management pondicherry',
  'corporate event management pondicherry',
];

for (const kw of targetKeywords18) {
  assert(allHtml.includes(kw), `Target keyword indexed in built HTML: "${kw}"`);
}

// 6b. Dedicated Wedding Management & Wedding Event Management in Pondicherry page checks
for (const slugCheck of [
  { file: 'wedding-management-in-pondicherry.html', h1: 'Wedding Management in Pondicherry' },
  { file: 'wedding-event-management-in-pondicherry.html', h1: 'Wedding Event Management in Pondicherry' },
]) {
  const pageHtmlPath = path.join(distDir, slugCheck.file);
  assert(fs.existsSync(pageHtmlPath), `dist/${slugCheck.file} exists`);
  if (fs.existsSync(pageHtmlPath)) {
    const pageHtml = fs.readFileSync(pageHtmlPath, 'utf-8');
    const h1Raw = pageHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
    const h1Text = h1Raw.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    assert(h1Text === slugCheck.h1, `${slugCheck.file} has exact H1 ("${h1Text}")`);
    assert(pageHtml.includes('"@type": "Service"'), `${slugCheck.file} has Service JSON-LD`);
    assert(pageHtml.includes('"@type": "FAQPage"'), `${slugCheck.file} has FAQPage JSON-LD`);
  }
}

// 7. Verify Favicons
for (const fav of ['favicon.ico', 'favicon.svg', 'favicon-32x32.png', 'favicon-16x16.png', 'apple-touch-icon.png', 'favicon-512.png', 'site.webmanifest']) {
  assert(fs.existsSync(path.join(distDir, fav)), `dist/${fav} exists`);
}

console.log(`\n========================================`);
console.log(`TOTAL TESTS: ${passCount + failCount}`);
console.log(`PASSED: ${passCount}`);
console.log(`FAILED: ${failCount}`);
console.log(`========================================\n`);

if (failCount > 0) {
  process.exit(1);
}
