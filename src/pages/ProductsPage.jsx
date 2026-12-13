import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from '../seo/Seo';
import { listJsonLd } from '../seo/jsonLd';
import { products } from '../data/catalog';
import Catalog from '../components/Catalog';
import SearchBar from '../components/SearchBar';
import PageIntro from '../components/PageIntro';
import { scrollToResults, useCatalogFilters } from '../hooks/useCatalogFilters';

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'All Products', path: '/products/' },
];

export default function ProductsPage() {
  const state = useCatalogFilters();
  const searchRef = useRef(null);
  const { hash, key } = useLocation();

  // The header's Search button lands here with #search.
  useEffect(() => {
    if (hash !== '#search') return;
    const input = searchRef.current;
    if (!input) return;
    input.scrollIntoView({ block: 'center' });
    input.focus({ preventScroll: true });
  }, [hash, key]);

  return (
    <>
      <Seo
        title="All Products"
        description={`Browse all ${products.length} products in the Rohini Dry Fruits catalogue: nuts, dry fruits, seeds, spices, mixes and wellness staples, with pack sizes and prices.`}
        path="/products/"
        jsonLd={listJsonLd({ name: 'All Products', path: '/products/', items: products, crumbs: CRUMBS })}
      />
      <section className="product-section product-section--page">
        <PageIntro
          crumbs={CRUMBS}
          eyebrow="Our Collection"
          title="All Products"
          text="Browse the full Rohini Dry Fruits range. Search, pick a category or use the filters to narrow it down."
        />
        <div className="home-search home-search--page" id="search">
          <SearchBar
            value={state.filters.search}
            onChange={(search) => state.set({ search })}
            onSubmit={scrollToResults}
            inputRef={searchRef}
          />
        </div>
        <Catalog state={state} />
      </section>
    </>
  );
}
