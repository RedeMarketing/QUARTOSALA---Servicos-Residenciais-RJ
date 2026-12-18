import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const SITE_URL = 'https://www.quartosalaservicos.com.br';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectMetadataAndHtml(template, appHtml, metadata) {
  let html = template;

  const safeTitle = escapeHtml(metadata.title);
  const safeDesc = escapeHtml(metadata.description);
  const safeRobots = escapeHtml(metadata.robots || 'index, follow');
  const safeOgUrl = escapeHtml(metadata.ogUrl || metadata.canonicalUrl || `${SITE_URL}/`);
  const safeOgImage = escapeHtml(metadata.ogImage || `${SITE_URL}/og-image.png`);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/?>/,
    `<meta name="robots" content="${safeRobots}" />`
  );

  if (metadata.canonicalUrl) {
    const safeCanonical = escapeHtml(metadata.canonicalUrl);
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${safeCanonical}" />`
    );
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '');
  }

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/?>/,
    `<meta property="og:url" content="${safeOgUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/?>/,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/?>/,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );

  if (metadata.jsonLd) {
    html = html.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${JSON.stringify(metadata.jsonLd, null, 2)}\n</script>`
    );
  } else {
    html = html.replace(/\s*<!-- Schema\.org JSON-LD -->\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/, '');
    html = html.replace(/\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return html;
}

function getRoutePriority(routePath) {
  if (routePath === '/') return { priority: '1.0', changefreq: 'daily' };
  if (routePath === '/servicos/' || routePath === '/regioes/' || routePath === '/rj/' || routePath === '/airbnb/') {
    return { priority: '0.9', changefreq: 'weekly' };
  }
  if (
    routePath.startsWith('/servicos/') ||
    routePath.startsWith('/regioes/') ||
    (routePath.startsWith('/rj/') && routePath.split('/').filter(Boolean).length === 2)
  ) {
    return { priority: '0.85', changefreq: 'weekly' };
  }
  return { priority: '0.8', changefreq: 'weekly' };
}

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js not found. Run vite build --ssr first.');
  }

  const publicDir = path.join(rootDir, 'public');
  fs.mkdirSync(publicDir, { recursive: true });

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { renderRoute, getAllStaticRoutes } = await import(pathToFileURL(ssrEntryPath).href);
  const routes = getAllStaticRoutes();

  for (const routePath of routes) {
    const { appHtml, metadata } = renderRoute(routePath);
    const renderedHtml = injectMetadataAndHtml(template, appHtml, metadata);

    if (routePath === '/') {
      fs.writeFileSync(templatePath, renderedHtml, 'utf-8');
    } else {
      const cleanRel = routePath.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf-8');
    }
  }

  // Pre-render dedicated Portuguese 404.html (noindex,nofollow, no canonical to home)
  const notFoundRender = renderRoute('/__not_found_404__/');
  const notFoundHtml = injectMetadataAndHtml(template, notFoundRender.appHtml, notFoundRender.metadata);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate sitemap.xml in both dist/ and public/ (strictly active indexable URLs)
  const today = new Date().toISOString().split('T')[0];
  const urlEntries = routes
    .map((routePath) => {
      const loc = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;
      const { priority, changefreq } = getRoutePriority(routePath);
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate robots.txt in both dist/ and public/
  const robotsTxt = `User-agent: *\nAllow: /\n\n# Production Sitemap\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Remove temporary SSR folder
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] Generated ${routes.length} static SEO HTML pages + 404.html, sitemap.xml (${routes.length} URLs), and robots.txt in dist/ and public/`
  );
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
