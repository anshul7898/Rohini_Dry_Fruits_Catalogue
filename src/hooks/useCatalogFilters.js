import { useEffect, useState } from 'react';
import { useHydrated } from './useHydrated';
import { SORTS, categoryBySlug } from '../data/catalog';

export const SEARCH_MAX = 80;

export const EMPTY_FILTERS = { search: '', category: '', tag: '', minPrice: '', maxPrice: '', sort: 'default' };

/** Filter state for a catalogue view, read from (and written back to) the address's query. */
export function useCatalogFilters({ lockedCategory = '' } = {}) {
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, category: lockedCategory });

  // Once the page is alive in the browser (the prerendered page has no
  // query), pick up ?q= ?tag= ?category= ?sort= from the address.
  const hydrated = useHydrated();
  const [fromUrl, setFromUrl] = useState(false);
  if (hydrated && !fromUrl) {
    setFromUrl(true);
    const q = new URLSearchParams(window.location.search);
    const next = {};
    if (q.get('q')) next.search = q.get('q').slice(0, SEARCH_MAX);
    if (q.get('tag')) next.tag = q.get('tag');
    if (!lockedCategory && categoryBySlug[q.get('category')]) next.category = q.get('category');
    if (SORTS.some((s) => s.value === q.get('sort'))) next.sort = q.get('sort');
    if (Object.keys(next).length) setFilters((f) => ({ ...f, ...next }));
  }

  // Keep the address in step, so Back from a product returns to the same list.
  useEffect(() => {
    if (!fromUrl) return;
    const q = new URLSearchParams();
    if (filters.search.trim()) q.set('q', filters.search.trim());
    if (filters.tag) q.set('tag', filters.tag);
    if (!lockedCategory && filters.category) q.set('category', filters.category);
    if (filters.sort !== 'default') q.set('sort', filters.sort);
    const query = q.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, '', url);
    }
  }, [filters, lockedCategory, fromUrl]);

  const set = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const clear = () => setFilters({ ...EMPTY_FILTERS, category: lockedCategory });
  return { filters, set, clear };
}

export function scrollToResults() {
  document.getElementById('product-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

