import { useEffect } from 'react';

// Cards that carry a soft glow under the pointer, and the subset that also
// tilts toward it. CSS (effects.css) reads what is set here: --px/--py (the
// pointer's spot, as a percentage of the card) and --tilt-x/--tilt-y (in
// degrees), plus data-pointer while the pointer is over the card.
export const SPOTLIGHT_SELECTOR = '.cat-tile, .home-review, .home-story__stat';
export const TILT_SELECTOR = '.cat-tile';
export const MAX_TILT_DEG = 7;

/** Where a pointer sits on a box: the glow position and the tilt toward it. */
export function pointerVars(clientX, clientY, rect, maxTilt = MAX_TILT_DEG) {
  const x = Math.min(1, Math.max(0, (clientX - rect.left) / (rect.width || 1)));
  const y = Math.min(1, Math.max(0, (clientY - rect.top) / (rect.height || 1)));
  return {
    px: `${(x * 100).toFixed(1)}%`,
    py: `${(y * 100).toFixed(1)}%`,
    // Top edge tips away, the side under the pointer dips toward the viewer.
    tiltX: `${((0.5 - y) * 2 * maxTilt).toFixed(2)}deg`,
    tiltY: `${((x - 0.5) * 2 * maxTilt).toFixed(2)}deg`,
  };
}

function clear(el) {
  el.removeAttribute('data-pointer');
  for (const name of ['--px', '--py', '--tilt-x', '--tilt-y']) el.style.removeProperty(name);
}

/**
 * One delegated listener for the storefront's pointer effects. Mouse only:
 * touch has no hover, and anyone who asked for reduced motion gets flat cards.
 */
export function usePointerEffects(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !window.matchMedia) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = null;
    let frame = 0;
    let lastEvent = null;

    const release = () => {
      if (current) clear(current);
      current = null;
    };

    const update = () => {
      frame = 0;
      const e = lastEvent;
      const target = e?.target instanceof Element ? e.target.closest(SPOTLIGHT_SELECTOR) : null;
      if (current && current !== target) release();
      if (!target) return;
      current = target;
      // The card's untilted box (its layout size, centred where it is drawn),
      // so the tilt does not feed back into where the pointer seems to be.
      const box = target.getBoundingClientRect();
      const rect = {
        left: box.left + (box.width - target.offsetWidth) / 2,
        top: box.top + (box.height - target.offsetHeight) / 2,
        width: target.offsetWidth,
        height: target.offsetHeight,
      };
      const v = pointerVars(e.clientX, e.clientY, rect);
      target.style.setProperty('--px', v.px);
      target.style.setProperty('--py', v.py);
      if (target.matches(TILT_SELECTOR)) {
        target.style.setProperty('--tilt-x', v.tiltX);
        target.style.setProperty('--tilt-y', v.tiltY);
      }
      target.setAttribute('data-pointer', '');
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches) {
        release();
        return;
      }
      lastEvent = e;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
    window.addEventListener('blur', release);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', release);
      window.removeEventListener('blur', release);
      if (frame) cancelAnimationFrame(frame);
      release();
    };
  }, [enabled]);
}
