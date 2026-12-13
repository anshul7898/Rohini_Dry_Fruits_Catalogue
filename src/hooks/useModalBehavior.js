import { useEffect, useRef } from 'react';

/**
 * Standard modal behaviour: lock background scrolling, and close on Escape.
 *
 * Without the scroll lock the page behind a modal scrolls under it, which
 * reads as the modal being broken. Without Escape, a keyboard user has to
 * hunt for the ✕.
 *
 * Nested modals are handled by counting open modals on a data attribute
 * rather than a boolean, so an inner modal closing doesn't unlock the body
 * while an outer one is still open.
 *
 * @param {boolean} isOpen  whether the modal is currently rendered
 * @param {() => void} [onClose]  called on Escape; omit to disable that
 * @param {{current: HTMLElement | null}} [dialogRef]  the modal's own
 *   container - if given, focus moves into it on open (so a screen reader
 *   announces the dialog immediately instead of the user having to stumble
 *   onto it) and back to whatever was focused before the modal opened once
 *   it closes, however it closes (OK button, Escape, backdrop click, or an
 *   auto-dismiss timer) - otherwise focus would be dropped onto <body>.
 */
export default function useModalBehavior(isOpen, onClose, dialogRef) {
  // Scroll lock
  useEffect(() => {
    if (!isOpen) return undefined;

    const { body } = document;
    const depth = Number(body.dataset.modalDepth || 0) + 1;
    body.dataset.modalDepth = String(depth);

    if (depth === 1) {
      // Compensate for the disappearing scrollbar so the page doesn't
      // visibly shift sideways when the modal opens.
      const gap = window.innerWidth - document.documentElement.clientWidth;
      body.dataset.prevOverflow = body.style.overflow;
      body.dataset.prevPaddingRight = body.style.paddingRight;
      body.style.overflow = 'hidden';
      if (gap > 0) body.style.paddingRight = `${gap}px`;
    }

    return () => {
      const remaining = Number(body.dataset.modalDepth || 1) - 1;
      if (remaining > 0) {
        body.dataset.modalDepth = String(remaining);
        return;
      }
      delete body.dataset.modalDepth;
      body.style.overflow = body.dataset.prevOverflow || '';
      body.style.paddingRight = body.dataset.prevPaddingRight || '';
      delete body.dataset.prevOverflow;
      delete body.dataset.prevPaddingRight;
    };
  }, [isOpen]);

  // Escape to close
  useEffect(() => {
    if (!isOpen || typeof onClose !== 'function') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Focus management. The opener is kept in a ref and only taken from
  // outside the dialog: when React runs this effect a second time (Strict
  // Mode in development, or a dialogRef change) focus is already inside the
  // dialog, and recording that control as "where to go back to" left focus
  // on <body> once the dialog closed.
  const openerRef = useRef(null);
  useEffect(() => {
    if (!isOpen || !dialogRef) return undefined;
    const node = dialogRef.current;
    if (!node?.contains(document.activeElement)) openerRef.current = document.activeElement;
    const previouslyFocused = openerRef.current;
    const focusable = node?.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const target = focusable || node;
    target?.focus();
    // A dialog that slides or fades in (the cart drawer) can still be
    // visibility:hidden on this first frame, and a hidden element refuses
    // focus - after Add to Cart the drawer opened with focus left on the page
    // behind it. Tried again for a few frames until it is shown.
    let frame = 0;
    let tries = 0;
    const retry = () => {
      if (!node || node.contains(document.activeElement) || tries >= 10) return;
      tries += 1;
      target?.focus();
      frame = requestAnimationFrame(retry);
    };
    if (node && !node.contains(document.activeElement)) frame = requestAnimationFrame(retry);

    return () => {
      cancelAnimationFrame(frame);
      if (
        previouslyFocused instanceof HTMLElement &&
        document.contains(previouslyFocused)
      ) {
        // preventScroll: handing focus back must never move the page. On
        // iPhone Safari it scrolled to the button that opened the dialog,
        // even when the dialog was closed by going to another page ("View
        // full details"), which then opened part-way down.
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, dialogRef]);
}
