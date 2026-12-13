# Rohini Dry Fruits: product catalogue

A static, view-only catalogue website for Rohini Dry Fruits. It looks like the
shop website, but it has no cart, checkout, payments, accounts, login, admin
or backend. Visitors browse products, read their details and contact the shop
by phone or WhatsApp.

Every page is built ahead of time as plain HTML (one folder per page), so the
site can be hosted on any static file host. React takes over in the browser
for search, filters and the photo gallery.

## Requirements

- Node.js 20.19+ or 22.12+ (built and tested with Node 24.15) and npm

## Run on your computer

```bash
npm install
npm run dev        # development server (http://localhost:5173, or the next free port)
```

## Build

```bash
VITE_SITE_URL=https://catalogue.example.com npm run build
npm run preview    # serves dist/ at http://localhost:4173 to check it
```

`VITE_SITE_URL` is the address the site will live at, with no trailing slash.
Canonical links, sharing (Open Graph) tags, `sitemap.xml` and `robots.txt` use
it. Without it the build still works, but those links point at
`http://localhost:4173` and the build prints a warning.

The build runs three steps:

1. `vite build` builds the browser bundle into `dist/`.
2. `vite build --ssr` builds a server copy of the app into `.ssr/`.
3. `scripts/prerender.mjs` renders every page into `dist/<page>/index.html`,
   writes `404.html`, `sitemap.xml` and `robots.txt`, then deletes `.ssr/`.

`npm run lint` checks the code.

## Deploy

Upload the contents of `dist/` to any static host: Netlify, Vercel, Cloudflare
Pages, GitHub Pages, AWS S3 with CloudFront, or an ordinary web server.

- Host the site at the root of its domain or subdomain (for example
  `catalogue.rohinidryfruits.com`). To host it in a folder instead, build with
  `VITE_BASE=/folder/` as well (see GitHub Pages below).
- Serve `404.html` for unknown addresses with status 404. Most hosts do this
  on their own. Do **not** turn on a "single-page app" rewrite that sends every
  address to `index.html`: each page already has its own HTML file.
- Page addresses end with a slash (`/products/kaju/`). Most hosts redirect
  `/products/kaju` to `/products/kaju/` on their own.
- Files in `dist/assets/` have a content hash in their names and can be cached
  for a year. Cache the HTML files for a short time only.

### GitHub Pages

`.github/workflows/pages.yml` builds the site and publishes it on every push
to `main`. The site then lives at
`https://<owner>.github.io/<repository>/`, in a folder rather than at the root
of a domain, so the workflow builds with two settings:

- `VITE_BASE=/<repository>/` makes every link, script, font and image
  address start with the folder name.
- `VITE_SITE_URL=https://<owner>.github.io/<repository>` is used for canonical
  links, sharing tags and the sitemap.

One-time setup: Settings > Pages > Source = "GitHub Actions". GitHub Pages is
free for public repositories only. If the site moves to its own domain, delete
both settings from the workflow and set `VITE_SITE_URL` to the domain.

## Change the catalogue

| What                                | Where                                   |
| ----------------------------------- | --------------------------------------- |
| Products, prices, pack sizes        | `src/data/products.js` (the header explains every field) |
| Categories (families)               | `src/data/categories.js`                |
| Default highlights/storage per family, search, sorting | `src/data/catalog.js` |
| Shop name, phones, email, address, map, WhatsApp number, price note | `src/config/site.js` |
| Announcement bar, reviews, About text, FAQ, Privacy Policy, Terms | `src/data/content.js` |

After any change, build again and upload the new `dist/`.

### Product photos

Put photos in `src/assets/products/` as WebP:

- `name.webp`, about 1000 px wide, for the product page
- `name-card.webp`, about 600 px wide, for product cards (optional; the large
  one is used when it is missing)

Then list `name.webp` in the product's `images` in `products.js`. The first
photo is the main one. A product with no photos shows the shop's default
picture.

## Before publishing

- Check every price, pack size and nutrition value in `src/data/products.js`
  against the shop's own. The starting data came from the shop website's
  built-in product list; prices of larger packs were worked out from the
  smallest pack's price, and nutrition values are typical USDA values.
- Have the shop owner read the Privacy Policy and Terms in
  `src/data/content.js`. They were written for a catalogue that takes no
  orders.
- 21 of the 88 products have their own photos. The rest show the default
  picture until photos are added.

## What this site deliberately does not have

No cart, checkout, payment gateway, order history or tracking, refunds,
customer accounts, login, admin panel, backend, database or API calls. The
only third-party content is the Google Maps embed on the Contact page.
Addresses such as `/cart/`, `/login/` or `/admin/` return the 404 page.
