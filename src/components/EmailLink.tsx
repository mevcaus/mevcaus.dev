import type { Ref } from 'react';
import { EMAIL, MAILTO } from '../data/contact';

const [USER, DOMAIN] = EMAIL.split('@');

interface EmailLinkProps {
  className: string;
  linkRef?: Ref<HTMLAnchorElement>;
}

// The address on its own as a mailto link, free to break after its @ when
// large text on a narrow phone makes it wider than the line. The span
// keeps it one piece inside a flex button, and the label keeps the link's
// name exact, since Chromium reads the break as a space. Inside a
// sentence, keep the plain address.
function EmailLink({ className, linkRef }: EmailLinkProps) {
  return (
    <a className={className} href={MAILTO} ref={linkRef} aria-label={EMAIL}>
      <span>
        {USER}@<wbr />
        {DOMAIN}
      </span>
    </a>
  );
}

export default EmailLink;
