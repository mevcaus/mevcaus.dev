import { useRef } from 'react';
import { CARD_LEAD, EMAIL, MAILTO, OPEN_TO } from '../data/contact';
import CopyButton from './CopyButton';
import InlineText from './InlineText';
import './OpenToNote.css';

// Who I am, what I'm looking for, and where to write, in small type in a
// post's date column (PostAside), for someone who lands on it from a shared
// link: what the post's link preview card said (CARD_LEAD), or only the
// role on a post whose title already names the job. No
// label before the address: it would wrap alone in the 160px tablet
// column. Copy follows it, as in the hero and Contact, since a mailto link
// does nothing for someone who reads mail in a browser. It leaves out that
// I'd relocate: the longer note runs into "On this page" at 860px, and
// each post's closing ask says it (HiringAsk).
interface OpenToNoteProps {
  /** Say where I work first. */
  job: boolean;
}

function OpenToNote({ job }: OpenToNoteProps) {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <p className="open-note">
      <InlineText text={job ? CARD_LEAD : OPEN_TO} />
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
