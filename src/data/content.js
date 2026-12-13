// Text for the home, About, Contact and policy pages. Plain data.
// Bodies: each line is a paragraph; a line starting with "- " is a bullet.

import { ADDRESS, BUSINESS_NAME, FOUNDED_YEAR, MAIN_PHONE, PRIMARY_EMAIL } from '../config/site';

export const ANNOUNCEMENTS = [
  'Browse our full range of dry fruits, nuts & spices',
  '100% natural & fresh',
  'Trusted since 1991',
  'No preservatives, no additives',
  'Visit us in Itwari, Nagpur',
];

export const TRUST_ITEMS = [
  { icon: 'check-badge', label: '100% Natural', note: 'No additives' },
  { icon: 'leaf', label: 'No Preservatives', note: 'Fresh stock only' },
  { icon: 'star', label: 'Premium Quality', note: 'Batch checked' },
  { icon: 'clock', label: 'Since 1991', note: 'Trusted in Nagpur' },
  { icon: 'pin', label: 'Itwari, Nagpur', note: 'Visit the shop' },
];

// A small, hand-picked set of real Google reviews of Rohini Traders, copied
// from the shop website (Rohini_Dry_Fruits_Frontend/src/data/googleReviews.js).
export const GOOGLE_RATING = 4.0;
export const GOOGLE_REVIEW_COUNT = 90;
export const GOOGLE_REVIEWS_URL = 'https://search.google.com/local/reviews?placeid=ChIJsSg56DLH1DsR_KBMxWTxlGU';
export const GOOGLE_REVIEWS = [
  { name: 'Reema Arora', meta: 'Local Guide · 89 reviews', rating: 5, text: 'You can get best quality dry fruits and spices at reasonable rates. One of the best shops in the wholesale market.' },
  { name: 'Deepak Gidwani', meta: 'Local Guide · 90 reviews', rating: 5, text: 'Visiting this place from last 13-14 years. They have best variety and best rates.' },
  { name: 'Chetan Tadas', meta: 'Local Guide · 100 reviews', rating: 5, text: 'King of dry fruits in Nagpur. Very down to earth man.' },
  { name: 'Batul Ezzy', meta: '6 reviews', rating: 5, text: 'Good quality dry fruits and other items at reasonable rate.' },
  { name: 'Sadanand Ray', meta: 'Local Guide · 66 reviews', rating: 4, text: 'Array of dry fruit products in almost all possible SKUs and competitive pricing. A go-to place for dry fruits in Nagpur.' },
  { name: 'Sharad Nair', meta: 'Local Guide · 86 reviews', rating: 5, text: 'Wholesale dry fruit shop. Here you can buy different varieties of dry fruits at wholesale & retail price.' },
  { name: 'Vijay Karwa', meta: 'Local Guide · 83 reviews', rating: 5, text: 'Very good quality of purchasing variety of dry fruits.' },
  { name: 'Jyotiballav Rautray', meta: 'Local Guide · 125 reviews', rating: 5, text: 'Best place to buy good quality dry fruits.' },
  { name: 'Dhammadeep Pathade', meta: 'Local Guide · 203 reviews', rating: 4, text: 'It has all variety of dry fruits. Go to the upstairs show room.' },
  { name: 'Ravi Lakhani', meta: 'Local Guide · 34 reviews', rating: 4, text: 'Best dry fruit store in Maskasath, Itwari.' },
  { name: 'Vilas Gawande', meta: 'Local Guide · 179 reviews', rating: 4, text: 'Best rates and dry fruits.' },
  { name: 'Vinod Hukare', meta: 'Local Guide · 11 reviews', rating: 4, text: 'Very good quality and reasonable price.' },
  { name: 'Shrivallabh Gokhale', meta: 'Local Guide · 6 reviews', rating: 5, text: 'Reasonable price and good quality dry fruits.' },
  { name: 'Manoj Pardhi', meta: 'Local Guide · 10 reviews', rating: 5, text: 'Best quality with low price.' },
  { name: 'Waseem Ansari', meta: 'Local Guide · 389 reviews', rating: 5, text: 'Wholesale rate of dry fruits.' },
  { name: 'Swapnil Satyawan', meta: '8 reviews', rating: 5, text: 'Prompt service at no extra cost.' },
];

export const ABOUT = {
  intro: `Specialist in Dry Fruits, Sabut Garam Masala and healthy products, based in Nagpur. Premium quality, trusted since ${FOUNDED_YEAR}.`,
  story: [
    `Rohini Traders started in Nagpur in ${FOUNDED_YEAR}, sourcing and supplying dry fruits, whole spices and Sabut Garam Masala to households and shops across the city. What began as a single storefront in Maskasath, Itwari has grown into a full range covering nuts, dry fruits, seeds, spices and wellness staples, while holding on to the same sourcing and quality checks that built our name in the first place.`,
    'This catalogue lets you browse that range from anywhere: every product, its pack sizes and its details, in one place.',
  ],
  values: [
    { icon: 'check-badge', title: '100% Natural', desc: 'No artificial additives in anything we pack.' },
    { icon: 'leaf', title: 'No Preservatives', desc: 'Stock moves fast enough that we do not need them.' },
    { icon: 'star', title: 'Premium Quality', desc: 'Every batch is checked before it reaches a shelf.' },
    { icon: 'clock', title: `Since ${FOUNDED_YEAR}`, desc: 'Three decades of sourcing for Nagpur homes and shops.' },
    { icon: 'phone', title: 'Here to Help', desc: 'Call, WhatsApp or visit us for advice on any product.' },
  ],
};

export const FAQ = [
  {
    q: 'Can I buy products on this website?',
    a: 'No. This website is a catalogue for browsing our range. To buy, please visit our shop in Itwari, Nagpur, or call or WhatsApp us.',
  },
  {
    q: 'Are the prices on this website final?',
    a: 'Prices are shown for information and may change with the market. Please contact the shop for current prices and availability.',
  },
  {
    q: 'Do you have pack sizes other than the ones listed?',
    a: 'Often, yes. We also supply loose and bulk quantities. Ask us about the size you need.',
  },
  {
    q: 'Where is the shop?',
    a: `${ADDRESS}. Use the map on this page for directions.`,
  },
];

export const LEGAL_UPDATED = '13 December 2026';

export const LEGAL_CONTACT = {
  business: `${BUSINESS_NAME} (Rohini Dry Fruits)`,
  address: 'Near Chhotelal Halwai, Maskasath, Itwari, Nagpur, Maharashtra 440002, India',
  email: PRIMARY_EMAIL,
  phone: MAIN_PHONE,
};

export const PRIVACY_SECTIONS = [
  {
    id: 'about',
    title: 'Who we are',
    body: `${LEGAL_CONTACT.business}, based in Nagpur, Maharashtra, publishes this product catalogue. This policy explains what information is involved when you visit it.`,
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: [
      'This website is a catalogue. It has no accounts, no sign-in, no cart, no checkout and no forms, so we do not ask you for, or collect, your name, address, phone number or payment details through it.',
      'Like every website, the company that hosts it may keep standard technical logs (such as your IP address, browser type and the pages requested) to deliver the pages and keep the service secure.',
    ].join('\n'),
  },
  {
    id: 'contact',
    title: 'When you contact us',
    body: 'If you call, email or message us on WhatsApp, we receive the details you choose to share, such as your name, number or email address. We use them only to answer you.',
  },
  {
    id: 'third',
    title: 'Other services on this website',
    body: [
      '- The map on the Contact page is provided by Google Maps and loads from Google, which may set its own cookies. See Google\'s privacy policy.',
      '- Links to WhatsApp, Instagram and Google take you to those services, which have their own privacy policies.',
    ].join('\n'),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: 'This website does not set cookies of its own and does not use analytics or advertising trackers.',
  },
  {
    id: 'children',
    title: 'Children',
    body: 'This website does not knowingly collect information from anyone.',
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: `We may update this policy from time to time. The date at the top of the page shows when it was last changed (${LEGAL_UPDATED}).`,
  },
];

export const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: 'About this website',
    body: `This website is a product catalogue published by ${LEGAL_CONTACT.business} ("we", "us"). It is for information only: products cannot be ordered, paid for or reserved through it. By using the website you agree to these terms.`,
  },
  {
    id: 'products',
    title: 'Products and prices',
    body: [
      '- We describe and photograph our products as accurately as we can. Dry fruits, nuts, seeds and spices are natural products, so colour, size and shape can vary from the photos and from one batch to the next.',
      '- Prices are in Indian rupees, are shown for information only and may change without notice. They are not an offer to sell. Please contact the shop for current prices and availability.',
      '- Nutrition values are typical values from public reference data, unless the product page says otherwise. Always check the label on the pack.',
    ].join('\n'),
  },
  {
    id: 'buying',
    title: 'Buying from us',
    body: 'To buy, visit our shop or contact us by phone or WhatsApp. The price, quantity and any delivery are agreed with you directly at that time.',
  },
  {
    id: 'allergens',
    title: 'Allergies',
    body: 'If you have an allergy or a medical condition, please check with us before buying. Our products may be packed in a place that also handles nuts, seeds and other allergens.',
  },
  {
    id: 'ip',
    title: 'Our content',
    body: 'The name Rohini Dry Fruits, the logo, photographs, text and design of this website belong to us or are used with permission. You may view the website for your own use, but may not copy or reuse our content for other purposes without written permission.',
  },
  {
    id: 'liability',
    title: 'Our responsibility',
    body: 'We take care to keep the information on this website correct, but it is provided as is and may contain errors or be out of date. To the extent the law allows, we are not liable for any loss arising from relying on it.',
  },
  {
    id: 'law',
    title: 'Governing law',
    body: 'These terms are governed by the laws of India. Any dispute that we cannot settle by talking it through is subject to the courts at Nagpur, Maharashtra.',
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: `We may update these terms from time to time. The date at the top of the page shows when they were last changed (${LEGAL_UPDATED}).`,
  },
];
