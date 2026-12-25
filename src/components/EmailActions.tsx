import { useRef } from 'react';
import { EMAIL } from '../data/contact';
import CopyButton from './CopyButton';
import EmailLink from './EmailLink';

interface EmailActionsProps {
  /** The row's element: an li in the hero's list of actions, a p on /writing. */
  as: 'li' | 'p';
  /** The page's own class for the row, for its spacing. */
  className: string;
}

// The address as a page's one filled button, with Copy after it on the
// same row (`.email-actions`, controls.css), since a mailto link does
// nothing without a mail app. The space between them shows only without
// CSS (a flex row drops it), so the two don't read as one word there.
function EmailActions({ as: Row, className }: EmailActionsProps) {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <Row className={`email-actions ${className}`}>
      <EmailLink className="button button--primary" linkRef={emailLink} />{' '}
      <CopyButton
        text={EMAIL}
        shownIn={emailLink}
        what="email address"
        copiedMessage="Email address copied"
      />
    </Row>
  );
}

export default EmailActions;
