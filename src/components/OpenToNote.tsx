import { useRef } from 'react';
import { EMAIL, MAILTO, OPEN_TO, OPEN_TO_RELOCATING } from '../data/contact';
import CopyButton from './CopyButton';
import InlineText from './InlineText';
import './OpenToNote.css';

// What I'm looking for and where to write, in small type near the top of a
// page someone may land on from a shared link: a post's date column
// (PostAside) and /writing's byline. No label before the address: it
// would wrap alone in the 160px tablet column. Copy follows it, as in the
// hero and Contact, since a mailto link does nothing for someone who reads
// mail in a browser.
interface OpenToNoteProps {
  /** Adds that I'd relocate (/writing). Posts leave it off: in a post's
      date column the longer note runs into "On this page" at 860px, and
      each post's closing ask says it (HiringAsk). */
  relocating?: boolean;
}

function OpenToNote({ relocating = false }: OpenToNoteProps) {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <p className="open-note">
      <InlineText text={relocating ? OPEN_TO_RELOCATING : OPEN_TO} />
      <br />
      <span className="open-note-email">
        <a className="link meta-link" href={MAILTO} ref={emailLink}>
          {EMAIL}
        </a>{' '}
        <CopyButton
          text={EMAIL}
          what="email address"
          copiedMessage="Email address copied"
          inline
          shownIn={emailLink}
        />
      </span>
    </p>
  );
}

export default OpenToNote;
