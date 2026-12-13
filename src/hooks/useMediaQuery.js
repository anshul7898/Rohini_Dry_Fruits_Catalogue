import { useEffect, useState } from 'react';

/** Live result of a CSS media query, e.g. useMediaQuery('(max-width: 600px)'). */
export function useMediaQuery(query) {
  // False until mounted: the prerendered HTML has no screen size, and the
  // first render in the browser must match it (hydration).
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
