import { useRef } from 'react';
import { EMAIL, LOOKING_FOR, MAILTO, PROFILE_LINKS } from '../data/contact';
import ContactForm from '../components/ContactForm';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import './Contact.css';

function Contact() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <section className="section contact" id="contact">
      <h2 className="section-title">Contact</h2>

      <div className="log-row">
        <p className="log-meta">Email</p>
        <p className="contact-email">
          <a className="link" href={MAILTO} ref={emailLink}>
            {EMAIL}
          </a>
          <CopyButton
            text={EMAIL}
            what="email address"
            copiedMessage="Email address copied"
            shownIn={emailLink}
          />
        </p>
        {/* Two things the page tells, so an engineer has something to ask.
            Plain text, since as mailto links they read as links into the
            page. The no-break space keeps "truth." off a line of its own. */}
        <p className="log-text">
          <InlineText text={LOOKING_FOR} /> Write if you're hiring for one. You
          can also ask me about the join we didn't ship at Truckstop, or why
          JavaDropbox moved its source of&nbsp;truth.
        </p>
      </div>

      <div className="log-row">
        <p className="log-meta">Resume and profiles</p>
        <ul className="contact-links" role="list">
          {PROFILE_LINKS.map(({ label, href }) => (
            <li key={href}>
              <TextLink href={href}>{label}</TextLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="log-row contact-form-row">
        <p className="log-meta">Or from this page</p>
        {/* Closed at first, so Contact ends on the email and links rather
            than three empty fields. Native, so it opens with JS off too. */}
        <details className="contact-form">
          <summary className="button">Write a message</summary>
          <ContactForm />
        </details>
      </div>
    </section>
  );
}

export default Contact;
