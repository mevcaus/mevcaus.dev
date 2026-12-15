import { useEffect, useState } from 'react';

type CopyState = 'idle' | 'copied' | 'failed';

interface CopyButtonProps {
  text: string;
  /** What screen readers hear after a copy, e.g. "Email address copied". */
  copiedMessage: string;
}

/** Copies text to the clipboard and says so, out loud too. */
function CopyButton({ text, copiedMessage }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timer = window.setTimeout(() => setState('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  const label = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }[state];
  const announcement = {
    idle: '',
    copied: copiedMessage,
    failed: 'Copy failed. Select the address to copy it.',
  }[state];

  return (
    <>
      <button type="button" className="button js-only" onClick={copy}>
        {label}
      </button>
      <span className="visually-hidden" role="status">
        {announcement}
      </span>
    </>
  );
}

export default CopyButton;
