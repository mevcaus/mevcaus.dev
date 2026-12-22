import { useRef } from 'react';
import { EMAIL, MAILTO, OPEN_TO } from '../data/contact';
import CopyButton from './CopyButton';
import InlineText from './InlineText';
import './OpenToNote.css';

// What I'm looking for and where to write, in small type in a post's date
// column (PostAside), for someone who lands on it from a shared link. No
// label before the address: it would wrap alone in the 160px tablet
// column. Copy follows it, as in the hero and Contact, since a mailto link
// does nothing for someone who reads mail in a browser. It leaves out that
// I'd relocate: the longer note runs into "On this page" at 860px, and
// each post's closing ask says it (HiringAsk).
function OpenToNote() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <p className="open-note">
      <InlineText text={OPEN_TO} />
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
