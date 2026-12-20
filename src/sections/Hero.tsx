import { useRef } from 'react';
import CopyButton from '../components/CopyButton';
import EmailLink from '../components/EmailLink';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import { EMAIL, PROFILE_LINKS, ROLE_WANTED } from '../data/contact';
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

        <div className="log-row hero-row">
          <p className="log-meta">Now</p>
          <p className="hero-lead">
            <InlineText text={HERO.lead} />
          </p>
          <p className="hero-proof">
            {HERO.proof.map((piece, i) =>
              typeof piece === 'string' ? (
                <InlineText key={i} text={piece} />
              ) : 'held' in piece ? (
                <span key={i} className="hero-held">
                  <InlineText text={piece.held} />
                </span>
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
            {/* Copy, since a mailto link does nothing without a mail app. */}
            <li className="hero-email">
              <EmailLink className="button button--primary" linkRef={emailLink} />
              <CopyButton
                text={EMAIL}
                shownIn={emailLink}
                what="email address"
                copiedMessage="Email address copied"
              />
            </li>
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

// A stack named in the hero ("Go"), linked to its project. A
// one-word label can't wrap, so its tap area grows sideways (Hero.css).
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

// The hero's production claim, linked to its write-up.
function PostLink({ label, post }: PostMention) {
  return (
    <Link className="link" to={postLink(post).href}>
      {label}
      <span className="visually-hidden"> (write-up)</span>
    </Link>
  );
}

export default Hero;
