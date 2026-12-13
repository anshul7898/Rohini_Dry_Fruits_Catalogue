// Reads the static data (products.js, categories.js) into the shape the pages
// use. Nothing here calls a server: every product is in the built site.

import { products as rawProducts } from './products';
import { categories, categoryBySlug } from './categories';
import defaultImage from '../assets/site/default-product.webp';

export { categories, categoryBySlug, defaultImage };

// Every photo in src/assets/products/, by file name -> its built URL.
const PHOTO_URLS = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/products/*.{webp,jpg,jpeg,png,avif}', {
      eager: true,
      import: 'default',
    }),
  ).map(([path, url]) => [path.split('/').pop(), url]),
);

export function photoUrl(file) {
  return (file && PHOTO_URLS[file]) || '';
}

// The small copy of a photo for cards ("x-card.webp" beside "x.webp").
function cardFile(file) {
  return file.replace(/(\.[a-z0-9]+)$/i, '-card$1');
}

// Used when a product leaves the field out.
const FAMILY_DEFAULTS = {
  nuts: {
    highlights: ['Hand-sorted and batch checked', 'No added preservatives', 'Packed fresh in Nagpur'],
    storage:
      'Store in an airtight container in a cool, dry place, away from sunlight. In hot or humid weather, keep it in the refrigerator after opening.',
  },
  'dry-fruits': {
    highlights: ['Hand-sorted and batch checked', 'No added preservatives', 'Packed fresh in Nagpur'],
    storage:
      'Store in an airtight container in a cool, dry place. In hot or humid weather, keep it in the refrigerator after opening.',
  },
  seeds: {
    highlights: ['Cleaned and batch checked', 'No added preservatives', 'Packed fresh in Nagpur'],
    storage: 'Store in an airtight container in a cool, dry place, away from sunlight and moisture.',
  },
  mixes: {
    highlights: ['A ready blend', 'Hand-sorted ingredients', 'Packed fresh in Nagpur'],
    storage: 'Store in an airtight container in a cool, dry place. Use soon after opening for the best crunch.',
  },
  chocolates: {
    highlights: ['Made with dry fruits', 'Popular for gifting'],
    storage: 'Store in a cool, dry place away from sunlight. In hot weather, keep it in the refrigerator.',
  },
  spices: {
    highlights: ['Strong natural aroma', 'Cleaned and batch checked', 'Sabut garam masala specialists since 1991'],
    storage: 'Store in an airtight container away from heat, light and moisture. Use a dry spoon.',
  },
  health: {
    highlights: ['Everyday wellness staple', 'Batch checked', 'From a Nagpur shop trusted since 1991'],
    storage: 'Store in a cool, dry place away from sunlight. Close the pack well after each use.',
  },
  'recipe-essentials': {
    highlights: ['Kitchen essential', 'Batch checked', 'From a Nagpur shop trusted since 1991'],
    storage: 'Store in an airtight container in a cool, dry place, away from moisture.',
  },
};

export const NUTRITION_ROWS = [
  { key: 'energy_kcal', label: 'Energy', unit: 'kcal' },
  { key: 'protein_g', label: 'Protein', unit: 'g' },
  { key: 'fat_g', label: 'Total Fat', unit: 'g' },
  { key: 'carbs_g', label: 'Carbohydrates', unit: 'g' },
  { key: 'fibre_g', label: 'Dietary Fibre', unit: 'g' },
  { key: 'sugars_g', label: 'Sugars', unit: 'g' },
];

const DEFAULT_NUTRITION_NOTE =
  'Typical values per 100 g (USDA FoodData Central). Actual values vary from batch to batch.';

const IMAGE_LABELS = ['Display', 'Pack front', 'Back', 'Nutrition', 'More'];

function buildProduct(p) {
  const category = categoryBySlug[p.category] || null;
  const defaults = FAMILY_DEFAULTS[p.category] || {};
  const packs = (p.packs || [])
    .filter((pack) => pack && pack.size)
    .map((pack) => ({
      size: String(pack.size),
      price: Number(pack.price) > 0 ? Number(pack.price) : null,
      mrp: Number(pack.mrp) > Number(pack.price) ? Number(pack.mrp) : null,
    }));
  const prices = packs.map((pack) => pack.price).filter((n) => n != null);
  const files = (p.images || []).filter((f) => PHOTO_URLS[f]);
  const images = files.map((file, i) => ({
    key: `${i}-${file}`,
    url: PHOTO_URLS[file],
    label: IMAGE_LABELS[Math.min(i, IMAGE_LABELS.length - 1)],
  }));
  const firstFile = files[0];
  const nutrition = p.nutrition && Object.keys(p.nutrition).length ? p.nutrition : null;
  const tags = Array.from(new Set((p.tags || []).filter(Boolean)));
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    brand: p.brand || 'Rohini Dry Fruits',
    categorySlug: p.category,
    categoryName: category?.name || '',
    images,
    image: images[0]?.url || defaultImage,
    cardImage: (firstFile && (PHOTO_URLS[cardFile(firstFile)] || PHOTO_URLS[firstFile])) || defaultImage,
    hasPhoto: images.length > 0,
    packs,
    minPrice: prices.length ? Math.min(...prices) : null,
    badge: p.badge || null,
    tags,
    featured: !!p.featured,
    description: p.description || category?.description || '',
    highlights: p.highlights?.length ? p.highlights : defaults.highlights || [],
    specifications: p.specifications || [],
    ingredients: p.ingredients || '',
    nutrition,
    nutritionNote: nutrition ? p.nutritionNote || DEFAULT_NUTRITION_NOTE : '',
    storage: p.storage || defaults.storage || '',
    addedOn: p.addedOn || '',
  };
}

export const products = rawProducts.map(buildProduct);
export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p]));

export function productsIn(categorySlug) {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export const categoryCounts = Object.fromEntries(
  categories.map((c) => [c.slug, productsIn(c.slug).length]),
);

export function categoryImage(category) {
  if (category.image && PHOTO_URLS[category.image]) return PHOTO_URLS[category.image];
  const withPhoto = productsIn(category.slug).find((p) => p.hasPhoto);
  return withPhoto ? withPhoto.cardImage : defaultImage;
}

/** The standard specification rows, then the product's own. */
export function specificationRows(product) {
  const rows = [
    { label: 'Brand', value: product.brand },
    { label: 'Category', value: product.categoryName },
    { label: 'Pack sizes', value: product.packs.map((p) => p.size).join(', ') || 'Ask the shop' },
    { label: 'Product code', value: product.id },
  ];
  for (const row of product.specifications) {
    if (!row?.label) continue;
    const i = rows.findIndex((r) => r.label.toLowerCase() === String(row.label).toLowerCase());
    if (i >= 0) rows[i] = row;
    else rows.push(row);
  }
  return rows.filter((r) => r.value);
}

/** Up to `limit` other products: same family first, then ones sharing a tag. */
export function relatedProducts(product, limit = 8) {
  const same = products.filter((p) => p.slug !== product.slug && p.categorySlug === product.categorySlug);
  const tagSet = new Set(product.tags.map(tagKey));
  const byTag = products.filter(
    (p) => p.categorySlug !== product.categorySlug && p.tags.some((t) => tagSet.has(tagKey(t))),
  );
  const photoFirst = (list) => [...list.filter((p) => p.hasPhoto), ...list.filter((p) => !p.hasPhoto)];
  return [...photoFirst(same), ...photoFirst(byTag)].slice(0, limit);
}

export function tagKey(tag) {
  return String(tag || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

// Quick filters in the sidebar, as on the shop website.
export const QUICK_PICKS = [
  { label: 'Best Sellers', value: 'Best Seller' },
  { label: 'Premium Picks', value: 'Premium' },
  { label: 'Protein Rich', value: 'Protein Rich' },
  { label: 'Giftable', value: 'Gift Box' },
];

/** Every tag (and badge) in use, most used first. */
export const ALL_TAGS = (() => {
  const counts = new Map();
  for (const p of products) {
    for (const t of new Set([p.badge, ...p.tags].filter(Boolean).map(tagKey))) {
      counts.set(t, (counts.get(t) || 0) + 1);
    }
  }
  const label = new Map();
  for (const p of products) for (const t of [p.badge, ...p.tags].filter(Boolean)) if (!label.has(tagKey(t))) label.set(tagKey(t), t);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([k]) => label.get(k));
})();

function hasTag(p, tag) {
  const key = tagKey(tag);
  return tagKey(p.badge) === key || p.tags.some((t) => tagKey(t) === key);
}

function normalise(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Every word of the query must appear in the product's name, family, tags or description. */
export function matchesSearch(product, query) {
  const words = normalise(query).split(' ').filter(Boolean);
  if (!words.length) return true;
  const hay = normalise(
    [product.name, product.categoryName, product.brand, product.badge, ...product.tags, product.description].join(' '),
  );
  return words.every((w) => hay.includes(w));
}

export const SORTS = [
  { value: 'default', label: 'Featured' },
  { value: 'name_asc', label: 'Name A–Z' },
  { value: 'name_desc', label: 'Name Z–A' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

/**
 * The first pack of a product whose price is inside a price filter, or null.
 * With no price filter it is the first pack.
 */
export function packInRange(product, minPrice = '', maxPrice = '') {
  const min = minPrice === '' ? null : Number(minPrice);
  const max = maxPrice === '' ? null : Number(maxPrice);
  if (min == null && max == null) return product.packs[0] || null;
  return (
    product.packs.find(
      (pack) => pack.price != null && (min == null || pack.price >= min) && (max == null || pack.price <= max),
    ) || null
  );
}

/**
 * The list a catalogue view shows.
 *   filters: { search, category, tag, minPrice, maxPrice, sort }
 * A product is in a price range when any of its packs is.
 */
export function filterProducts(list, { search = '', category = '', tag = '', minPrice = '', maxPrice = '', sort = 'default' } = {}) {
  const priced = minPrice !== '' || maxPrice !== '';
  const out = list.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (tag && !hasTag(p, tag)) return false;
    if (search && !matchesSearch(p, search)) return false;
    if (priced && !packInRange(p, minPrice, maxPrice)) return false;
    return true;
  });
  const byName = (a, b) => a.name.localeCompare(b.name);
  const priceOf = (p) => (p.minPrice == null ? Infinity : p.minPrice);
  switch (sort) {
    case 'name_asc':
      return out.sort(byName);
    case 'name_desc':
      return out.sort((a, b) => byName(b, a));
    case 'newest':
      return out.sort((a, b) => b.addedOn.localeCompare(a.addedOn) || byName(a, b));
    case 'price_asc':
      return out.sort((a, b) => priceOf(a) - priceOf(b) || byName(a, b));
    case 'price_desc':
      return out.sort((a, b) => (b.minPrice ?? -1) - (a.minPrice ?? -1) || byName(a, b));
    default:
      // Featured: products with a photo first, then featured ones, in catalogue order.
      return out
        .map((p, i) => ({ p, i }))
        .sort((a, b) => Number(b.p.hasPhoto) - Number(a.p.hasPhoto) || Number(b.p.featured) - Number(a.p.featured) || a.i - b.i)
        .map(({ p }) => p);
  }
}

export function formatRupees(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '-';
  const whole = Math.abs(n - Math.round(n)) < 0.005;
  return `₹${n.toLocaleString('en-IN', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function percentOff(price, mrp) {
  if (!(Number(mrp) > Number(price)) || !(Number(price) > 0)) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
