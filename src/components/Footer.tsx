import { RESUME_URL } from '../data/contact';
import { NAME, SOURCE_URL } from '../data/site';
import TextLink from './TextLink';
import './Footer.css';

// One line on every page: who made it and how, plus the resume, since the
// header drops its Resume link on phones.
function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-text">
          Built by {NAME} with React and TypeScript, hosted on Cloudflare
          Pages.
        </p>
        <ul className="site-footer-links" role="list">
          <li>
            <TextLink href={SOURCE_URL}>Source on GitHub</TextLink>
          </li>
          <li>
            <TextLink href={RESUME_URL}>Resume (PDF)</TextLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
