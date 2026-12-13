import { createContext } from 'react';
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from '../config/site';

// The page's title, description, canonical address, sharing tags and
// structured data. At build time (scripts/prerender.mjs) the tags go into
// each page's HTML; in the browser they are kept in step as pages change.

export const HeadContext = createContext(null);

export const canonicalPath = (path) => {
  const clean = `/${String(path || '/').replace(/^\/+|\/+$/g, '')}`;
  return clean === '/' ? '/' : `${clean}/`;
};
export const absoluteUrl = (path) => `${SITE_URL}${canonicalPath(path)}`;
const absoluteAsset = (url) => (/^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`);

export function buildHead({ title, description, path = '/', image, imageAlt, type = 'website', jsonLd, noindex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Product Catalogue: Dry Fruits, Nuts & Spices, Nagpur`;
  return {
    title: fullTitle,
    description: description || DEFAULT_DESCRIPTION,
    canonical: absoluteUrl(path),
    image: absoluteAsset(image || '/og-image.png'),
    imageAlt: imageAlt || 'Rohini Dry Fruits - Premium Quality, Farm Fresh, Pure Taste',
    type,
    jsonLd: jsonLd || null,
    noindex,
  };
}

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function tagList(head) {
  const meta = (attr, key, content) => ({ tag: 'meta', attrs: { [attr]: key, content } });
  const list = [
    meta('name', 'description', head.description),
    { tag: 'link', attrs: { rel: 'canonical', href: head.canonical } },
    meta('property', 'og:type', head.type),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:title', head.title),
    meta('property', 'og:description', head.description),
    meta('property', 'og:url', head.canonical),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:image', head.image),
    meta('property', 'og:image:alt', head.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', head.title),
    meta('name', 'twitter:description', head.description),
    meta('name', 'twitter:image', head.image),
  ];
  if (head.noindex) list.push(meta('name', 'robots', 'noindex'));
  return list;
}

/** The head tags as HTML, for the prerendered pages. */
export function headHtml(head) {
  const tags = tagList(head)
    .map(({ tag, attrs }) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} data-seo />`)
    .join('\n    ');
  const ld = head.jsonLd
    ? `\n    <script type="application/ld+json" data-seo>${JSON.stringify(head.jsonLd).replace(/</g, '\\u003c')}</script>`
    : '';
  return `<title>${esc(head.title)}</title>\n    ${tags}${ld}`;
}

export function applyHead(head) {
  document.title = head.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  for (const { tag, attrs } of tagList(head)) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.setAttribute('data-seo', '');
    document.head.appendChild(el);
  }
  if (head.jsonLd) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.setAttribute('data-seo', '');
    s.textContent = JSON.stringify(head.jsonLd);
    document.head.appendChild(s);
  }
}
