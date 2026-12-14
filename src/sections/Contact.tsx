import { EMAIL } from '../data/contact';
import ContactForm from '../components/ContactForm';
import SocialLinks from '../components/SocialLinks';

function Contact() {
  return (
    <section className="section section--alt contact" id="contact">
      <p className="section-label">Contact</p>
      <h2 className="contact-heading">
        Let's <span className="contact-heading-accent">talk.</span>
      </h2>
      <p className="contact-subtitle">
        I'm looking for new grad software engineering roles starting
        January 2027, anywhere in the US: remote, hybrid, or on-site. If
        you've got something cool, want to collaborate, or just want to say
        hey, I'm all ears.
      </p>

      <a href={`mailto:${EMAIL}`} className="contact-email-link">
        {EMAIL} →
      </a>

      <p className="contact-divider-text">or drop a message</p>

      <ContactForm />

      <SocialLinks className="contact-socials" />
    </section>
  );
}

export default Contact;
