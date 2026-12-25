import { useEffect, useRef, useState, type RefObject } from 'react';

type CopyState = 'idle' | 'copied' | 'failed';

interface CopyButtonProps {
  text: string;
  /** What it copies, heard after "Copy" (the page has more than one). */
  what: string;
  /** What screen readers hear after a copy, e.g. "Email address copied". */
  copiedMessage: string;
  /**
   * The element showing the text. If the clipboard refuses, its text is
   * selected for the older copy command, and stays selected if that fails
   * too, so Ctrl+C or Cmd+C copies it (a mailto link is hard to select by
   * dragging).
   */
  shownIn: RefObject<HTMLElement>;
  /** Inside a line of text: one line tall, with its tap area past the
      line (`.text-link--inline`, controls.css), instead of a 44px box. */
  inline?: boolean;
}

/** Selects an element's text, replacing any other selection. */
function selectText(element: HTMLElement) {
  const selection = window.getSelection();
  if (!selection) return;
  const range = document.createRange();
  range.selectNodeContents(element);
  selection.removeAllRanges();
  selection.addRange(range);
}

/**
 * Copies the selection with the older copy command, for browsers that
 * refuse the Clipboard API or don't have it (in-app browsers, like the
 * one a LinkedIn message opens, often refuse). Returns whether it copied.
 */
function copySelection(): boolean {
  try {
    // Deprecated, but the only copy those browsers allow. It needs the
    // tap's user activation, so a refusal that comes late ends in Failed.
    return document.execCommand('copy');
  } catch {
    return false;
  }
}

/** Copies text to the clipboard and says so, out loud too. */
function CopyButton({ text, what, copiedMessage, shownIn, inline = false }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle');
  // A second click while it says "Copied" leaves state the same, so the
  // count is what restarts the 2 second reset from the latest click.
  const [copies, setCopies] = useState(0);
  // True during this button's own copy command, so the listener below
  // writes the text without reading the selection back, which a browser
  // may render with extra line breaks.
  const copying = useRef(false);

  // Copying the selected address by hand (after a refused copy, or by
  // dragging) would put the link's HTML on the clipboard too, and on the
  // hero that's a styled button pasted into an email body. Plain text only.
  useEffect(() => {
    const onCopy = (event: ClipboardEvent) => {
      if (copying.current && event.clipboardData) {
        event.clipboardData.setData('text/plain', text);
        event.preventDefault();
        return;
      }
      const element = shownIn.current;
      const selection = window.getSelection();
      if (!element || !selection?.anchorNode || !element.contains(selection.anchorNode)) return;
      if (selection.toString().trim() !== text || !event.clipboardData) return;
      event.clipboardData.setData('text/plain', text);
      event.preventDefault();
    };
    document.addEventListener('copy', onCopy);
    return () => document.removeEventListener('copy', onCopy);
  }, [shownIn, text]);

  useEffect(() => {
    if (state === 'idle') return;
    const timer = window.setTimeout(() => setState('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [state, copies]);

  const copy = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      // Refused: select the text and try the older command, which the
      // copy listener above keeps to plain text. If that copies too, the
      // selection goes; if not, it stays for Ctrl+C or Cmd+C.
      const element = shownIn.current;
      if (element) {
        selectText(element);
        copying.current = true;
        copied = copySelection();
        copying.current = false;
        if (copied) window.getSelection()?.removeAllRanges();
      }
    }
    setState(copied ? 'copied' : 'failed');
    setCopies((n) => n + 1);
  };

  // "Failed" is no wider than "Copied", so a failure shifts the links
  // beside it no further than a success does.
  const label = { idle: 'Copy', copied: 'Copied', failed: 'Failed' }[state];
  // The full name is an aria-label, not hidden text, so Find in page for
  // "email" stops only on words a reader can see. It starts with the
  // drawn word, so voice control's "click Copy" still finds it.
  const name = { idle: `Copy ${what}`, copied: undefined, failed: `Failed to copy ${what}` }[state];
  // A live region speaks only when its text changes, so a second copy within
  // 2 seconds adds or drops a trailing no-break space to be heard again.
  const announcement =
    {
      idle: '',
      copied: copiedMessage,
      // Says the text itself: a phone screen reader has no Ctrl+C, and a
      // screen reader's own copy command may not see the page's selection.
      failed: `Copy failed. The ${what} is ${text}, and it's selected.`,
    }[state] + (state !== 'idle' && copies % 2 === 0 ? '\u00a0' : '');

  return (
    <>
      <button
        type="button"
        className={`text-link text-action${inline ? ' text-link--inline' : ''} js-only`}
        data-state={state}
        aria-label={name}
        onClick={copy}
      >
        {label}
      </button>
      <span className="visually-hidden" role="status">
        {announcement}
      </span>
    </>
  );
}

export default CopyButton;
