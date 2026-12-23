import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useNavigationType, linkLeftFrom, takeScrollLeftFrom } from '../router';
import { hashTarget } from './useHashScroll';

const HEADING = 'h1, h2, h3';
// What a link can land on: a heading, or a code block's caption.
const LANDING = `${HEADING}, figcaption`;
// An element focusLanding focused, which keeps its tabindex until it blurs.
const LANDED = `:is(${LANDING})[tabindex="-1"]`;

/**
 * After a link opens a page or jumps within one, focus moves to the heading
 * the reader lands on: the page's h1, or the heading of the #section the
 * link points at (the same element useHashScroll scrolls to), or that
 * heading itself, or a code caption a post's update links back to. A
 * screen reader then announces it, and Tab carries on from there instead
 * of from the top. It only focuses, so it never fights the scroll.
 */
function focusLanding(hash: string) {
  const landing = hashTarget(hash) ?? document.getElementById('main');
  const target = landing?.matches(LANDING) ? landing : landing?.querySelector(HEADING);
  if (!(target instanceof HTMLElement)) return;
  // Focusable for this one landing only, so a click on it later does nothing.
  target.tabIndex = -1;
  target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  target.focus({ preventScroll: true });
}

/**
 * After Back or Forward, focus goes back to the link the reader left this
 * page from, so a reader back from a post is on the link they opened it
 * with. When the page was left some other way (Back, Forward, or a plain
 * #anchor), or the link can't take focus, it goes where a link would land.
 */
function focusReturn(hash: string) {
  const link = linkLeftFrom();
  link?.focus({ preventScroll: true });
  if (!link || document.activeElement !== link) focusLanding(hash);
}

/**
 * A plain #link on the same page (the header's sections, the skip link, a
 * post's "Updated") is the browser's own jump, which scrolls and then
 * focuses the page itself: no ring for a keyboard user, and VoiceOver says
 * nothing. Once the jump is done, focus goes where a link from another page
 * would land. "#top" has no element; the browser's jump to the top is left
 * as it is.
 *
 * Back and Forward between #entries restore the scroll position but not
 * focus, so a heading focused here would stay focused off screen, and Tab
 * would jump to it. They let go of it instead, as the browser's jump does.
 */
function useSamePageLinkFocus() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      const hash = link?.getAttribute('href') ?? '';
      if (!hash.startsWith('#') || !hashTarget(hash)) return;
      requestAnimationFrame(() => focusLanding(hash));
    };
    const onPopState = () => {
      const active = document.activeElement;
      if (active instanceof HTMLElement && active.matches(LANDED)) active.blur();
    };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
}

/**
 * Where the reader lands after a navigation: the scroll position and the
 * focused element. Called once, from the layout every page shares: a
 * second call would add the click and popstate listeners twice and focus
 * twice.
 */
export function usePageLanding() {
  const pathname = usePathname();
  const navigationType = useNavigationType();
  const previous = useRef(pathname);
  useSamePageLinkFocus();

  // A new page starts at the top, unless the link points at a section.
  // Back and Forward (POP) leave the browser's own scroll restore alone.
  // Before paint, so the old scroll position never shows.
  useLayoutEffect(() => {
    const left = previous.current;
    previous.current = pathname;
    const { hash } = window.location;
    if (navigationType === 'POP') {
      // The first load and #anchor jumps keep the path, and their focus.
      if (left !== pathname) {
        focusReturn(hash);
        // Back or Forward to an entry a #link made: Chromium moves focus to
        // the page itself, in the same task, and the first time it comes
        // back to that entry it jumps to the #section instead of where the
        // reader was. Put both back a frame later, before it's painted,
        // unless the reader has clicked meanwhile.
        if (hash) {
          const cancel = () => cancelAnimationFrame(frame);
          const frame = requestAnimationFrame(() => {
            window.removeEventListener('pointerdown', cancel, true);
            const y = takeScrollLeftFrom();
            if (y !== null && Math.abs(window.scrollY - y) > 1) {
              window.scrollTo({ top: y, behavior: 'instant' });
            }
            if (document.activeElement === document.body) focusReturn(hash);
          });
          window.addEventListener('pointerdown', cancel, { capture: true, once: true });
        }
      }
      return;
    }
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
    if (navigationType === 'PUSH') focusLanding(hash);
  }, [pathname, navigationType]);
}
