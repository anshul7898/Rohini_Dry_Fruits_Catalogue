// The product families of the catalogue, in the order the shop shows them.
//
//   slug         the web address: /categories/<slug>/
//   name         shown on the page
//   emoji        shown in the Shop Categories menu (as on the shop website)
//   description  one line, shown on category cards and in search results
//   intro        a short paragraph at the top of the category page
//   image        a photo file in src/assets/products/ (optional)
//
// A product joins a family through its `category` field (the family's slug).

export const categories = [
  {
    slug: 'nuts',
    name: 'Nuts',
    emoji: '🥜',
    description: 'Cashews, almonds, pistachios, walnuts and premium specialty nuts.',
    intro:
      'Hand-sorted cashews, almonds, pistachios and walnuts, with specialty nuts such as macadamia, pecan and chilgoza. Packed fresh in Nagpur.',
    image: 'badam-card.webp',
  },
  {
    slug: 'dry-fruits',
    name: 'Dry Fruits',
    emoji: '🍇',
    description: 'Naturally sweet dried fruit for snacking, gifting and baking.',
    intro:
      'Raisins, apricots, figs, dates and dried berries, picked for clean flavour and natural sweetness.',
    image: 'jardaloo-card.webp',
  },
  {
    slug: 'seeds',
    name: 'Seeds',
    emoji: '🌱',
    description: 'Pumpkin, sunflower, chia, flax, sesame and super-seed blends.',
    intro: 'Nutrient-dense seeds for snacking, topping and baking, from pumpkin and sunflower to chia and flax.',
    image: 'pumpkin-seeds-card.webp',
  },
  {
    slug: 'mixes',
    name: 'Mixes',
    emoji: '🥣',
    description: 'Curated mixes for snacking, gifting and high-protein routines.',
    intro: 'Ready mixes of nuts, dry fruits and beans, balanced for taste and crunch.',
    image: 'mixed-dry-fruits-card.webp',
  },
  {
    slug: 'chocolates',
    name: 'Chocolates',
    emoji: '🍫',
    description: 'Chocolate-coated dry fruits and indulgent treats.',
    intro: 'Chocolate treats made with premium dry fruits, popular for gifting.',
  },
  {
    slug: 'spices',
    name: 'Spices',
    emoji: '🌿',
    description: 'Whole spices and garam masala essentials for everyday cooking.',
    intro:
      'Sabut garam masala and everyday whole spices, the range Rohini Traders has supplied to Nagpur kitchens since 1991.',
    image: 'garam-masala-card.webp',
  },
  {
    slug: 'health',
    name: 'Health Products',
    emoji: '❤️',
    description: 'Pantry staples, natural sweeteners and wellness products.',
    intro: 'Honey, jaggery, pink salt, amla and other daily wellness staples.',
    image: 'pink-salt-card.webp',
  },
  {
    slug: 'recipe-essentials',
    name: 'Recipe Essentials',
    emoji: '🍽',
    description: 'Specialty ingredients for cooking, baking and kitchen prep.',
    intro: 'Tamarind, amchoor, baking soda and other ingredients for home cooks and bakers.',
  },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
