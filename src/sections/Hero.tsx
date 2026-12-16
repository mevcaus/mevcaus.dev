import { useRef } from 'react';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, ROLE_WANTED, mailto } from '../data/contact';
import { HERO } from '../data/hero';
import { NAME } from '../data/site';
import './Hero.css';

function Hero() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-name">{NAME}</h1>

        {/* The hero sits on the same log grid as the sections below: a
            mono label on the left, the text on the right. */}
        <div className="log-row hero-row">
          <p className="log-meta">Now</p>
          <p className="hero-lead">
            <InlineText text={HERO.lead} />
          </p>
          <p className="hero-proof">
            <InlineText text={HERO.proof} />
          </p>
        </div>

        <div className="log-row hero-row">
          <p className="log-meta">Looking for</p>
          <p className="hero-ask">
            <InlineText text={ROLE_WANTED} />
          </p>
          <ul className="hero-actions" role="list">
            {/* A mailto link does nothing without a mail app, so the address
                can be copied here too, like in Contact. Copy is a text link
                beside the email, so it reads as part of it, not a third box. */}
            <li className="hero-email">
              <a className="button button--primary" href={mailto()} ref={emailLink}>
                {EMAIL}
              </a>
              <CopyButton
                text={EMAIL}
                shownIn={emailLink}
                what="email address"
                copiedMessage="Email address copied"
                look="link"
              />
            </li>
            {/* One button, the email. The resume is a link like the profiles. */}
            <li>
              <a className="text-link" href={RESUME_URL}>
                Resume (PDF)
              </a>
            </li>
            <li>
              <a className="text-link" href={GITHUB_URL}>
                GitHub
              </a>
            </li>
            <li>
              <a className="text-link" href={LINKEDIN_URL}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
