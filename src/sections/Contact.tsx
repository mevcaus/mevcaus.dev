import { useRef } from 'react';
import { EMAIL, LOOKING_FOR, MAILTO, PROFILE_LINKS } from '../data/contact';
import { nameInProse } from '../data/projects';
import ContactForm from '../components/ContactForm';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import './Contact.css';

const [EMAIL_USER, EMAIL_DOMAIN] = EMAIL.split('@');

function Contact() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <section className="section contact" id="contact">
      <h2 className="section-title">Contact</h2>

      <div className="log-row">
        <p className="log-meta">Email</p>
        <p className="contact-email">
          {/* With large text on a narrow phone the address can be wider
              than the screen, so it may break after the @. The label keeps
              the name exact, since Chromium reads the break as a space. */}
          <a className="link" href={MAILTO} ref={emailLink} aria-label={EMAIL}>
            <span>
              {EMAIL_USER}@<wbr />
              {EMAIL_DOMAIN}
            </span>
          </a>
          <CopyButton
            text={EMAIL}
            what="email address"
            copiedMessage="Email address copied"
            shownIn={emailLink}
          />
        </p>
        <p className="log-text">
          {/* No-break spaces, so "that is." never ends the line alone. */}
          <InlineText text={LOOKING_FOR} /> Write if you're hiring for one or
          know a team&nbsp;that&nbsp;is.
        </p>
        {/* The JavaDropbox post ends on the same question (postIndex.ts). */}
        <p className="log-text">
          {`You can also ask me why I moved ${nameInProse('javadropbox')}'s source of truth, ` +
            `or how I'd get newer tickets into the ${nameInProse('support-assistant')}.`}
        </p>
      </div>

      <div className="log-row">
        <p className="log-meta">Resume and profiles</p>
        <ul className="contact-links profile-links" role="list">
          {PROFILE_LINKS.map(({ label, href }) => (
            <li key={href}>
              <TextLink href={href}>{label}</TextLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="log-row contact-form-row">
        {/* For a reader whose mailto link goes nowhere, such as Slack's
            in-app browser. Native, so it opens with JS off too. */}
        <p className="log-meta">No mail app?</p>
        <details className="contact-form">
          <summary className="button">Write a message</summary>
          <ContactForm />
        </details>
      </div>
    </section>
  );
}

export default Contact;
