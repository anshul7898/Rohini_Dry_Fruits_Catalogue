// Build-time only: draws one page to HTML for scripts/prerender.mjs.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { HeadContext, headHtml } from './seo/head';
import { products, categories } from './data/catalog';
import { SITE_URL, ROUTER_BASENAME } from './config/site';
import { STATIC_PAGES, categoryPath, productPath } from './utils/paths';

export function render(url) {
  let head = null;
  const html = renderToString(
    <StrictMode>
      <HeadContext.Provider value={(h) => (head = h)}>
        <StaticRouter basename={ROUTER_BASENAME} location={`${ROUTER_BASENAME}${url}`}>
          <App />
        </StaticRouter>
      </HeadContext.Provider>
    </StrictMode>,
  );
  return { html, head: head ? headHtml(head) : '' };
}

/** Every page of the catalogue, for the build and the sitemap. */
export const routes = [
  ...STATIC_PAGES,
  ...categories.map((c) => categoryPath(c.slug)),
  ...products.map((p) => productPath(p.slug)),
];

export { SITE_URL };
