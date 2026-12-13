import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Seo from '../seo/Seo';
import { products } from '../data/catalog';
import { siteJsonLd } from '../seo/jsonLd';
import Hero from '../components/Hero';
import Catalog from '../components/Catalog';
import SearchBar from '../components/SearchBar';
import { scrollToResults, useCatalogFilters } from '../hooks/useCatalogFilters';
import { jumpTo } from '../hooks/useJump';
import CategoryShowcase from '../components/CategoryShowcase';
import ProductRail from '../components/ProductRail';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { HomeReviews, HomeStory } from '../components/HomeSections';

const favourites = products.filter((p) => p.featured && p.hasPhoto);

export default function HomePage() {
  const state = useCatalogFilters();
  const searchRef = useRef(null);

  // Arrived from "Products" or "Search" on another page: scroll there, then
  // forget it so a reload does not scroll again.
  const navigate = useNavigate();
  const { state: navState, pathname } = useLocation();
  const pending = navState?.jump;
  useEffect(() => {
    if (!pending) return undefined;
    const t = setTimeout(() => {
      jumpTo(pending);
      navigate(pathname, { replace: true, state: null, preventScrollReset: true });
    }, 120);
    return () => clearTimeout(t);
  }, [pending, pathname, navigate]);

  return (
    <>
      <Seo path="/" jsonLd={siteJsonLd()} />
      <h1 className="visually-hidden">Rohini Dry Fruits: catalogue of premium dry fruits, nuts and spices from Nagpur</h1>
      <Hero />
      <div className="home-search">
        <SearchBar
          value={state.filters.search}
          onChange={(search) => state.set({ search })}
          onSubmit={scrollToResults}
          inputRef={searchRef}
        />
      </div>
      <section id="products" className="product-section">
        <CategoryShowcase />
        {favourites.length >= 3 && (
          <Reveal>
            <ProductRail eyebrow="Customer favourites" title="Best sellers & premium picks" subtitle="The packs our regulars come back for.">
              {favourites.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </ProductRail>
          </Reveal>
        )}
        <Catalog state={state} />
      </section>
      <HomeStory />
      <HomeReviews />
    </>
  );
}
