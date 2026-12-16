import { useRef } from 'react';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import RouteLine from '../components/RouteLine';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOOKING_FOR, RESUME_URL } from '../data/contact';
import { HERO } from '../data/hero';
import { TRUCKSTOP_ROUTE } from '../data/route';
import { NAME } from '../data/site';
import './Hero.css';

function Hero() {
  const emailLink = useRef<HTMLAnchorElement>(null);

  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-name">{NAME}</h1>

        <p className="hero-lead">
          <InlineText text={HERO.lead} /> <InlineText text={LOOKING_FOR} />
        </p>

        <p className="hero-proof hero-proof--main">
          <InlineText text={HERO.proof} />
        </p>

        <p className="hero-proof">
          <InlineText text={HERO.aside} />
        </p>

        <ul className="hero-actions" role="list">
          {/* A mailto link does nothing without a mail app, so the address
              can be copied here too, like in Contact. Copy is a text link
              beside the email, so it reads as part of it, not a third box. */}
          <li className="hero-email">
            <a className="button button--primary" href={`mailto:${EMAIL}`} ref={emailLink}>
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

        <RouteLine stops={TRUCKSTOP_ROUTE} label="The phone field's eight stops" />
      </div>
    </section>
  );
}

export default Hero;
