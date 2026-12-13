import { useEffect, useState } from 'react';

/**
 * True once the element has scrolled into view, and stays true - these drive
 * one-shot entrance effects (reveals, count-ups), which must not replay every
 * time the element leaves and re-enters the viewport.
 *
 * Takes the element itself rather than a ref, so it is meant to be paired
 * with a callback ref: `const [el, setEl] = useState(null)` ... `ref={setEl}`.
 * That way an element that mounts late (after a fetch) is still observed.
 *
 * Without IntersectionObserver support it reports visible immediately, so
 * content is never left hidden.
 */
export function useInView(element, { rootMargin = '0px 0px -8% 0px', threshold = 0.08 } = {}) {
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  );

  useEffect(() => {
    if (inView || !element) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, inView, rootMargin, threshold]);

  return inView;
}
