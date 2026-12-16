import { useRef } from 'react';
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LOOKING_FOR,
  RESUME_URL,
  mailto,
} from '../data/contact';
import ContactForm from '../components/ContactForm';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import './Contact.css';

function Contact() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <section className="section contact" id="contact">
      <h2 className="section-title">Contact</h2>

      <div className="log-row">
        <p className="log-meta">Email</p>
        <p className="contact-email">
          <a className="link" href={mailto()} ref={emailLink}>
            {EMAIL}
          </a>
          <CopyButton
            text={EMAIL}
            what="email address"
            copiedMessage="Email address copied"
            shownIn={emailLink}
          />
        </p>
        {/* Two things the page tells, so an engineer has something to ask,
            each a mailto link with its subject filled in. The no-break space
            keeps "truth." off a line of its own. */}
        <p className="log-text">
          <InlineText text={LOOKING_FOR} /> Write if you're hiring for one. You
          can also ask me about{' '}
          <a className="link" href={mailto('Question about the Truckstop join')}>
            the join we didn't ship at Truckstop
          </a>
          , or{' '}
          <a className="link" href={mailto('Question about JavaDropbox')}>
            why JavaDropbox moved its source of&nbsp;truth
          </a>
          .
        </p>
      </div>

      <div className="log-row">
        <p className="log-meta">Resume and profiles</p>
        <ul className="contact-links" role="list">
          <li>
            <a className="text-link" href={RESUME_URL}>
              Resume (PDF)
            </a>
          </li>
          <li>
            <a className="text-link" href={LINKEDIN_URL}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="text-link" href={GITHUB_URL}>
              GitHub
            </a>
          </li>
        </ul>
      </div>

      <div className="log-row">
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
