import { useRef } from 'react';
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
// open question (`question`) follows it. Copy follows the address, as in
// the hero and Contact, since a mailto link does nothing for someone who
// reads mail in a browser.
//
// On a post the ask is bare paragraphs after the body, the hairline on the
// first, not a <footer> or a <div>. Firefox's Reader view (Mozilla
// Readability) keeps a neighbor of the post body only if it scores near
// the body (a class with "post" or "text" in it can do that) or it's a
// paragraph: over 80 characters and under a quarter links, or under 80
// with no links that ends a sentence with a period. As a footer the ask
// fell short, so a reader there reached the end with no way to write. The
// smoke test checks both posts. With a label (the
// 404) the ask closes a list of log rows, so label and text share a row's
// box, and the label fills the left column the rows' dates use.
function HiringAsk({
  label,
  question,
  roleAbove,
}: {
  label?: string;
  question?: string;
  /** The page's top already says the role at every width (OpenToNote). */
  roleAbove?: boolean;
}) {
  const emailLink = useRef<HTMLAnchorElement>(null);

  const ask = (
    <p className={label ? 'hiring-ask-text' : 'hiring-ask hiring-ask-text'}>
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
  );
  const questionLine = question && <p className="hiring-ask-text hiring-ask-question">{question}</p>;

  if (label) {
    return (
      <footer className="hiring-ask hiring-ask-row">
        <p className="log-meta hiring-ask-label">{label}</p>
        {ask}
        {questionLine}
      </footer>
    );
  }

  return (
    <>
      {ask}
      {questionLine}
    </>
  );
}

export default HiringAsk;
