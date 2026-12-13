import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import useJump from '../hooks/useJump';
import {
  ALL_TAGS,
  QUICK_PICKS,
  SORTS,
  categories,
  categoryBySlug,
  categoryCounts,
  filterProducts,
  packInRange,
  products as allProducts,
  tagKey,
} from '../data/catalog';
import { categoryPath } from '../utils/paths';
import { scrollToResults } from '../hooks/useCatalogFilters';
import ProductCard from './ProductCard';
import Icon from './Icon';
import '../styles/ProductGrid.css';

const PAGE_SIZE = 24;

function FilterClear({ title, onClear }) {
  return (
    <button type="button" className="catalog-sidebar__clear" onClick={onClear} aria-label={`Clear the ${title} filter`}>
      <Icon name="close" size={12} />
      Clear
    </button>
  );
}

/**
 * The catalogue list: category, quick picks, price, sort and tag filters in
 * a sidebar, and the products in a grid. On a category page the category is
 * fixed and its pills lead to the other category pages.
 */
export default function Catalog({ state, lockedCategory = '', title = 'All Products' }) {
  const jump = useJump();
  const { filters, set, clear } = state;
  const [showFilters, setShowFilters] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const source = allProducts;
  const list = useMemo(() => filterProducts(source, filters), [source, filters]);
  const filterKey = JSON.stringify(filters);
  const [lastKey, setLastKey] = useState(filterKey);
  if (lastKey !== filterKey) {
    setLastKey(filterKey);
    setVisible(PAGE_SIZE);
  }

  // Count per category for the current search and tag, as the pills show.
  const counts = useMemo(() => {
    const base = filterProducts(source, { ...filters, category: '' });
    const out = {};
    for (const p of base) out[p.categorySlug] = (out[p.categorySlug] || 0) + 1;
    return { all: base.length, ...out };
  }, [source, filters]);

  const activeCount =
    (filters.search.trim() ? 1 : 0) +
    (!lockedCategory && filters.category ? 1 : 0) +
    (filters.tag ? 1 : 0) +
    (filters.minPrice !== '' || filters.maxPrice !== '' ? 1 : 0) +
    (filters.sort !== 'default' ? 1 : 0);

  const pickCategory = (slug) => {
    set({ category: slug });
    scrollToResults();
  };
  const pickTag = (tag) => set({ tag: filters.tag && tagKey(filters.tag) === tagKey(tag) ? '' : tag });
  const priceInput = (key) => (e) => {
    const v = e.target.value.replace(/[^\d]/g, '').slice(0, 7);
    set({ [key]: v });
  };
  const quickPickOn = QUICK_PICKS.some((f) => tagKey(f.value) === tagKey(filters.tag));
  const heading = filters.category ? categoryBySlug[filters.category]?.name || title : title;
  const shown = list.slice(0, visible);

  const categoryPill = (slug, label, count) => {
    const on = slug ? filters.category === slug : !filters.category;
    const className = `catalog-sidebar__pill${on ? ' catalog-sidebar__pill--active' : ''}`;
    const inner = (
      <>
        {label}
        <span className="catalog-sidebar__pill-count">{count || 0}</span>
      </>
    );
    // A category page links to the others; elsewhere the list filters in place.
    if (lockedCategory) {
      return (
        <Link
          key={slug || 'all'}
          className={className}
          to={slug ? categoryPath(slug) : '/'}
          onClick={slug ? undefined : jump('products')}
          aria-current={on ? 'page' : undefined}
        >
          {inner}
        </Link>
      );
    }
    return (
      <button key={slug || 'all'} type="button" className={className} aria-pressed={on} onClick={() => pickCategory(slug)}>
        {inner}
      </button>
    );
  };

  const quickCat = (slug, label, count) => {
    const on = slug ? filters.category === slug : !filters.category;
    const className = `catalog-quickcat${on ? ' catalog-quickcat--active' : ''}`;
    const inner = (
      <>
        {label}
        {slug && <span className="catalog-quickcat__count">{count || 0}</span>}
      </>
    );
    if (lockedCategory) {
      return (
        <Link
          key={slug || 'all'}
          className={className}
          to={slug ? categoryPath(slug) : '/'}
          onClick={slug ? undefined : jump('products')}
          aria-current={on ? 'page' : undefined}
        >
          {inner}
        </Link>
      );
    }
    return (
      <button key={slug || 'all'} type="button" className={className} aria-pressed={on} onClick={() => set({ category: slug })}>
        {inner}
      </button>
    );
  };

  return (
    <>
      <button
        type="button"
        className={`catalog-filter-toggle${showFilters ? ' catalog-filter-toggle--open' : ''}`}
        onClick={() => setShowFilters((v) => !v)}
        aria-expanded={showFilters}
        aria-controls="catalog-sidebar"
      >
        <Icon name="filter" size={17} />
        {showFilters ? 'Hide filters' : 'Filters'}
        {activeCount > 0 && <span className="catalog-filter-toggle__count">{activeCount}</span>}
      </button>

      <div className="catalog-quickcats">
        {quickCat('', 'All', counts.all)}
        {categories.map((c) => quickCat(c.slug, c.name, lockedCategory ? categoryCounts[c.slug] : counts[c.slug]))}
      </div>

      <div className="catalog-layout">
        <aside id="catalog-sidebar" className={`catalog-sidebar${showFilters ? ' catalog-sidebar--open' : ''}`} aria-label="Filters">
          <div className="catalog-sidebar__card">
            <h3>Category</h3>
            {!lockedCategory && filters.category && <FilterClear title="Category" onClear={() => set({ category: '' })} />}
            <div className="catalog-sidebar__pills">
              {categoryPill('', 'All', lockedCategory ? allProducts.length : counts.all)}
              {categories.map((c) => categoryPill(c.slug, c.name, lockedCategory ? categoryCounts[c.slug] : counts[c.slug]))}
            </div>
          </div>

          <div className="catalog-sidebar__card">
            <h3>Quick picks</h3>
            {quickPickOn && <FilterClear title="Quick picks" onClear={() => set({ tag: '' })} />}
            <div className="catalog-sidebar__pills">
              {QUICK_PICKS.map((f) => {
                const on = tagKey(filters.tag) === tagKey(f.value);
                return (
                  <button
                    key={f.value}
                    type="button"
                    className={`catalog-sidebar__pill${on ? ' catalog-sidebar__pill--active' : ''}`}
                    aria-pressed={on}
                    onClick={() => set({ tag: on ? '' : f.value })}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="catalog-sidebar__card">
            <h3>Price</h3>
            {(filters.minPrice !== '' || filters.maxPrice !== '') && (
              <FilterClear title="Price" onClear={() => set({ minPrice: '', maxPrice: '' })} />
            )}
            <div className="catalog-price-grid">
              <input
                type="text"
                inputMode="numeric"
                className="pg-price-input"
                placeholder="Min ₹"
                aria-label="Minimum price in rupees"
                value={filters.minPrice}
                onChange={priceInput('minPrice')}
              />
              <input
                type="text"
                inputMode="numeric"
                className="pg-price-input"
                placeholder="Max ₹"
                aria-label="Maximum price in rupees"
                value={filters.maxPrice}
                onChange={priceInput('maxPrice')}
              />
            </div>
          </div>

          <div className="catalog-sidebar__card">
            <h3>Sort</h3>
            {filters.sort !== 'default' && <FilterClear title="Sort" onClear={() => set({ sort: 'default' })} />}
            <select
              className="pg-sort-select pg-sort-select--full"
              aria-label="Sort products by"
              value={filters.sort}
              onChange={(e) => set({ sort: e.target.value })}
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="catalog-sidebar__card">
            <h3>Smart tags</h3>
            {filters.tag && !quickPickOn && <FilterClear title="Smart tags" onClear={() => set({ tag: '' })} />}
            <div className="catalog-sidebar__pills">
              {ALL_TAGS.map((name) => {
                const on = tagKey(filters.tag) === tagKey(name);
                return (
                  <button
                    key={tagKey(name)}
                    type="button"
                    className={`catalog-sidebar__pill${on ? ' catalog-sidebar__pill--active' : ''}`}
                    aria-pressed={on}
                    onClick={() => set({ tag: on ? '' : name })}
                  >
                    #{name}
                  </button>
                );
              })}
            </div>
          </div>

          {activeCount > 0 && (
            <button type="button" className="pg-clear-all-btn pg-clear-all-btn--sidebar" onClick={clear}>
              Clear all ({activeCount})
            </button>
          )}
        </aside>

        <div className="catalog-main">
          <div className="catalog-results-head" id="product-results">
            <div>
              <p className="catalog-results-head__eyebrow" aria-live="polite">
                Showing {shown.length} of {list.length} {list.length === 1 ? 'product' : 'products'}
              </p>
              <h3>{filters.tag ? `${heading}: #${filters.tag}` : heading}</h3>
            </div>
            {activeCount > 0 && (
              <button type="button" className="pg-clear-all-btn" onClick={clear}>
                Clear Filters
              </button>
            )}
          </div>

          {list.length === 0 ? (
            <div className="pg-no-results" role="status">
              <span className="pg-no-results-icon">
                <Icon name="search" size={40} strokeWidth={1.4} />
              </span>
              <p>
                {filters.search.trim() ? `No products match “${filters.search.trim()}”.` : 'No products match your filters.'}{' '}
                Try another word, or ask us: we stock more than is listed here.
              </p>
              <button type="button" className="pg-clear-all-btn" onClick={clear}>
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {shown.map((p, i) => {
                  // Inside a price filter, the card opens on the pack that matched.
                  const size = packInRange(p, filters.minPrice, filters.maxPrice)?.size || '';
                  return (
                    <ProductCard
                      key={`${p.id}:${size}`}
                      product={p}
                      index={i % PAGE_SIZE}
                      onTagClick={pickTag}
                      activeTag={filters.tag}
                      initialSize={size}
                    />
                  );
                })}
              </div>
              {visible < list.length && (
                <div className="catalog-load-more">
                  <button type="button" className="catalog-load-more__btn" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Load more products
                  </button>
                </div>
              )}
            </>
          )}
          <p className="cat-price-note">
            <Icon name="info" size={15} />
            Prices are indicative and may change. This catalogue is for viewing only: contact the shop to buy.
          </p>
        </div>
      </div>
    </>
  );
}
