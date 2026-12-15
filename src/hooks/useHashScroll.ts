import { useEffect } from 'react';

// Sections that were folded into Work. Old links to them land there.
const OLD_IDS: Record<string, string> = {
  about: 'work',
  experience: 'work',
  skills: 'work',
};

/**
 * The page renders after the browser has already looked for the #fragment,
 * so a shared link like /#projects would open at the top. This jumps to it
 * once the sections exist. Later hash changes in an open tab only need help
 * for the old ids, since the browser scrolls to ids that exist on its own.
 */
export function useHashScroll() {
  useEffect(() => {
    scrollToHash('open');
    const onHashChange = () => scrollToHash('change');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
}

/** The element a #fragment points at, with old ids sent where they went. */
export function hashTarget(hash: string): HTMLElement | null {
  const id = hash.slice(1);
  return id ? document.getElementById(OLD_IDS[id] ?? id) : null;
}

function scrollToHash(when: 'open' | 'change') {
  const hash = window.location.hash.slice(1);
  if (!hash) return;

  const id = OLD_IDS[hash] ?? hash;
  if (when === 'change' && id === hash) return;

  const target = hashTarget(`#${hash}`);
  if (!target) return;

  if (id !== hash) {
    // replaceState doesn't fire another hashchange.
    window.history.replaceState(window.history.state, '', `#${id}`);
  }

  if (when === 'change') {
    // The page's own scroll behavior (smooth, or instant with reduced motion).
    target.scrollIntoView();
    return;
  }

  // Jump, don't glide: the page is just opening.
  const root = document.documentElement;
  root.style.scrollBehavior = 'auto';
  target.scrollIntoView();
  root.style.scrollBehavior = '';
}
