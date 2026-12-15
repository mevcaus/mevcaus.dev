import { useEffect } from 'react';
import { SITE_TITLE } from '../data/site';

/**
 * Sets the tab's title while a page is shown, and puts SITE_TITLE back when
 * it goes (home doesn't call this; SITE_TITLE is its title). The
 * prerender already writes each page's title into its HTML, so this matters
 * when moving between pages in the app, and for the 404 page, which is
 * served the home page's HTML.
 */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [title]);
}
