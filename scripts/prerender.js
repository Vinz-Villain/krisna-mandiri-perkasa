import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { SEO_CATALOG_CATEGORIES } from '../src/data/catalog.js';

const DIST_DIR = resolve('dist');
const SITE_URL = 'https://www.krisnamandiriperkasa.com';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function routeList() {
  return [
    { path: '/' },
    ...SEO_CATALOG_CATEGORIES.flatMap((category) => [
      { path: `/kategori/${category.slug}/`, category },
      ...category.items.map((product) => ({
        path: `/produk/${product.slug}/`,
        category,
        product,
      })),
    ]),
  ];
}

function updateHead(html, metadata) {
  const title = `<title>${escapeHtml(metadata.title)}</title>`;
  const description = `<meta name="description" content="${escapeHtml(metadata.description)}" />`;
  const canonical = `<link rel="canonical" href="${escapeHtml(`${SITE_URL}${metadata.path}`)}" />`;

  return html
    .replace(/<title>[^]*?<\/title>/i, title)
    .replace(/<meta\s+name="description"[^>]*>/i, description)
    .replace(/<link\s+rel="canonical"[^>]*>/i, canonical);
}

function resolveBuiltAssetUrls(markup, builtAssets) {
  return markup.replace(/\/src\/assets\/([^/"']+)/g, (sourceUrl, sourceName) => {
    const extension = extname(sourceName);
    const stem = basename(sourceName, extension);
    const builtName = builtAssets.find((name) =>
      name === sourceName || (name.startsWith(`${stem}-`) && extname(name) === extension)
    );

    if (!builtName) {
      throw new Error(`Prerendered asset was not found in dist/assets: ${sourceName}`);
    }
    return `/assets/${builtName}`;
  });
}

async function main() {
  const template = await readFile(resolve(DIST_DIR, 'index.html'), 'utf8');
  const builtAssets = await readdir(resolve(DIST_DIR, 'assets'));
  const vite = await createServer({
    configFile: resolve('vite.config.js'),
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const [{ default: App }, { getSeoPageMetadata }] = await Promise.all([
      vite.ssrLoadModule('/src/App.jsx'),
      vite.ssrLoadModule('/src/components/SeoCatalogPages.jsx'),
    ]);
    const routes = routeList();

    for (const route of routes) {
      const markup = resolveBuiltAssetUrls(
        renderToString(createElement(App, { pathname: route.path })),
        builtAssets
      );
      const metadata = route.path === '/'
        ? {
            title: 'Krisna Mandiri Perkasa (KMP) | Sparepart Mesin Industri & Pneumatik',
            description: 'Krisna Mandiri Perkasa (KMP) melayani pengadaan sparepart mesin industri dan komponen pneumatik: air cylinder, solenoid valve, FRL, pressure switch, fitting, serta tubing di Indonesia.',
            path: '/',
          }
        : getSeoPageMetadata(route);
      const pageHtml = updateHead(template, metadata).replace(
        '<div id="root"></div>',
        `<div id="root">${markup}</div>`
      );
      const relativePath = route.path === '/'
        ? 'index.html'
        : `${route.path.replace(/^\/+|\/+$/g, '')}/index.html`;
      const outputPath = resolve(DIST_DIR, relativePath);
      await mkdir(dirname(outputPath), { recursive: true });
      await writeFile(outputPath, pageHtml, 'utf8');
    }

    const sitemapUrls = routes
      .map(({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
      .join('\n');
    const sitemap = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      sitemapUrls,
      '</urlset>',
      '',
    ].join('\n');
    await writeFile(resolve(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
    await writeFile(resolve('public/sitemap.xml'), sitemap, 'utf8');
    console.log(`Prerendered ${routes.length} routes and generated sitemap.xml.`);
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  console.error('Prerender failed:', error);
  process.exitCode = 1;
});
