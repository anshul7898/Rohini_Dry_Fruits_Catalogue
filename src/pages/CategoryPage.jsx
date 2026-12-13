import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import Seo from '../seo/Seo';
import { listJsonLd } from '../seo/jsonLd';
import { categoryBySlug, categoryImage, productsIn } from '../data/catalog';
import { categoryPath } from '../utils/paths';
import Catalog from '../components/Catalog';
import SearchBar from '../components/SearchBar';
import CategoryShowcase from '../components/CategoryShowcase';
import { scrollToResults, useCatalogFilters } from '../hooks/useCatalogFilters';
import NotFoundPage from './NotFoundPage';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categoryBySlug[slug];
  if (!category) return <NotFoundPage />;
  // Keyed, so moving to another category starts with fresh filters.
  return <CategoryView key={category.slug} category={category} />;
}

function CategoryView({ category }) {
  const state = useCatalogFilters({ lockedCategory: category.slug });
  const searchRef = useRef(null);
  const path = categoryPath(category.slug);
  const items = productsIn(category.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'All Products', path: '/products/' },
    { name: category.name, path },
  ];

  return (
    <>
      <Seo
        title={`${category.name}: ${items.length} products`}
        description={`${category.intro} Browse ${items.length} ${category.name.toLowerCase()} products with pack sizes and prices in the Rohini Dry Fruits catalogue.`}
        path={path}
        image={categoryImage(category)}
        imageAlt={category.name}
        jsonLd={listJsonLd({ name: category.name, path, items, crumbs })}
      />
      <h1 className="visually-hidden">{`${category.name} in the Rohini Dry Fruits catalogue`}</h1>
      <div className="home-search">
        <SearchBar
          value={state.filters.search}
          onChange={(search) => state.set({ search })}
          onSubmit={scrollToResults}
          inputRef={searchRef}
        />
      </div>
      <section className="product-section">
        <CategoryShowcase current={category.slug} />
        <Catalog state={state} lockedCategory={category.slug} title={category.name} />
      </section>
    </>
  );
}
