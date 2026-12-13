// Structured data (schema.org) for search engines.

import {
  ADDRESS_PARTS,
  INSTAGRAM_URL,
  MAIN_PHONE,
  MAPS_URL,
  PRIMARY_EMAIL,
  SITE_NAME,
  SITE_URL,
} from '../config/site';
import { absoluteUrl } from './head';
import { categoryPath, productPath } from '../utils/paths';

const ORG_ID = `${SITE_URL}/#organization`;
const abs = (url) => (/^https?:\/\//.test(url) ? url : `${SITE_URL}${url}`);

export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE_NAME,
        alternateName: 'Rohini Traders',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/apple-touch-icon.png`,
        email: PRIMARY_EMAIL,
        telephone: MAIN_PHONE,
        sameAs: [INSTAGRAM_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: `${SITE_NAME} Catalogue`,
        url: `${SITE_URL}/`,
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-IN',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/products/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Store',
        '@id': `${SITE_URL}/#store`,
        name: 'Rohini Traders (Rohini Dry Fruits)',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-image.png`,
        telephone: MAIN_PHONE,
        email: PRIMARY_EMAIL,
        foundingDate: '1991',
        parentOrganization: { '@id': ORG_ID },
        address: {
          '@type': 'PostalAddress',
          streetAddress: ADDRESS_PARTS.street,
          addressLocality: ADDRESS_PARTS.city,
          addressRegion: ADDRESS_PARTS.region,
          postalCode: ADDRESS_PARTS.postalCode,
          addressCountry: ADDRESS_PARTS.country,
        },
        hasMap: MAPS_URL,
      },
    ],
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product) {
  const prices = product.packs.map((p) => p.price).filter((n) => n != null);
  const data = {
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.id,
    url: absoluteUrl(productPath(product.slug)),
    image: (product.images.length ? product.images.map((i) => i.url) : [product.image]).map(abs),
    brand: { '@type': 'Brand', name: product.brand },
    category: product.categoryName,
  };
  if (prices.length) {
    // Sold in the shop, not online.
    data.offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      availability: 'https://schema.org/InStoreOnly',
      seller: { '@id': ORG_ID },
    };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      data,
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: product.categoryName, path: categoryPath(product.categorySlug) },
        { name: product.name, path: productPath(product.slug) },
      ]),
    ],
  };
}

export function listJsonLd({ name, path, items, crumbs }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name,
        url: absoluteUrl(path),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: items.length,
          itemListElement: items.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(productPath(p.slug)),
            name: p.name,
          })),
        },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}
