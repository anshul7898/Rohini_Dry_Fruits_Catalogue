import { useSyncExternalStore } from 'react';

const noSubscribe = () => () => {};

/**
 * False while the page is drawn at build time and during the browser's first
 * (hydrating) render, true after that. For anything only the browser knows
 * (the address's query, the share sheet): reading it any earlier would make
 * the browser's first render differ from the prerendered HTML.
 */
export function useHydrated() {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}

/** A browser-only value: `server` until hydrated, then `read()`. */
export function useBrowserValue(read, server, subscribe = noSubscribe) {
  return useSyncExternalStore(subscribe, read, () => server);
}
