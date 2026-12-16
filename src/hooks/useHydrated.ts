import { useSyncExternalStore } from 'react';

const noSubscribe = () => () => {};

/**
 * False while React takes over prerendered HTML, true once it has (and from
 * the start on a page rendered in the browser). Anything the build can't
 * know, like the theme, waits for it, so the first render matches the HTML.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}
