import { useEffect, useRef } from 'react';
import { useNavigationType } from '../router';

// Sections that were folded into Work. Old links to them land there.
const OLD_IDS: Record<string, string> = {
  about: 'work',
  experience: 'work',
  skills: 'work',
};

// Whether a page using this hook has mounted in this document yet. The
// first load is a POP too, and a shared #link needs its jump.
let loaded = false;

/**
 * The page renders after the browser has already looked for the #fragment,
 * so a shared link like /#projects would open at the top. This jumps to it
 * once the sections exist. Later hash changes in an open tab only need help
 * for the old ids, since the browser scrolls to ids that exist on its own.
 *
 * Back and Forward to a page don't jump: the reader goes back where they
 * were (the browser restores it, and usePageLanding.ts corrects Chromium
 * where it doesn't), and a jump to a #fragment left by a header link they
 * used earlier would undo that.
 */
export function useHashScroll() {
  // How this page was opened. The effect runs once, on mount.
  const navigationType = useNavigationType();
  const openedBy = useRef(navigationType);
  useEffect(() => {
    const restored = loaded && openedBy.current === 'POP';
    loaded = true;
    if (!restored) scrollToHash('open');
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

  target.scrollIntoView();
}
