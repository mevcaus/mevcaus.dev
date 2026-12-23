import { useEffect } from 'react';

/**
 * Asks search engines not to index the page while it's shown, and takes the
 * tag away when it goes. 404.html already has the tag in its HTML
 * (scripts/prerender.mjs), so this matters when moving between pages in the
 * app: a post opened from the 404 page shouldn't carry it, and the 404 page
 * reached from a post should.
 */
export function useNoIndex(): void {
  useEffect(() => {
    let meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.append(meta);
    }
    meta.content = 'noindex';
    return () => meta.remove();
  }, []);
}
