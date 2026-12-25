import { useRef } from 'react';
import { EMAIL, LOOKING_FOR, PROFILE_LINKS } from '../data/contact';
import { nameInProse } from '../data/projects';
import ContactForm from '../components/ContactForm';
import CopyButton from '../components/CopyButton';
import EmailLink from '../components/EmailLink';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import './Contact.css';


function Contact() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    // The heading's id isn't contact-title: Reader view drops a heading or
    // list whose id or class says "contact" (smoke.mjs checks it).
    <section className="section contact" id="contact" aria-labelledby="reach-title">
      <h2 className="section-title" id="reach-title">Contact</h2>

      <div className="log-row">
        <p className="log-meta">Email</p>
        <p className="contact-email">
          <EmailLink className="link" linkRef={emailLink} />
          <CopyButton
            text={EMAIL}
            what="email address"
            copiedMessage="Email address copied"
            shownIn={emailLink}
          />
        </p>
        <p className="log-text">
          {/* No-break spaces, so "that is." never ends the line alone. */}
          <InlineText text={LOOKING_FOR} /> Write if you're hiring or know
          a team&nbsp;that&nbsp;is.
        </p>
        {/* Open questions the page leaves, one per language: Java, Go,
            then Python. InlineText keeps "self-serve" whole on phones. The
            JavaDropbox post ends on a narrower one (postIndex.ts). */}
        <p className="log-text">
          <InlineText
            text={
              `You can also ask me why I moved ${nameInProse('javadropbox')}'s source of truth, ` +
              `how I'm making ${nameInProse('encore')} self-serve, ` +
              `or how I'd get newer tickets into the ${nameInProse('support-assistant')}.`
            }
          />
        </p>
      </div>

      <div className="log-row">
        <p className="log-meta">Resume and profiles</p>
        <ul className="profile-links" role="list">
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
