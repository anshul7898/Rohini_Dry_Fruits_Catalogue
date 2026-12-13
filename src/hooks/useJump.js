import { useLocation, useNavigate } from 'react-router-dom';
import { isPlainClick } from '../utils/paths';
import { scrollToResults } from './useCatalogFilters';

/** Scroll to the product list or the search box on the home page. */
export function jumpTo(target) {
  if (target === 'search') {
    const input = document.getElementById('catalog-search');
    if (!input) return;
    input.scrollIntoView({ block: 'center', behavior: 'smooth' });
    input.focus({ preventScroll: true });
  } else {
    scrollToResults();
  }
}

/**
 * Like the shop website, "Products" and "Search" do not open another page:
 * on the home page they scroll to the product list or the search box, and
 * from any other page they go home and then scroll there. Used as
 * <Link to="/" onClick={jump('products')}>, so the link still works when
 * opened in a new tab (it opens the home page).
 */
export default function useJump() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (target, after) => (e) => {
    if (e.defaultPrevented || !isPlainClick(e)) return;
    e.preventDefault();
    after?.();
    if (pathname === '/') jumpTo(target);
    else navigate('/', { state: { jump: target } });
  };
}
