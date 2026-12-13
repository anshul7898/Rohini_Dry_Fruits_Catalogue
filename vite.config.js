import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run preview` answers like a static host: a page's folder serves its
// index.html, and any address the site does not have gets 404.html with a
// 404 status (by default Vite would send the home page instead).
function staticHostPreview() {
  return {
    name: 'catalogue-static-preview',
    configurePreviewServer(server) {
      const dist = server.config.build.outDir;
      const base = server.config.base.replace(/\/+$/, '');
      server.middlewares.use((req, res, next) => {
        const full = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        if (base && full !== base && !full.startsWith(`${base}/`)) return next();
        const path = base ? full.slice(base.length) || '/' : full;
        const file = join(dist, path);
        const isFile = existsSync(file) && statSync(file).isFile();
        const isPage = existsSync(join(file, 'index.html'));
        if (isFile) return next();
        if (isPage && !path.endsWith('/')) {
          res.statusCode = 301;
          res.setHeader('Location', `${base}${path}/${req.url.slice(req.url.indexOf(full) + full.length)}`);
          return res.end();
        }
        if (isPage) return next();
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(readFileSync(join(dist, '404.html')));
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  // '/' for a domain root; '/<repository>/' for a GitHub Pages project site.
  base: process.env.VITE_BASE || '/',
  plugins: [react(), staticHostPreview()],
  define: {
    // The year in the footer and "years of trust", fixed when the site is built
    // so the built pages and the browser always agree.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
});
