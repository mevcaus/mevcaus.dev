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
 * once the sections exist.
 */
export function useHashScroll() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const id = OLD_IDS[hash] ?? hash;
    const target = document.getElementById(id);
    if (!target) return;

    if (id !== hash) {
      window.history.replaceState(window.history.state, '', `#${id}`);
    }

    // Jump, don't glide: the page is just opening.
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    target.scrollIntoView();
    root.style.scrollBehavior = '';
  }, []);
}
