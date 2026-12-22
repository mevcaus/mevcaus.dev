import { useRef, type ReactNode } from 'react';
import { EMAIL, LOOKING_FOR, MAILTO, WILL_MOVE } from '../data/contact';
import CopyButton from './CopyButton';
import InlineText from './InlineText';
import './HiringAsk.css';

// The ask that ends every post, since someone who read this far is the
// reader most likely to write, and the 404, so a stale link still says what
// role I want. It asks for referrals too: an engineer who read a post
// usually isn't the one hiring. A post's aside already says the role
// (OpenToNote), so there the ask opens on the reader and adds what the
// aside has no room for, that I'd relocate, before the address. A post's
// open question (`question`) follows it, and anything passed in (a post's
// way back) goes under that. Copy follows the address, as in the hero and
// Contact, since a mailto link does nothing for someone who reads mail in
// a browser. A label, where the ask closes a list of log rows (the 404),
// fills the left column the rows' dates use.
function HiringAsk({
  label,
  question,
  roleAbove,
  children,
}: {
  label?: string;
  question?: string;
  /** The page's top already says the role at every width (OpenToNote). */
  roleAbove?: boolean;
  children?: ReactNode;
}) {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <footer className={label ? 'hiring-ask hiring-ask-row' : 'hiring-ask'}>
      {label && <p className="log-meta hiring-ask-label">{label}</p>}
      <p className="hiring-ask-text">
        {/* No-break spaces keep "team that is" together on narrow screens,
            and in a post "a team that is?" and "Email me at". */}
        {roleAbove ? (
          <>
            Hiring new grads, or know a&nbsp;team&nbsp;that&nbsp;is?{' '}
            <InlineText text={WILL_MOVE} /> Email&nbsp;me&nbsp;at{' '}
          </>
        ) : (
          <>
            <InlineText text={LOOKING_FOR} /> If you're hiring or know a
            team&nbsp;that&nbsp;is, email me at{' '}
          </>
        )}
        <a className="link" href={MAILTO} ref={emailLink}>
          {EMAIL}
        </a>
        .{' '}
        <CopyButton
          text={EMAIL}
          what="email address"
          copiedMessage="Email address copied"
          inline
          shownIn={emailLink}
        />
      </p>
      {question && <p className="hiring-ask-text hiring-ask-question">{question}</p>}
      {children}
    </footer>
  );
}

export default HiringAsk;
