import { useRef } from 'react';
import CopyButton from '../components/CopyButton';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import { EMAIL, MAILTO, PROFILE_LINKS, ROLE_WANTED } from '../data/contact';
import { HERO, type PostMention, type ProjectMention } from '../data/hero';
import { postLink } from '../data/postIndex';
import { projectById } from '../data/projects';
import { NAME } from '../data/site';
import { Link } from '../router';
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
            {HERO.proof.map((piece, i) =>
              typeof piece === 'string' ? (
                <InlineText key={i} text={piece} />
              ) : 'post' in piece ? (
                <PostLink key={i} {...piece} />
              ) : (
                <ProjectLink key={i} {...piece} />
              ),
            )}
          </p>
        </div>

        <div className="log-row hero-row">
          <p className="log-meta">Looking for</p>
          <p className="hero-ask">
            <InlineText text={ROLE_WANTED} />
          </p>
          <ul className="hero-actions profile-links" role="list">
            {/* A mailto link does nothing without a mail app, so the address
                can be copied here too, like in Contact. Copy is a text link
                beside the email, so it reads as part of it, not a third box. */}
            <li className="hero-email">
              <a className="button button--primary" href={MAILTO} ref={emailLink}>
                {EMAIL}
              </a>
              <CopyButton
                text={EMAIL}
                shownIn={emailLink}
                what="email address"
                copiedMessage="Email address copied"
              />
            </li>
            {/* One button, the email. The resume is a link like the profiles. */}
            {PROFILE_LINKS.map(({ label, href }) => (
              <li key={href}>
                <TextLink href={href}>{label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// A stack named in the hero, linked to the project built with it, so a
// reader matching "Java" or "Go" reaches that project in one tap. Screen
// readers also hear the project's name, since the label is the stack.
// A one-word label ("Go") is a small target with nowhere to wrap, so its
// tap area can safely grow sideways (Hero.css).
function ProjectLink({ label, project }: ProjectMention) {
  const { name } = projectById(project);
  const oneWord = !/[\s/-]/.test(label);
  return (
    <a className={oneWord ? 'link hero-word-link' : 'link'} href={`#${project}`}>
      {label}
      <span className="visually-hidden">{` (${name})`}</span>
    </a>
  );
}

// The hero's production claim, linked to the post that walks through it,
// so the proof is one tap from the claim. Screen readers also hear that
// it opens a write-up.
function PostLink({ label, post }: PostMention) {
  return (
    <Link className="link" to={postLink(post).href}>
      {label}
      <span className="visually-hidden"> (write-up)</span>
    </Link>
  );
}

export default Hero;
