// Web addresses of the catalogue's pages. Every page ends in "/": each one is
// a folder with its own index.html in the built site.

export const productPath = (slug) => `/products/${encodeURIComponent(slug)}/`;
export const categoryPath = (slug) => `/categories/${encodeURIComponent(slug)}/`;

export const STATIC_PAGES = ['/', '/products/', '/about/', '/contact/', '/privacy-policy/', '/terms-and-conditions/'];

/** Plain left click with no modifier: handled inside the page. */
export function isPlainClick(e) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
