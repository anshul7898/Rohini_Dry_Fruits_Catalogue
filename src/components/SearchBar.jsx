import { useEffect, useState } from 'react';
import { SEARCH_MAX } from '../hooks/useCatalogFilters';
import Icon from './Icon';

const SEARCH_HINTS = ['almonds', 'cashews', 'garam masala', 'pistachios', 'dates', 'chia seeds'];

/** The catalogue's search box (as on the shop website). */
export default function SearchBar({ value, onChange, onSubmit, inputRef }) {
  const [hint, setHint] = useState(0);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setHint((h) => (h + 1) % SEARCH_HINTS.length), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="pg-search-bar" role="search">
      <span className="pg-search-icon">
        <Icon name="search" size={20} />
      </span>
      <input
        ref={inputRef}
        id="catalog-search"
        type="search"
        className="pg-search-input"
        placeholder={`Search ${focused ? 'products' : SEARCH_HINTS[hint]}…`}
        aria-label="Search products"
        maxLength={SEARCH_MAX}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value.slice(0, SEARCH_MAX))}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSubmit?.();
        }}
      />
      {value && (
        <button
          type="button"
          className="pg-search-clear"
          onClick={() => {
            onChange('');
            inputRef?.current?.focus();
          }}
          aria-label="Clear search"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}

