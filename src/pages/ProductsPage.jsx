import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from '../seo/Seo';
import { listJsonLd } from '../seo/jsonLd';
import { products } from '../data/catalog';
import Catalog from '../components/Catalog';
import SearchBar from '../components/SearchBar';
import CategoryShowcase from '../components/CategoryShowcase';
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
      <h1 className="visually-hidden">All products in the Rohini Dry Fruits catalogue</h1>
      <div className="home-search" id="search">
        <SearchBar
          value={state.filters.search}
          onChange={(search) => state.set({ search })}
          onSubmit={scrollToResults}
          inputRef={searchRef}
        />
      </div>
      <section className="product-section">
        <CategoryShowcase />
        <Catalog state={state} />
      </section>
    </>
  );
}
