import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOOKING_FOR, RESUME_URL } from '../data/contact';
import ContactForm from '../components/ContactForm';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import './Contact.css';

function Contact() {
  return (
    <section className="section contact" id="contact">
      <h2 className="section-title">Contact</h2>

      <div className="log-row">
        <p className="log-meta">Email</p>
        <p className="contact-email">
          <a className="link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <CopyButton text={EMAIL} copiedMessage="Email address copied" />
        </p>
        <p className="log-text">
          <InlineText text={LOOKING_FOR} /> Write if you're hiring for one, or
          ask me about anything on this page.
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
        <p className="log-meta">Or use this form</p>
        <ContactForm />
      </div>
    </section>
  );
}

export default Contact;
