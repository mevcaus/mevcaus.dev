import EmailActions from '../components/EmailActions';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import { PROFILE_LINKS, ROLE_WANTED } from '../data/contact';
import { HERO, type PostMention, type ProjectMention } from '../data/hero';
import { postLink } from '../data/postIndex';
import { projectById } from '../data/projects';
import { NAME } from '../data/site';
import { Link } from '../router';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-name">{NAME}</h1>

        <div className="log-row hero-row">
          <p className="log-meta hero-now">Now</p>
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
        </div>

        {/* After the row, not in it: Reader view (Firefox's, and likely
            Safari's) drops a block that is mostly links, and in the row these
            took the role I want out with them. On its own a list stays. */}
        <ul className="hero-actions profile-links" role="list">
          <EmailActions as="li" className="hero-email" />
          {PROFILE_LINKS.map(({ label, href }) => (
            <li key={href}>
              <TextLink href={href}>{label}</TextLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// What a screen reader hears for a hero link: its words, then where it
// goes. In aria-label, not a hidden span, so Find in page doesn't stop on
// text nobody can see. It starts with the visible words, for voice control.
// Translators skip aria-label, a fair trade on an English page.
const spoken = (label: string, where: string) => `${label.replace(/\u00a0/g, ' ')} (${where})`;

// A stack named in the hero ("Go"), linked to its project. A
// one-word label can't wrap, so its tap area grows sideways (Hero.css).
function ProjectLink({ label, project }: ProjectMention) {
  const { name } = projectById(project);
  const oneWord = !/[\s/-]/.test(label);
  return (
    <a className={oneWord ? 'link hero-word-link' : 'link'} href={`#${project}`} aria-label={spoken(label, name)}>
      {label}
    </a>
  );
}

// The hero's production claim, linked to its write-up.
function PostLink({ label, post }: PostMention) {
  return (
    <Link className="link" to={postLink(post).href} aria-label={spoken(label, 'write-up')}>
      {label}
    </Link>
  );
}

export default Hero;
