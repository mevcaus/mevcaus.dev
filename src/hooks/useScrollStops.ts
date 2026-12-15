import { useEffect, type RefObject } from 'react';

/**
 * Shiki makes each code block a tab stop, so a keyboard can scroll it
 * sideways. The lines wrap, so at default text settings no block scrolls
 * and the stops do nothing. Larger text (a minimum font size, wider text
 * spacing) can still make one scroll, and Safari doesn't make a scroller a
 * tab stop by itself. So the prerendered page keeps every stop (it works
 * without JS), and once the app runs, only blocks that scroll keep theirs.
 *
 * Blocks are checked when their size changes, when fonts finish loading,
 * and on every Tab press before the browser picks the next stop, which
 * catches a block that started to scroll without changing size.
 *
 * `page` is whatever identifies the content (a post's slug), so moving to
 * another post checks the new blocks.
 */
export function useScrollStops(root: RefObject<HTMLElement>, selector: string, page: string) {
  useEffect(() => {
    const blocks = [...(root.current?.querySelectorAll<HTMLElement>(selector) ?? [])];
    if (blocks.length === 0) return;
    const update = () => {
      for (const block of blocks) {
        if (block.scrollWidth > block.clientWidth) block.tabIndex = 0;
        // Never pull the stop out from under a reader who is on it.
        else if (document.activeElement !== block) block.removeAttribute('tabindex');
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') update();
    };
    // Its first callback, right after observing, checks every block.
    const observer = new ResizeObserver(update);
    blocks.forEach((block) => observer.observe(block));
    document.fonts.addEventListener('loadingdone', update);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', update);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [root, selector, page]);
}
