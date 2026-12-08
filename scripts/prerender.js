import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');

if (!fs.existsSync(distDir)) {
  console.error('Dist directory does not exist. Run vite build first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function escapeAttr(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMeta(html, attr, name, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(
    `<meta\\s+${attr}=["']${name}["']\\s+content=["'][\\s\\S]*?["']\\s*\\/?>`,
    'i'
  );
  const tag = `<meta ${attr}="${name}" content="${escaped}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function buildRouteHtml({ route, appHtml, schemaObj, baseUrl }) {
  const canonicalUrl = `${baseUrl}${route.canonical}`;
  const imageUrl = route.image.startsWith('http') ? route.image : `${baseUrl}${route.image}`;
  const robotsValue = route.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);

  html = replaceMeta(html, 'name', 'description', route.description);
  if (route.keywords) {
    html = replaceMeta(html, 'name', 'keywords', route.keywords);
  }
  html = replaceMeta(html, 'name', 'robots', robotsValue);
  html = replaceMeta(html, 'name', 'googlebot', robotsValue);
  html = replaceMeta(html, 'name', 'bingbot', robotsValue);

  const canonicalTag = `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`;
  if (/rel=["']canonical["']/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/i, canonicalTag);
  } else {
    html = html.replace('</head>', `  ${canonicalTag}\n  </head>`);
  }

  html = replaceMeta(html, 'property', 'og:url', canonicalUrl);
  html = replaceMeta(html, 'property', 'og:title', route.title);
  html = replaceMeta(html, 'property', 'og:description', route.description);
  html = replaceMeta(html, 'property', 'og:image', imageUrl);
  html = replaceMeta(html, 'property', 'og:image:secure_url', imageUrl);
  html = replaceMeta(html, 'property', 'og:image:alt', `${route.title} - lakdecors and events`);

  html = replaceMeta(html, 'name', 'twitter:title', route.title);
  html = replaceMeta(html, 'name', 'twitter:description', route.description);
  html = replaceMeta(html, 'name', 'twitter:image', imageUrl);
  html = replaceMeta(html, 'name', 'twitter:image:alt', `${route.title} - lakdecors and events`);

  const schemaScript = `<script type="application/ld+json" id="static-schema-graph">\n${JSON.stringify(schemaObj, null, 2)}\n    </script>`;
  html = html.replace(
    /<script\s+type=["']application\/ld\+json["']\s+id=["']static-schema-graph["']>[\s\S]*?<\/script>/i,
    schemaScript
  );

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

const vite = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

try {
  const entry = await vite.ssrLoadModule('/src/entry-server.tsx');
  const {
    BASE_URL,
    seoRoutes,
    sitemapRoutes,
    getRouteSeo,
    localSeoPages,
    servicesData,
    getFullSiteGraphSchema,
    getServiceSchema,
    getFaqSchema,
    render,
  } = entry;

  console.log(`SSR pre-rendering ${seoRoutes.length} routes + 404.html...`);

  let generatedCount = 0;

  for (const route of seoRoutes) {
    const appHtml = render(route.path);
    const canonicalUrl = `${BASE_URL}${route.canonical}`;

    const breadcrumbs = [{ name: 'Home', url: `${BASE_URL}/` }];
    if (route.path !== '/') {
      breadcrumbs.push({ name: route.label || route.title.split('|')[0].trim(), url: canonicalUrl });
    }

    const graphSchema = getFullSiteGraphSchema({
      pageTitle: route.title,
      pageDescription: route.description,
      pageUrl: canonicalUrl,
      breadcrumbs,
    });

    // Add Service & FAQPage nodes when applicable
    const localMatch = Object.values(localSeoPages).find((p) => p.path === route.canonical);
    const serviceMatch = servicesData.find((s) => `/services/${s.slug}` === route.path);

    if (localMatch) {
      const svc = getServiceSchema(localMatch.h1, localMatch.metaDescription, localMatch.path, localMatch.heroImage);
      delete svc['@context'];
      graphSchema['@graph'].push(svc);
      if (localMatch.faqs?.length) {
        const faqNode = getFaqSchema(localMatch.faqs);
        delete faqNode['@context'];
        graphSchema['@graph'].push(faqNode);
      }
    } else if (serviceMatch) {
      const svc = getServiceSchema({
        name: `${serviceMatch.title} in Pondicherry`,
        description: serviceMatch.shortDescription,
        url: canonicalUrl,
        image: `${BASE_URL}${serviceMatch.heroImage}`,
        serviceType: serviceMatch.title,
      });
      delete svc['@context'];
      graphSchema['@graph'].push(svc);
      if (serviceMatch.faq?.length) {
        const faqNode = getFaqSchema(serviceMatch.faq);
        delete faqNode['@context'];
        graphSchema['@graph'].push(faqNode);
      }
    }

    const html = buildRouteHtml({
      route,
      appHtml,
      schemaObj: graphSchema,
      baseUrl: BASE_URL,
    });

    const cleanSlug = route.path.replace(/^\//, '');
    if (!cleanSlug) {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    } else {
      const routeDir = path.join(distDir, cleanSlug);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');

      const flatHtmlPath = path.join(distDir, `${cleanSlug}.html`);
      fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
      fs.writeFileSync(flatHtmlPath, html, 'utf-8');
    }

    generatedCount++;
  }

  // Generate 404.html (noindex)
  const notFoundRoute = getRouteSeo('/404');
  const notFoundHtml = buildRouteHtml({
    route: notFoundRoute,
    appHtml: render('/not-a-real-page-404'),
    schemaObj: getFullSiteGraphSchema({
      pageTitle: notFoundRoute.title,
      pageDescription: notFoundRoute.description,
      pageUrl: `${BASE_URL}/404`,
    }),
    baseUrl: BASE_URL,
  });
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Write dist/seo-routes.json for audit-live-seo.js and verify-browser.js
  fs.writeFileSync(
    path.join(distDir, 'seo-routes.json'),
    JSON.stringify(seoRoutes, null, 2),
    'utf-8'
  );

  // Generate clean sitemap.xml containing only indexable primary canonical URLs
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes
    .map((r) => {
      const priority =
        r.path === '/'
          ? '1.0'
          : ['/services', '/gallery', '/contact'].includes(r.path)
            ? '0.95'
            : r.path.endsWith('-pondicherry')
              ? '0.90'
              : r.path.startsWith('/services/')
                ? '0.85'
                : '0.80';
      const changefreq = r.path === '/' ? 'daily' : r.path.endsWith('-pondicherry') ? 'weekly' : 'monthly';
      return `  <url>\n    <loc>${BASE_URL}${r.canonical}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n')}\n</urlset>\n`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  for (const staticFile of ['robots.txt', 'site.webmanifest', 'google499fb3e8a1e16a57.html']) {
    const srcPath = path.join(publicDir, staticFile);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(distDir, staticFile));
    }
  }

  console.log(
    `Successfully SSR-prerendered ${generatedCount} routes + 404.html, and generated sitemap.xml with ${sitemapRoutes.length} canonical URLs!`
  );
} finally {
  await vite.close();
}
