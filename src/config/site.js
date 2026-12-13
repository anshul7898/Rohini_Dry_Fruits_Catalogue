// Shop-wide settings for the catalogue. Plain data: also read by
// scripts/prerender.mjs at build time.

// The address the catalogue is published at, with no trailing slash. Set
// VITE_SITE_URL when building (see README.md); canonical links, sharing
// previews and the sitemap are built from it.
const envUrl =
  typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_SITE_URL : undefined;
export const SITE_URL = String(envUrl || 'http://localhost:4173').replace(/\/+$/, '');

export const SITE_NAME = 'Rohini Dry Fruits';
export const BUSINESS_NAME = 'Rohini Traders';
export const FOUNDED_YEAR = 1991;
export const TAGLINE = 'Premium Quality · Farm Fresh · Pure Taste';

export const DEFAULT_TITLE = 'Rohini Dry Fruits | Product Catalogue: Dry Fruits, Nuts & Spices, Nagpur';
export const DEFAULT_DESCRIPTION =
  'Browse the Rohini Dry Fruits catalogue: premium dry fruits, nuts, seeds, whole spices and wellness staples from Rohini Traders, Nagpur. Trusted since 1991.';

export const PRIMARY_EMAIL = 'rohinidryfruits1@gmail.com';
export const MAIN_PHONE = '+91-7437999555';
export const MAIN_PHONE_TEL = '+917437999555';
export const PHONES = [
  { label: 'Ishwardas', number: '+91-9834025945', tel: '+919834025945' },
  { label: 'Bharat', number: '+91-7437999555', tel: '+917437999555' },
  { label: 'Mobile', number: '+91-9422807687', tel: '+919422807687' },
  { label: 'Landline', number: '0712-2769792', tel: '+917122769792' },
];

export const ADDRESS =
  'Rohini Traders, near Chhotelal Halwai, Maskasath, Itwari, Nagpur, Maharashtra 440002';
export const ADDRESS_PARTS = {
  street: 'Near Chhotelal Halwai, Maskasath, Itwari',
  city: 'Nagpur',
  region: 'Maharashtra',
  postalCode: '440002',
  country: 'IN',
};

const MAPS_QUERY = 'Rohini Traders, Maskasath, Itwari, Nagpur, Maharashtra 440002';
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`;
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`;
export const INSTAGRAM_URL = 'https://www.instagram.com/rohini_traders';

export const WHATSAPP_NUMBER = '917437999555';
export const whatsappUrl = (message = 'Hi! I have a question about Rohini Dry Fruits.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Shown wherever a price is. Prices in this catalogue are for information.
export const PRICE_NOTE =
  'Prices are indicative and may change. Please contact the shop for current prices and availability.';

/**
 * Where the site is served from: '' at the root of a domain, or '/name' when
 * it lives in a folder (GitHub Pages project sites). Set with VITE_BASE when
 * building (see README.md).
 */
export const ROUTER_BASENAME = String(
  typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL || '/' : '/',
).replace(/\/+$/, '');
