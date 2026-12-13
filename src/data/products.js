// The products in the catalogue. This file is the catalogue: edit it to add,
// change or remove a product, then rebuild the site (see README.md).
//
// Each product:
//   id           a unique reference, never reused (RDF-001, RDF-002, ...)
//   slug         its web address: /products/<slug>/  (lower case, a-z 0-9 -)
//   name         the product name
//   category     a family slug from categories.js (nuts, dry-fruits, ...)
//   brand        the brand name
//   images       photo files in src/assets/products/, the first is the main
//                photo. For each photo "x.webp" an optional "x-card.webp"
//                (about 600 px wide) is used on product cards. No photos: the
//                shop's default picture is shown.
//   packs        the pack sizes: size, price and (optional) mrp, in rupees.
//                An mrp above the price is shown struck through. Prices are
//                shown for information only.
//   badge        optional label on the photo: Best Seller, Premium, New, ...
//   tags         short labels, also used by the filters
//   featured     true to show it in the home page favourites
//   description  a sentence or two about the product
//   highlights   optional list of short points (the family's defaults are
//                used when it is left out, see catalog.js)
//   specifications  optional list of { label, value } rows, added to the
//                standard rows (brand, category, pack sizes)
//   ingredients  optional
//   nutrition    optional, per 100 g: energy_kcal, protein_g, fat_g,
//                carbs_g, fibre_g, sugars_g (any of them)
//   nutritionNote  optional, shown under the nutrition table
//   storage      optional (the family's default is used when left out)
//   addedOn      date added (YYYY-MM-DD), for "Newest" sorting
//
// Starting data: the product list and starting prices come from the shop
// website's built-in product list (Rohini_Dry_Fruits_Frontend/src/data/
// products.js). Prices of the larger packs were worked out from that one
// price, and nutrition values are typical values per 100 g from USDA FoodData
// Central. Check every price and value against the shop's own before
// publishing.

export const products = [
  // ---------------------------------------------------------------- nuts
  {
    id: "RDF-001",
    slug: "kaju",
    name: "Kaju (Cashews)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["kaju.webp"],
    packs: [
      { size: "250g", price: 320 },
      { size: "500g", price: 620 },
      { size: "1kg", price: 1205 }
    ],
    badge: "Best Seller",
    tags: ["Protein Rich", "Gift Box"],
    featured: true,
    description: "Whole cashew kernels, creamy and crunchy. For snacking, sweets, gravies and gift boxes.",
    ingredients: "100% Cashew kernels",
    nutrition: {
      energy_kcal: 553,
      protein_g: 18.2,
      fat_g: 43.9,
      carbs_g: 30.2,
      fibre_g: 3.3,
      sugars_g: 5.9
    },
    addedOn: "2026-04-02"
  },
  {
    id: "RDF-002",
    slug: "badam",
    name: "Badam (Almonds)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["badam.webp", "badam-2.webp"],
    packs: [
      { size: "250g", price: 280 },
      { size: "500g", price: 545 },
      { size: "1kg", price: 1055 }
    ],
    badge: "Best Seller",
    tags: ["Protein Rich", "Daily Use"],
    featured: true,
    description: "Whole almonds, hand-sorted for size and colour. Eat them soaked, roasted or straight from the pack.",
    ingredients: "100% Almonds",
    nutrition: {
      energy_kcal: 579,
      protein_g: 21.2,
      fat_g: 49.9,
      carbs_g: 21.6,
      fibre_g: 12.5,
      sugars_g: 4.4
    },
    addedOn: "2026-05-03"
  },
  {
    id: "RDF-003",
    slug: "akhrot",
    name: "Akhrot (Walnuts)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["akhrot.webp"],
    packs: [
      { size: "250g", price: 350 },
      { size: "500g", price: 680 },
      { size: "1kg", price: 1315 }
    ],
    badge: "Premium",
    tags: ["Omega Rich", "Gift Box"],
    featured: true,
    description: "Walnuts with a rich, buttery taste, for snacking, baking and breakfast bowls.",
    ingredients: "100% Walnuts",
    nutrition: {
      energy_kcal: 654,
      protein_g: 15.2,
      fat_g: 65.2,
      carbs_g: 13.7,
      fibre_g: 6.7,
      sugars_g: 2.6
    },
    addedOn: "2026-06-04"
  },
  {
    id: "RDF-004",
    slug: "kagzi-akhrot-giri",
    name: "Kagzi Akhrot Giri (Walnut Kernels)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["akhrot.webp"],
    packs: [
      { size: "250g", price: 420 },
      { size: "500g", price: 815 },
      { size: "1kg", price: 1580 }
    ],
    tags: ["Premium", "Snackable"],
    description: "Shelled kagzi walnut kernels, ready to eat or add to desserts and salads.",
    ingredients: "100% Walnut kernels",
    nutrition: {
      energy_kcal: 654,
      protein_g: 15.2,
      fat_g: 65.2,
      carbs_g: 13.7,
      fibre_g: 6.7,
      sugars_g: 2.6
    },
    addedOn: "2026-07-05"
  },
  {
    id: "RDF-005",
    slug: "pista-dodi",
    name: "Pista Dodi (Pistachios in Shell)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["pista.webp"],
    packs: [
      { size: "250g", price: 410 },
      { size: "500g", price: 795 },
      { size: "1kg", price: 1540 }
    ],
    badge: "Popular",
    tags: ["Snackable", "Gift Box"],
    featured: true,
    description: "Roasted pistachios in the shell, a favourite for snacking and festive trays.",
    ingredients: "100% Pistachios",
    nutrition: {
      energy_kcal: 560,
      protein_g: 20.2,
      fat_g: 45.3,
      carbs_g: 27.2,
      fibre_g: 10.6,
      sugars_g: 7.7
    },
    addedOn: "2026-08-06"
  },
  {
    id: "RDF-006",
    slug: "pista-plain",
    name: "Pista Plain (Pistachios)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["pista.webp"],
    packs: [
      { size: "250g", price: 430 },
      { size: "500g", price: 835 },
      { size: "1kg", price: 1615 }
    ],
    tags: ["Premium", "Snackable"],
    description: "Plain pistachios for snacking, sweets and garnishing.",
    ingredients: "100% Pistachios",
    nutrition: {
      energy_kcal: 560,
      protein_g: 20.2,
      fat_g: 45.3,
      carbs_g: 27.2,
      fibre_g: 10.6,
      sugars_g: 7.7
    },
    addedOn: "2026-09-07"
  },
  {
    id: "RDF-007",
    slug: "hazelnuts",
    name: "Hazelnuts",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: ["hazelnuts.webp"],
    packs: [
      { size: "250g", price: 460 },
      { size: "500g", price: 890 },
      { size: "1kg", price: 1730 }
    ],
    tags: ["Premium"],
    featured: true,
    description: "Whole hazelnuts with a sweet, toasty flavour. Good for baking and snacking.",
    ingredients: "100% Hazelnuts",
    nutrition: {
      energy_kcal: 628,
      protein_g: 15.0,
      fat_g: 60.8,
      carbs_g: 16.7,
      fibre_g: 9.7,
      sugars_g: 4.3
    },
    addedOn: "2026-10-08"
  },
  {
    id: "RDF-008",
    slug: "pecan-nuts",
    name: "Pecan Nuts",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 540 },
      { size: "500g", price: 1050 },
      { size: "1kg", price: 2030 }
    ],
    tags: ["Premium"],
    description: "Pecan halves with a mild, buttery taste, for baking and snacking.",
    ingredients: "100% Pecan nuts",
    nutrition: {
      energy_kcal: 691,
      protein_g: 9.2,
      fat_g: 72.0,
      carbs_g: 13.9,
      fibre_g: 9.6,
      sugars_g: 4.0
    },
    addedOn: "2026-11-09"
  },
  {
    id: "RDF-009",
    slug: "brazil-nuts",
    name: "Brazil Nuts",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 560 },
      { size: "500g", price: 1085 },
      { size: "1kg", price: 2105 }
    ],
    tags: ["Premium", "Protein Rich"],
    description: "Large, creamy Brazil nuts, eaten as they are or chopped into desserts.",
    ingredients: "100% Brazil nuts",
    nutrition: {
      energy_kcal: 659,
      protein_g: 14.3,
      fat_g: 67.1,
      carbs_g: 11.7,
      fibre_g: 7.5,
      sugars_g: 2.3
    },
    addedOn: "2026-03-10"
  },
  {
    id: "RDF-010",
    slug: "macadamia-nuts",
    name: "Macadamia Nuts",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 620 },
      { size: "500g", price: 1205 },
      { size: "1kg", price: 2330 }
    ],
    badge: "Premium",
    tags: ["Gift Box"],
    description: "Rich, creamy macadamia nuts, a premium choice for gifting.",
    ingredients: "100% Macadamia nuts",
    nutrition: {
      energy_kcal: 718,
      protein_g: 7.9,
      fat_g: 75.8,
      carbs_g: 13.8,
      fibre_g: 8.6,
      sugars_g: 4.6
    },
    addedOn: "2026-04-11"
  },
  {
    id: "RDF-011",
    slug: "charoli",
    name: "Charoli (Chironji)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 300 },
      { size: "500g", price: 580 },
      { size: "1kg", price: 1130 }
    ],
    tags: ["Cooking Essential"],
    description: "Small charoli kernels, used in kheer, sweets and festive cooking.",
    ingredients: "100% Charoli kernels",
    addedOn: "2026-05-12"
  },
  {
    id: "RDF-012",
    slug: "godambeej",
    name: "Godambeej",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 340 },
      { size: "500g", price: 660 },
      { size: "1kg", price: 1280 }
    ],
    tags: ["Daily Use"],
    description: "Godambi kernels, traditionally used in winter laddoos and sweets.",
    ingredients: "100% Godambi kernels",
    addedOn: "2026-06-13"
  },
  {
    id: "RDF-013",
    slug: "makhana",
    name: "Foxnuts (Makhana)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 220 },
      { size: "500g", price: 425 },
      { size: "1kg", price: 825 }
    ],
    badge: "Best Seller",
    tags: ["Snackable", "Roasted"],
    description: "Light, crunchy makhana for roasting at home, kheer and fasting recipes.",
    ingredients: "100% Foxnuts (makhana)",
    addedOn: "2026-07-14"
  },
  {
    id: "RDF-014",
    slug: "chilgoza",
    name: "Chilgoza (Pine Nuts)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 760 },
      { size: "500g", price: 1475 },
      { size: "1kg", price: 2860 }
    ],
    badge: "Premium",
    tags: ["Gift Box"],
    description: "Chilgoza pine nuts in the shell, a seasonal winter speciality.",
    ingredients: "100% Pine nuts",
    addedOn: "2026-08-15"
  },
  {
    id: "RDF-015",
    slug: "sengdana-peanuts",
    name: "Sengdana (Peanuts)",
    category: "nuts",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 140 },
      { size: "500g", price: 270 },
      { size: "1kg", price: 525 }
    ],
    tags: ["Protein Rich", "Daily Use"],
    description: "Everyday peanuts for chutneys, poha, chikki and roasting.",
    ingredients: "100% Peanuts",
    nutrition: {
      energy_kcal: 567,
      protein_g: 25.8,
      fat_g: 49.2,
      carbs_g: 16.1,
      fibre_g: 8.5,
      sugars_g: 4.7
    },
    addedOn: "2026-09-16"
  },

  // ---------------------------------------------------------------- dry-fruits
  {
    id: "RDF-016",
    slug: "anjeer",
    name: "Anjeer (Dried Figs)",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 360 },
      { size: "500g", price: 700 },
      { size: "1kg", price: 1355 }
    ],
    badge: "Premium",
    tags: ["Natural", "Gift Box"],
    description: "Soft, chewy dried figs, eaten as they are or soaked overnight.",
    ingredients: "100% Dried figs",
    nutrition: {
      energy_kcal: 249,
      protein_g: 3.3,
      fat_g: 0.9,
      carbs_g: 63.9,
      fibre_g: 9.8,
      sugars_g: 47.9
    },
    addedOn: "2026-10-17"
  },
  {
    id: "RDF-017",
    slug: "jardaloo",
    name: "Jardaloo (Dried Apricots)",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["jardaloo.webp"],
    packs: [
      { size: "250g", price: 240 },
      { size: "500g", price: 465 },
      { size: "1kg", price: 900 }
    ],
    tags: ["Natural"],
    featured: true,
    description: "Sun-dried apricots with a sweet and tangy taste.",
    ingredients: "100% Dried apricots",
    nutrition: {
      energy_kcal: 241,
      protein_g: 3.4,
      fat_g: 0.5,
      carbs_g: 62.6,
      fibre_g: 7.3,
      sugars_g: 53.4
    },
    addedOn: "2026-11-18"
  },
  {
    id: "RDF-018",
    slug: "kishmish",
    name: "Kishmish (Golden Raisins)",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["kishmish.webp"],
    packs: [
      { size: "250g", price: 160 },
      { size: "500g", price: 310 },
      { size: "1kg", price: 600 }
    ],
    tags: ["Sweet", "Daily Use"],
    featured: true,
    description: "Golden raisins for kheer, halwa, pulao and everyday snacking.",
    ingredients: "100% Raisins",
    nutrition: {
      energy_kcal: 299,
      protein_g: 3.1,
      fat_g: 0.5,
      carbs_g: 79.2,
      fibre_g: 3.7,
      sugars_g: 59.2
    },
    addedOn: "2026-03-19"
  },
  {
    id: "RDF-019",
    slug: "manuka",
    name: "Manuka (Munakka)",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 190 },
      { size: "500g", price: 370 },
      { size: "1kg", price: 715 }
    ],
    tags: ["Sweet"],
    description: "Large, seeded raisins, traditionally soaked and eaten in the morning.",
    ingredients: "100% Seeded raisins",
    addedOn: "2026-04-20"
  },
  {
    id: "RDF-020",
    slug: "dates",
    name: "Dates",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["dates.webp"],
    packs: [
      { size: "250g", price: 260 },
      { size: "500g", price: 505 },
      { size: "1kg", price: 980 }
    ],
    tags: ["Natural", "Daily Use"],
    featured: true,
    description: "Soft, naturally sweet dates for snacking and desserts.",
    ingredients: "100% Dates",
    addedOn: "2026-05-21"
  },
  {
    id: "RDF-021",
    slug: "kali-drakh",
    name: "Kali Drakh (Black Raisins)",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 210 },
      { size: "500g", price: 405 },
      { size: "1kg", price: 790 }
    ],
    tags: ["Sweet"],
    description: "Black raisins with a deep, rich sweetness.",
    ingredients: "100% Black raisins",
    addedOn: "2026-06-22"
  },
  {
    id: "RDF-022",
    slug: "blueberries",
    name: "Dried Blueberries",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["blueberries.webp"],
    packs: [
      { size: "250g", price: 380 },
      { size: "500g", price: 735 },
      { size: "1kg", price: 1430 }
    ],
    badge: "New",
    tags: ["Snackable", "Gift Box"],
    featured: true,
    description: "Dried blueberries for snacking, cereal, yoghurt and baking.",
    addedOn: "2026-07-23"
  },
  {
    id: "RDF-023",
    slug: "cranberries",
    name: "Dried Cranberries",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["cranberries.webp"],
    packs: [
      { size: "250g", price: 320 },
      { size: "500g", price: 620 },
      { size: "1kg", price: 1205 }
    ],
    tags: ["Snackable"],
    featured: true,
    description: "Sweet and tart dried cranberries for trail mixes, salads and baking.",
    addedOn: "2026-08-24"
  },
  {
    id: "RDF-024",
    slug: "mixed-berries",
    name: "Mixed Berries",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 420 },
      { size: "500g", price: 815 },
      { size: "1kg", price: 1580 }
    ],
    tags: ["Snackable", "Gift Box"],
    description: "A mix of dried berries for snacking and toppings.",
    addedOn: "2026-09-25"
  },
  {
    id: "RDF-025",
    slug: "dried-kiwi",
    name: "Dried Kiwi",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["kiwi-dry.webp"],
    packs: [
      { size: "250g", price: 420 },
      { size: "500g", price: 815 },
      { size: "1kg", price: 1580 }
    ],
    badge: "New",
    tags: ["Snackable"],
    featured: true,
    description: "Bright green dried kiwi slices with a tangy-sweet bite.",
    addedOn: "2026-10-26"
  },
  {
    id: "RDF-026",
    slug: "dried-pineapple",
    name: "Dried Pineapple",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: ["pineapple-dry.webp"],
    packs: [
      { size: "250g", price: 280 },
      { size: "500g", price: 545 },
      { size: "1kg", price: 1055 }
    ],
    tags: ["Snackable"],
    featured: true,
    description: "Chewy dried pineapple chunks with a tropical sweetness.",
    addedOn: "2026-11-27"
  },
  {
    id: "RDF-027",
    slug: "dried-mango",
    name: "Dried Mango",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 310 },
      { size: "500g", price: 600 },
      { size: "1kg", price: 1165 }
    ],
    tags: ["Snackable"],
    description: "Dried mango slices for snacking.",
    addedOn: "2026-03-01"
  },
  {
    id: "RDF-028",
    slug: "dried-guava",
    name: "Dried Guava",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 290 },
      { size: "500g", price: 565 },
      { size: "1kg", price: 1090 }
    ],
    tags: ["Snackable"],
    description: "Dried guava pieces with a sweet, fruity taste.",
    addedOn: "2026-04-02"
  },
  {
    id: "RDF-029",
    slug: "dried-lemon",
    name: "Dried Lemon",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 260 },
      { size: "500g", price: 505 },
      { size: "1kg", price: 980 }
    ],
    tags: ["Recipe Ready"],
    description: "Dried lemon for recipes and infusions.",
    addedOn: "2026-05-03"
  },
  {
    id: "RDF-030",
    slug: "mixed-dried-fruits",
    name: "Mixed Dried Fruits",
    category: "dry-fruits",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 340 },
      { size: "500g", price: 660 },
      { size: "1kg", price: 1280 }
    ],
    badge: "Popular",
    tags: ["Snackable", "Gift Box"],
    description: "An assorted mix of dried fruits for snacking and gifting.",
    addedOn: "2026-06-04"
  },

  // ---------------------------------------------------------------- seeds
  {
    id: "RDF-031",
    slug: "pumpkin-seeds",
    name: "Pumpkin Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: ["pumpkin-seeds.webp"],
    packs: [
      { size: "200g", price: 200 },
      { size: "400g", price: 390 },
      { size: "800g", price: 750 }
    ],
    tags: ["Protein Rich", "Superfood"],
    featured: true,
    description: "Green pumpkin seed kernels for snacking, salads and smoothies.",
    ingredients: "100% Pumpkin seed kernels",
    nutrition: {
      energy_kcal: 559,
      protein_g: 30.2,
      fat_g: 49.1,
      carbs_g: 10.7,
      fibre_g: 6.0,
      sugars_g: 1.4
    },
    addedOn: "2026-07-05"
  },
  {
    id: "RDF-032",
    slug: "sunflower-seeds",
    name: "Sunflower Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: ["sunflower-seeds.webp"],
    packs: [
      { size: "200g", price: 150 },
      { size: "400g", price: 290 },
      { size: "800g", price: 565 }
    ],
    tags: ["Fiber Rich", "Daily Use"],
    featured: true,
    description: "Sunflower seed kernels for snacking, baking and toppings.",
    ingredients: "100% Sunflower seed kernels",
    nutrition: {
      energy_kcal: 584,
      protein_g: 20.8,
      fat_g: 51.5,
      carbs_g: 20.0,
      fibre_g: 8.6,
      sugars_g: 2.6
    },
    addedOn: "2026-08-06"
  },
  {
    id: "RDF-033",
    slug: "muskmelon-seeds",
    name: "Muskmelon Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: ["muskmelon-seeds.webp"],
    packs: [
      { size: "200g", price: 190 },
      { size: "400g", price: 370 },
      { size: "800g", price: 715 }
    ],
    tags: ["Superfood"],
    featured: true,
    description: "Peeled muskmelon (magaz) seeds for sweets, thandai and garnishing.",
    ingredients: "100% Muskmelon seeds",
    addedOn: "2026-09-07"
  },
  {
    id: "RDF-034",
    slug: "watermelon-seeds",
    name: "Watermelon Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: ["watermelon-seeds.webp"],
    packs: [
      { size: "200g", price: 180 },
      { size: "400g", price: 350 },
      { size: "800g", price: 675 }
    ],
    tags: ["Superfood"],
    featured: true,
    description: "Watermelon seeds for snacking and mixing into seed blends.",
    ingredients: "100% Watermelon seeds",
    addedOn: "2026-10-08"
  },
  {
    id: "RDF-035",
    slug: "chia-seeds",
    name: "Chia Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 240 },
      { size: "400g", price: 465 },
      { size: "800g", price: 900 }
    ],
    badge: "Best Seller",
    tags: ["Superfood", "Protein Rich"],
    description: "Chia seeds for puddings, smoothies and overnight oats.",
    ingredients: "100% Chia seeds",
    nutrition: {
      energy_kcal: 486,
      protein_g: 16.5,
      fat_g: 30.7,
      carbs_g: 42.1,
      fibre_g: 34.4
    },
    addedOn: "2026-11-09"
  },
  {
    id: "RDF-036",
    slug: "sabja-seeds",
    name: "Sabja Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 180 },
      { size: "400g", price: 350 },
      { size: "800g", price: 675 }
    ],
    tags: ["Cooling", "Daily Use"],
    description: "Sweet basil seeds for falooda, sherbets and summer drinks.",
    ingredients: "100% Sweet basil seeds",
    addedOn: "2026-03-10"
  },
  {
    id: "RDF-037",
    slug: "mixed-seeds",
    name: "Mixed Seeds",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 260 },
      { size: "400g", price: 505 },
      { size: "800g", price: 980 }
    ],
    tags: ["Protein Rich", "Curated"],
    description: "A ready mix of seeds for snacking and toppings.",
    addedOn: "2026-04-11"
  },
  {
    id: "RDF-038",
    slug: "sesame-seeds",
    name: "Sesame Seeds (Til)",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 110 },
      { size: "400g", price: 215 },
      { size: "800g", price: 415 }
    ],
    tags: ["Cooking Essential"],
    description: "White sesame seeds for laddoos, chikki and tempering.",
    ingredients: "100% Sesame seeds",
    nutrition: {
      energy_kcal: 573,
      protein_g: 17.7,
      fat_g: 49.7,
      carbs_g: 23.5,
      fibre_g: 11.8,
      sugars_g: 0.3
    },
    addedOn: "2026-05-12"
  },
  {
    id: "RDF-039",
    slug: "flax-seeds",
    name: "Flax Seeds (Alsi)",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 130 },
      { size: "400g", price: 250 },
      { size: "800g", price: 490 }
    ],
    tags: ["Fiber Rich", "Superfood"],
    description: "Flax seeds to roast, grind into mukhwas or add to rotis and smoothies.",
    ingredients: "100% Flax seeds",
    nutrition: {
      energy_kcal: 534,
      protein_g: 18.3,
      fat_g: 42.2,
      carbs_g: 28.9,
      fibre_g: 27.3,
      sugars_g: 1.6
    },
    addedOn: "2026-06-13"
  },
  {
    id: "RDF-040",
    slug: "halim-seeds",
    name: "Halim Seeds (Garden Cress)",
    category: "seeds",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 170 },
      { size: "400g", price: 330 },
      { size: "800g", price: 640 }
    ],
    tags: ["Superfood"],
    description: "Halim (aliv) seeds, traditionally used in laddoos and kheer.",
    ingredients: "100% Garden cress seeds",
    addedOn: "2026-07-14"
  },

  // ---------------------------------------------------------------- mixes
  {
    id: "RDF-041",
    slug: "mixed-nuts",
    name: "Mixed Nuts",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 520 },
      { size: "500g", price: 1010 },
      { size: "1kg", price: 1955 }
    ],
    badge: "Popular",
    tags: ["Curated", "Gift Box"],
    description: "A balanced mix of premium nuts for snacking and gifting.",
    addedOn: "2026-08-15"
  },
  {
    id: "RDF-042",
    slug: "mixed-beans",
    name: "Mixed Beans",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 240 },
      { size: "500g", price: 465 },
      { size: "1kg", price: 900 }
    ],
    tags: ["Curated", "Protein Rich"],
    description: "A mix of dried beans for soups, salads and curries.",
    addedOn: "2026-09-16"
  },
  {
    id: "RDF-043",
    slug: "protein-beans",
    name: "Protein Beans",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 280 },
      { size: "500g", price: 545 },
      { size: "1kg", price: 1055 }
    ],
    badge: "Protein Rich",
    tags: ["Curated"],
    description: "A protein-rich mix of beans and pulses.",
    addedOn: "2026-10-17"
  },
  {
    id: "RDF-044",
    slug: "protein-booster",
    name: "Protein Booster Mix",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 340 },
      { size: "500g", price: 660 },
      { size: "1kg", price: 1280 }
    ],
    tags: ["Protein Rich", "Curated"],
    description: "A curated mix for high-protein snacking.",
    addedOn: "2026-11-18"
  },
  {
    id: "RDF-045",
    slug: "masala-kaju",
    name: "Masala Kaju",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 360 },
      { size: "500g", price: 700 },
      { size: "1kg", price: 1355 }
    ],
    badge: "Best Seller",
    tags: ["Roasted", "Snackable"],
    description: "Roasted cashews tossed in a savoury masala.",
    addedOn: "2026-03-19"
  },
  {
    id: "RDF-046",
    slug: "masala-makhana",
    name: "Masala Makhana",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 260 },
      { size: "500g", price: 505 },
      { size: "1kg", price: 980 }
    ],
    tags: ["Roasted", "Snackable"],
    description: "Roasted foxnuts with a light masala seasoning.",
    addedOn: "2026-04-20"
  },
  {
    id: "RDF-047",
    slug: "mixed-dry-fruits",
    name: "Mixed Dry Fruits",
    category: "mixes",
    brand: "Rohini Dry Fruits",
    images: ["mixed-dry-fruits.webp"],
    packs: [
      { size: "250g", price: 550 },
      { size: "500g", price: 1065 },
      { size: "1kg", price: 2070 }
    ],
    badge: "Gift Box",
    tags: ["Curated", "Popular"],
    featured: true,
    description: "A rich mix of nuts and dry fruits, ready for gifting and festive trays.",
    addedOn: "2026-05-21"
  },

  // ---------------------------------------------------------------- chocolates
  {
    id: "RDF-048",
    slug: "dry-fruit-chocolates",
    name: "Dry Fruit Chocolates",
    category: "chocolates",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "200g", price: 380 },
      { size: "400g", price: 735 }
    ],
    badge: "Seasonal",
    tags: ["Giftable", "Kids Favorite"],
    description: "Chocolates made with dry fruits, popular for gifting and festivals.",
    addedOn: "2026-06-22"
  },

  // ---------------------------------------------------------------- spices
  {
    id: "RDF-049",
    slug: "green-cardamom",
    name: "Elaichi (Green Cardamom)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 220 },
      { size: "250g", price: 535 },
      { size: "500g", price: 1035 }
    ],
    tags: ["Whole Spice", "Aroma"],
    description: "Aromatic green cardamom for chai, sweets and biryani.",
    ingredients: "100% Green cardamom",
    addedOn: "2026-07-23"
  },
  {
    id: "RDF-050",
    slug: "cloves",
    name: "Lavang (Cloves)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 180 },
      { size: "250g", price: 435 },
      { size: "500g", price: 845 }
    ],
    tags: ["Whole Spice", "Aroma"],
    description: "Whole cloves for garam masala, rice dishes and chai.",
    ingredients: "100% Cloves",
    addedOn: "2026-08-24"
  },
  {
    id: "RDF-051",
    slug: "black-cardamom",
    name: "Badi Elaichi (Black Cardamom)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 190 },
      { size: "250g", price: 460 },
      { size: "500g", price: 895 }
    ],
    tags: ["Whole Spice"],
    description: "Smoky black cardamom for pulao, curries and garam masala.",
    ingredients: "100% Black cardamom",
    addedOn: "2026-09-25"
  },
  {
    id: "RDF-052",
    slug: "cumin-seeds",
    name: "Jeera (Cumin Seeds)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 110 },
      { size: "250g", price: 265 },
      { size: "500g", price: 515 }
    ],
    tags: ["Whole Spice", "Cooking Essential"],
    description: "Cumin seeds for tempering, jeera rice and spice blends.",
    ingredients: "100% Cumin seeds",
    addedOn: "2026-10-26"
  },
  {
    id: "RDF-053",
    slug: "black-pepper",
    name: "Kali Mirch (Black Pepper)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 170 },
      { size: "250g", price: 410 },
      { size: "500g", price: 800 }
    ],
    tags: ["Whole Spice", "Aroma"],
    description: "Whole black peppercorns, bold and pungent.",
    ingredients: "100% Black pepper",
    addedOn: "2026-11-27"
  },
  {
    id: "RDF-054",
    slug: "poppy-seeds",
    name: "Khus Khus (Poppy Seeds)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 220 },
      { size: "250g", price: 535 },
      { size: "500g", price: 1035 }
    ],
    tags: ["Whole Spice"],
    description: "White poppy seeds for rich gravies and sweets.",
    ingredients: "100% Poppy seeds",
    addedOn: "2026-03-01"
  },
  {
    id: "RDF-055",
    slug: "shahi-jeera",
    name: "Shahi Jeera (Caraway Seeds)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 160 },
      { size: "250g", price: 390 },
      { size: "500g", price: 750 }
    ],
    tags: ["Whole Spice"],
    description: "Shahi jeera for biryani, pulao and mughlai dishes.",
    ingredients: "100% Caraway seeds",
    addedOn: "2026-04-02"
  },
  {
    id: "RDF-056",
    slug: "nutmeg",
    name: "Jaiphal (Nutmeg)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 210 },
      { size: "250g", price: 510 },
      { size: "500g", price: 985 }
    ],
    tags: ["Whole Spice"],
    description: "Whole nutmeg to grate fresh into sweets and garam masala.",
    ingredients: "100% Nutmeg",
    addedOn: "2026-05-03"
  },
  {
    id: "RDF-057",
    slug: "mace",
    name: "Javitri (Mace)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 260 },
      { size: "250g", price: 630 },
      { size: "500g", price: 1220 }
    ],
    badge: "Premium",
    tags: ["Whole Spice"],
    description: "Fragrant mace for biryani, kormas and spice blends.",
    ingredients: "100% Mace",
    addedOn: "2026-06-04"
  },
  {
    id: "RDF-058",
    slug: "bay-leaf",
    name: "Tej Patta (Bay Leaf)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 90 },
      { size: "250g", price: 220 },
      { size: "500g", price: 425 }
    ],
    tags: ["Cooking Essential"],
    description: "Dried bay leaves for dal, rice and curries.",
    ingredients: "100% Bay leaves",
    addedOn: "2026-07-05"
  },
  {
    id: "RDF-059",
    slug: "chharila",
    name: "Chharila (Stone Flower)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 100 },
      { size: "250g", price: 240 },
      { size: "500g", price: 470 }
    ],
    tags: ["Cooking Essential"],
    description: "Chharila, a traditional ingredient in garam masala blends.",
    ingredients: "100% Stone flower",
    addedOn: "2026-08-06"
  },
  {
    id: "RDF-060",
    slug: "fenugreek-seeds",
    name: "Methi (Fenugreek Seeds)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 80 },
      { size: "250g", price: 195 },
      { size: "500g", price: 375 }
    ],
    tags: ["Cooking Essential"],
    description: "Fenugreek seeds for tempering, pickles and spice blends.",
    ingredients: "100% Fenugreek seeds",
    addedOn: "2026-09-07"
  },
  {
    id: "RDF-061",
    slug: "mustard-seeds",
    name: "Rai (Mustard Seeds)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 70 },
      { size: "250g", price: 170 },
      { size: "500g", price: 330 }
    ],
    tags: ["Cooking Essential"],
    description: "Mustard seeds for tadka, pickles and chutneys.",
    ingredients: "100% Mustard seeds",
    addedOn: "2026-10-08"
  },
  {
    id: "RDF-062",
    slug: "kasuri-methi",
    name: "Kasuri Methi",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 120 },
      { size: "250g", price: 290 },
      { size: "500g", price: 565 }
    ],
    tags: ["Cooking Essential"],
    description: "Dried fenugreek leaves to finish curries and parathas.",
    ingredients: "100% Dried fenugreek leaves",
    addedOn: "2026-11-09"
  },
  {
    id: "RDF-063",
    slug: "haldi",
    name: "Haldi (Turmeric)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 85 },
      { size: "250g", price: 205 },
      { size: "500g", price: 400 }
    ],
    tags: ["Cooking Essential"],
    description: "Turmeric for everyday cooking.",
    ingredients: "100% Turmeric",
    addedOn: "2026-03-10"
  },
  {
    id: "RDF-064",
    slug: "kesar-saffron",
    name: "Kesar (Saffron)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "1g", price: 480 },
      { size: "2g", price: 930 },
      { size: "5g", price: 2255 }
    ],
    badge: "Premium",
    tags: ["Aroma", "Gift Box"],
    description: "Saffron strands for sweets, biryani and kesar milk.",
    ingredients: "100% Saffron",
    addedOn: "2026-04-11"
  },
  {
    id: "RDF-065",
    slug: "hing",
    name: "Hing (Asafoetida)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "50g", price: 210 },
      { size: "100g", price: 405 }
    ],
    tags: ["Cooking Essential"],
    description: "Strong, aromatic hing for dal, sambar and tempering.",
    addedOn: "2026-05-12"
  },
  {
    id: "RDF-066",
    slug: "kalonji",
    name: "Kalonji (Nigella Seeds)",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 95 },
      { size: "250g", price: 230 },
      { size: "500g", price: 445 }
    ],
    tags: ["Whole Spice"],
    description: "Nigella seeds for naan, pickles and tempering.",
    ingredients: "100% Nigella seeds",
    addedOn: "2026-06-13"
  },
  {
    id: "RDF-067",
    slug: "garam-masala-powder",
    name: "Garam Masala Powder",
    category: "spices",
    brand: "Rohini Dry Fruits",
    images: ["garam-masala.webp"],
    packs: [
      { size: "100g", price: 120 },
      { size: "250g", price: 290 },
      { size: "500g", price: 565 }
    ],
    badge: "Best Seller",
    tags: ["Aroma", "Cooking Essential"],
    featured: true,
    description: "Garam masala ground from whole spices, for curries, sabzi and biryani.",
    addedOn: "2026-07-14"
  },

  // ---------------------------------------------------------------- health
  {
    id: "RDF-068",
    slug: "honey",
    name: "Honey",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 240 },
      { size: "500g", price: 465 },
      { size: "1kg", price: 900 }
    ],
    tags: ["Natural", "Daily Use"],
    description: "Natural honey for tea, breakfast and home remedies.",
    ingredients: "100% Honey",
    addedOn: "2026-08-15"
  },
  {
    id: "RDF-069",
    slug: "pink-salt",
    name: "Pink Salt (Sendha Namak)",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: ["pink-salt.webp"],
    packs: [
      { size: "250g", price: 110 },
      { size: "500g", price: 215 },
      { size: "1kg", price: 415 }
    ],
    tags: ["Daily Use"],
    featured: true,
    description: "Rock salt crystals for cooking, fasting recipes and salads.",
    ingredients: "100% Rock salt",
    addedOn: "2026-09-16"
  },
  {
    id: "RDF-070",
    slug: "dates-syrup",
    name: "Dates Syrup",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 260 },
      { size: "500g", price: 505 },
      { size: "1kg", price: 980 }
    ],
    tags: ["Natural"],
    description: "A natural sweetener made from dates, for desserts and drinks.",
    addedOn: "2026-10-17"
  },
  {
    id: "RDF-071",
    slug: "mishri-dalla",
    name: "Mishri Dalla (Rock Sugar)",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 150 },
      { size: "500g", price: 290 },
      { size: "1kg", price: 565 }
    ],
    tags: ["Natural"],
    description: "Rock sugar crystals, eaten with saunf or used in sherbets.",
    ingredients: "100% Rock sugar",
    addedOn: "2026-11-18"
  },
  {
    id: "RDF-072",
    slug: "dhaga-mishri",
    name: "Dhaga Mishri (Thread Rock Sugar)",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 170 },
      { size: "500g", price: 330 },
      { size: "1kg", price: 640 }
    ],
    tags: ["Natural"],
    description: "Thread mishri crystals, a traditional sweetener.",
    ingredients: "100% Rock sugar",
    addedOn: "2026-03-19"
  },
  {
    id: "RDF-073",
    slug: "jaggery",
    name: "Jaggery (Gud)",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 120 },
      { size: "500g", price: 235 },
      { size: "1kg", price: 450 }
    ],
    tags: ["Natural", "Daily Use"],
    description: "Jaggery blocks for sweets, chai and everyday cooking.",
    ingredients: "100% Jaggery",
    addedOn: "2026-04-20"
  },
  {
    id: "RDF-074",
    slug: "jaggery-powder",
    name: "Jaggery Powder",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 130 },
      { size: "500g", price: 250 },
      { size: "1kg", price: 490 }
    ],
    tags: ["Natural", "Daily Use"],
    description: "Powdered jaggery that dissolves quickly in drinks and desserts.",
    ingredients: "100% Jaggery",
    addedOn: "2026-05-21"
  },
  {
    id: "RDF-075",
    slug: "brown-sugar",
    name: "Brown Sugar (Sulphur-free)",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 140 },
      { size: "500g", price: 270 },
      { size: "1kg", price: 525 }
    ],
    tags: ["Natural"],
    description: "Sulphur-free brown sugar for baking and beverages.",
    addedOn: "2026-06-22"
  },
  {
    id: "RDF-076",
    slug: "amla-juice",
    name: "Amla Juice",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "500ml", price: 210 },
      { size: "1L", price: 405 }
    ],
    tags: ["Ayurvedic"],
    description: "Amla (Indian gooseberry) juice for your daily routine.",
    addedOn: "2026-07-23"
  },
  {
    id: "RDF-077",
    slug: "amla-candy",
    name: "Amla Candy",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 180 },
      { size: "500g", price: 350 },
      { size: "1kg", price: 675 }
    ],
    tags: ["Snackable", "Ayurvedic"],
    description: "Sweet and tangy amla candy.",
    addedOn: "2026-08-24"
  },
  {
    id: "RDF-078",
    slug: "amla-supari",
    name: "Amla Supari",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 170 },
      { size: "500g", price: 330 },
      { size: "1kg", price: 640 }
    ],
    tags: ["Ayurvedic"],
    description: "Amla supari, an after-meal digestive.",
    addedOn: "2026-09-25"
  },
  {
    id: "RDF-079",
    slug: "pure-ghee",
    name: "Pure Ghee",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "500ml", price: 520 },
      { size: "1L", price: 1010 }
    ],
    badge: "Premium",
    tags: ["Daily Use"],
    description: "Pure ghee for cooking, sweets and rotis.",
    addedOn: "2026-10-26"
  },
  {
    id: "RDF-080",
    slug: "rajgira-laddoo",
    name: "Rajgira Laddoo",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 220 },
      { size: "500g", price: 425 },
      { size: "1kg", price: 825 }
    ],
    tags: ["Snackable"],
    description: "Amaranth laddoos, a popular fasting snack.",
    addedOn: "2026-11-27"
  },
  {
    id: "RDF-081",
    slug: "peanut-chilli",
    name: "Peanut Chilli",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 160 },
      { size: "500g", price: 310 },
      { size: "1kg", price: 600 }
    ],
    tags: ["Snackable"],
    description: "A spicy peanut snack.",
    addedOn: "2026-03-01"
  },
  {
    id: "RDF-082",
    slug: "dates-delights",
    name: "Dates Delights",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 360 },
      { size: "500g", price: 700 },
      { size: "1kg", price: 1355 }
    ],
    badge: "Gift Box",
    tags: ["Premium", "Snackable"],
    description: "Date-based sweets, made for gifting.",
    addedOn: "2026-04-02"
  },
  {
    id: "RDF-083",
    slug: "gulkand",
    name: "Gulkand",
    category: "health",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "250g", price: 210 },
      { size: "500g", price: 405 },
      { size: "1kg", price: 790 }
    ],
    tags: ["Ayurvedic"],
    description: "Rose petal preserve, eaten on its own or in paan and milkshakes.",
    addedOn: "2026-05-03"
  },

  // ---------------------------------------------------------------- recipe-essentials
  {
    id: "RDF-084",
    slug: "imli",
    name: "Imli (Tamarind)",
    category: "recipe-essentials",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 90 },
      { size: "250g", price: 220 },
      { size: "500g", price: 425 }
    ],
    tags: ["Recipe Ready"],
    description: "Tamarind for chutneys, sambar and tangy curries.",
    ingredients: "100% Tamarind",
    addedOn: "2026-06-04"
  },
  {
    id: "RDF-085",
    slug: "amchoor",
    name: "Amchoor (Dried Mango Slices)",
    category: "recipe-essentials",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 100 },
      { size: "250g", price: 240 },
      { size: "500g", price: 470 }
    ],
    tags: ["Recipe Ready"],
    description: "Dried raw mango slices for chutneys and pickles.",
    ingredients: "100% Dried raw mango",
    addedOn: "2026-07-05"
  },
  {
    id: "RDF-086",
    slug: "amchoor-powder",
    name: "Amchoor Powder",
    category: "recipe-essentials",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 110 },
      { size: "250g", price: 265 },
      { size: "500g", price: 515 }
    ],
    tags: ["Recipe Ready"],
    description: "Dried mango powder that adds tang to chaat, sabzi and marinades.",
    ingredients: "100% Dried raw mango",
    addedOn: "2026-08-06"
  },
  {
    id: "RDF-087",
    slug: "baking-soda",
    name: "Soda Bicarbonate",
    category: "recipe-essentials",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 75 },
      { size: "250g", price: 180 },
      { size: "500g", price: 350 }
    ],
    tags: ["Recipe Ready"],
    description: "Baking soda for dhokla, bhature and baking.",
    ingredients: "100% Sodium bicarbonate",
    addedOn: "2026-09-07"
  },
  {
    id: "RDF-088",
    slug: "citric-acid",
    name: "Citric Acid (Nimbu Sat)",
    category: "recipe-essentials",
    brand: "Rohini Dry Fruits",
    images: [],
    packs: [
      { size: "100g", price: 95 },
      { size: "250g", price: 230 },
      { size: "500g", price: 445 }
    ],
    tags: ["Recipe Ready"],
    description: "Citric acid crystals for sherbets, chutneys and preserving.",
    ingredients: "100% Citric acid",
    addedOn: "2026-10-08"
  },
];
