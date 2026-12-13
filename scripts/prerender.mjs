// Runs after the two Vite builds (see package.json). For every page of the
// catalogue it writes dist/<page>/index.html with the page already drawn and
// its own title, description, canonical link, sharing tags and structured
// data, so the site works as plain files on any static host and every page is
// readable by search engines and link previews. Also writes 404.html,
// sitemap.xml and robots.txt.

import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SSR = join(ROOT, '.ssr');

const template = await readFile(join(DIST, 'index.html'), 'utf8');
const { render, routes, SITE_URL } = await import(pathToFileURL(join(SSR, 'entry-server.js')).href);

if (/localhost/.test(SITE_URL)) {
  console.warn(
    `\n  [prerender] VITE_SITE_URL is not set: canonical links, sharing tags and the sitemap use ${SITE_URL}.` +
      '\n  Build with VITE_SITE_URL=https://your-domain for the live site (see README.md).\n',
  );
}

function page(url) {
  const { html, head } = render(url);
  if (!head) throw new Error(`No page tags for ${url}`);
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
}

let count = 0;
for (const url of routes) {
  const file = url === '/' ? join(DIST, 'index.html') : join(DIST, url, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(url));
  count += 1;
}
await writeFile(join(DIST, '404.html'), page('/404/'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(join(DIST, 'sitemap.xml'), sitemap);
await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(SSR, { recursive: true, force: true });
console.log(`  [prerender] ${count} pages, 404.html, sitemap.xml and robots.txt written to dist/`);
