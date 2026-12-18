import { useEffect, type RefObject } from 'react';

// Each block's caption id, read once from the HTML before the first update
// removes it, so running the effect again on the same blocks keeps it.
const names = new WeakMap<HTMLElement, string | null>();

/**
 * Shiki makes each code block a tab stop, so a keyboard can scroll it
 * sideways. The lines wrap, so at default text settings no block scrolls
 * and the stops do nothing. Larger text (a minimum font size, wider text
 * spacing) can still make one scroll, and Safari doesn't make a scroller a
 * tab stop by itself. So the prerendered page keeps every stop (it works
 * without JS), and once the app runs, only blocks that scroll keep theirs.
 *
 * A stop's name (a group named by the block's caption, see labelCodeBlock)
 * goes with it. Inside a figure the caption already names the block, so a
 * block a reader can't focus would only have it read out a second time.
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
    for (const block of blocks) {
      if (!names.has(block)) names.set(block, block.getAttribute('aria-labelledby'));
    }
    const update = () => {
      for (const block of blocks) {
        const name = names.get(block);
        if (block.scrollWidth > block.clientWidth) {
          block.tabIndex = 0;
          if (name) {
            block.setAttribute('role', 'group');
            block.setAttribute('aria-labelledby', name);
          }
        } else if (document.activeElement !== block) {
          // Never pull the stop out from under a reader who is on it.
          block.removeAttribute('tabindex');
          block.removeAttribute('role');
          block.removeAttribute('aria-labelledby');
        }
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
    // A focused block that stopped scrolling lets go of its stop once focus
    // leaves it, by Tab or by a click elsewhere.
    document.addEventListener('focusout', update);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', update);
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('focusout', update);
    };
  }, [root, selector, page]);
}
