import { useEffect } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Open traps, innermost last: only the topmost one handles Tab, so a
// confirmation opened over a dialog keeps focus to itself.
const stack = [];

/**
 * Keeps keyboard focus inside a dialog while it is open: focus moves in on
 * open, Tab / Shift+Tab step through its controls in order and wrap at the
 * ends, and focus returns to the control that opened it on close.
 */
export default function useFocusTrap(ref, active = true) {
  useEffect(() => {
    const node = ref.current;
    if (!active || !node) return undefined;
    // Only an opener outside the dialog is worth returning to; a control
    // inside it (focus already moved in by useModalBehavior, or by a
    // repeated run of this effect) is gone once the dialog closes.
    const opener = node.contains(document.activeElement) ? null : document.activeElement;
    stack.push(node);
    // A radio group is one Tab stop, as browsers treat it: only its checked
    // radio (or its first, if none is checked) is in the list.
    const tabStop = (el) => {
      if (el.type !== 'radio' || !el.name) return true;
      const group = [...node.querySelectorAll('input[type="radio"]')].filter((r) => r.name === el.name);
      const checked = group.find((r) => r.checked);
      return checked ? el === checked : el === group[0];
    };
    const items = () =>
      [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length && tabStop(el));
    if (!node.contains(document.activeElement)) (items()[0] || node).focus();

    // Every Tab is moved here rather than left to the browser: Safari, as set
    // up out of the box, tabs only between text fields and skipped from a
    // dialog's buttons straight to a search box on the page behind it.
    const onKeyDown = (e) => {
      if (e.key !== 'Tab' || stack[stack.length - 1] !== node) return;
      e.preventDefault();
      const list = items();
      if (!list.length) {
        node.focus();
        return;
      }
      const at = list.indexOf(document.activeElement);
      let next;
      if (e.shiftKey) next = at <= 0 ? list.length - 1 : at - 1;
      else next = at === -1 || at === list.length - 1 ? 0 : at + 1;
      list[next].focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      stack.splice(stack.indexOf(node), 1);
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [ref, active]);
}
