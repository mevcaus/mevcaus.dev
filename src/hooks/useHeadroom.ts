import { useEffect, type RefObject } from 'react';

// Where the header doesn't stick on its own (SiteHeader.css): phones held
// upright. Short windows keep a header that scrolls away.
export const HEADROOM_QUERY = '(width <= 40em) and (height > 32em)';

// Scrolling down this far hides the header. Coming back takes a real
// scroll up, not a nudge back a line to re-read.
const HIDE_AFTER = 8;
const SHOW_AFTER = 40;

// A scroll this soon after focus moves is the browser bringing the focused
// element into view, not the reader.
const FOCUS_SCROLL_MS = 100;

/**
 * On phones the header sticks to the top but steps out of the way: it
 * hides while the reader scrolls down and comes back as soon as they
 * scroll up, so Contact is one tap away without covering what they read.
 * Jumps aren't the reader scrolling up, so they never bring it back: a
 * #link or Back moves more than half a screen at once, and Tab scrolls
 * right after focus moves. The header shows whenever keyboard focus is
 * inside it (SiteHeader.css). Without JavaScript it scrolls away as before.
 */
export function useHeadroom(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    const query = window.matchMedia(HEADROOM_QUERY);
    let lastY = window.scrollY;
    let frame = 0;
    let focusAt = -Infinity;

    const set = (state: 'shown' | 'hidden') => {
      if (header.dataset.headroom !== state) header.dataset.headroom = state;
    };

    const update = () => {
      frame = 0;
      // iOS bounces past both ends; the bounce isn't the reader scrolling.
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), end);
      const delta = y - lastY;
      const jumped =
        performance.now() - focusAt < FOCUS_SCROLL_MS || Math.abs(delta) > window.innerHeight / 2;
      if (y <= header.offsetHeight) set('shown');
      else if (jumped || delta >= HIDE_AFTER) set('hidden');
      else if (delta <= -SHOW_AFTER) set('shown');
      else return;
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Focus that lands under the shown header (Tab doesn't scroll to an
    // element already in view) hides it, so the ring is never covered.
    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || header.contains(target)) return;
      focusAt = performance.now();
      requestAnimationFrame(() => {
        if (target.getBoundingClientRect().top < header.getBoundingClientRect().bottom) {
          set('hidden');
          lastY = window.scrollY;
        }
      });
    };

    const start = () => {
      lastY = window.scrollY;
      // Turning a phone upright mid-page starts it hidden, without the
      // slide (data-headroom-instant, SiteHeader.css), so it doesn't flash
      // over the page. The reflow applies it before the flag goes.
      header.dataset.headroomInstant = '';
      set(lastY <= header.offsetHeight ? 'shown' : 'hidden');
      void header.offsetHeight;
      delete header.dataset.headroomInstant;
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('focusin', onFocus);
    };
    const stop = () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(frame);
      frame = 0;
      delete header.dataset.headroom;
    };
    const onChange = () => (query.matches ? start() : stop());

    if (query.matches) start();
    query.addEventListener('change', onChange);
    return () => {
      query.removeEventListener('change', onChange);
      stop();
    };
  }, [ref]);
}
